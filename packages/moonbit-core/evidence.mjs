const numericFields = new Set(['age','dose','count','duration','proportion']);
const numericToken = '[+-]?(?:[0-9]+(?:\\.[0-9]+)?|\\.[0-9]+)';
const scalar = new RegExp('^(?:n *= *)?(' + numericToken + ')(.*)$', 'i');
const interval = new RegExp('^(' + numericToken + ') *(?:[–—~〜-]|至|to) *(' + numericToken + ')(.*)$', 'i');
const word = /[A-Za-z0-9_./µμ%]/u;

function normalize(text) {
  return Array.from(text, char => {
    const n = char.codePointAt(0);
    if (n >= 0xff01 && n <= 0xff5e) return String.fromCodePoint(n - 0xfee0);
    if (char === '−') return '-';
    if (char === 'μ') return 'µ';
    return char;
  }).join('').replace(/\s+/gu, ' ').trim();
}

function boundary(text, offset) {
  if (offset === 0 || offset === text.length) return true;
  const current = text.charCodeAt(offset), previous = text.charCodeAt(offset-1);
  return !(previous >= 0xd800 && previous <= 0xdbff && current >= 0xdc00 && current <= 0xdfff);
}

function canonicalDecimal(token) {
  const [whole, fraction = ''] = token.replace(/^[+-]/u, '').split('.');
  const integer = whole.replace(/^0+/u, '') || '0';
  const trailing = fraction.replace(/0+$/u, '');
  const minus = token.startsWith('-') && (integer !== '0' || trailing) ? '-' : '';
  return minus + integer + (trailing ? '.' + trailing : '');
}

function literalMatches(fact, match, source) {
  const values = Array.isArray(fact.value) ? fact.value : [fact.value];
  if (!values.every(number => typeof number === 'number' && Number.isFinite(number))) return false;
  const tokens = (values.length === 1 ? scalar : interval).exec(match.normalized);
  if (!tokens) return false;
  const suffix = tokens[values.length+1].trim();
  if (suffix !== normalize(fact.unit)) return false;
  if (!values.every((value, index) => canonicalDecimal(tokens[index+1]) === String(value))) return false;

  // Prevent a supplied span from truncating an adjoining decimal, token or unit.
  const before = match.start ? normalize(source.slice(match.start-2 < 0 ? 0 : match.start-2, match.start)) : '';
  const rawAfter = source.slice(match.end,match.end+2);
  const after = /^\s/u.test(rawAfter) ? '' : normalize(rawAfter);
  if (match.start && !/\s/u.test(source[match.start-1]) && /[0-9.+,\-–—]/u.test(before.at(-1) ?? '')) {
    return false;
  }
  if (suffix && word.test(after[0] ?? '') && after[0] !== '.') return false;
  return !(/^[0-9]|^[.,–—-][0-9]/u.test(after));
}

export function inspectEvidence(context, input) {
  const {record, stage} = input;
  const evidence = [];
  const errors = [];
  const matches = new Map();
  const seen = new Set();
  const issue = (code, path) => errors.push({code,path});

  for (const [i,span] of input.evidence.entries()) {
    const path = 'evidence/' + i;
    const source = Object.hasOwn(record.sources,span.field) ? record.sources[span.field] : undefined;
    let problem;
    let match = null;
    if (seen.has(span.id)) problem = 'duplicate_evidence_id';
    else if (span.recordId !== record.id) problem = 'foreign_record';
    else if (!context.rules.has(span.criterionId)) problem = 'unknown_criterion';
    else if (span.reasonCode && (
      context.tags.get(span.reasonCode)?.status !== 'enabled' ||
      !context.tags.get(span.reasonCode).relatedCriterionIds.includes(span.criterionId)
    )) problem = 'invalid_current_label';
    else if (source === undefined) problem = 'missing_source_field';
    else if (span.start >= span.end || span.end > source.length || span.end-span.start > 8000 ||
      !boundary(source,span.start) || !boundary(source,span.end)) problem = 'invalid_utf16_span';
    else {
      const original = source.slice(span.start,span.end);
      const normalized = normalize(original);
      if (!original.isWellFormed() || !span.quote.isWellFormed() ||
          !normalized || normalized !== normalize(span.quote)) problem = 'quote_mismatch';
      else {
        match = {start:span.start,end:span.end,original,normalized,
          method: original === span.quote ? 'exact' : 'normalized', offsetEncoding:'UTF-16'};
        matches.set(span.id,{span,match,source});
      }
    }
    seen.add(span.id);
    if (problem) issue(problem,path);
    evidence.push({span,match});
  }

  const facts = [];
  for (const [i,fact] of input.facts.entries()) {
    const path = 'facts/' + i;
    const {origin,role,...wire} = fact;
    const rule = context.rules.get(fact.criterionId);
    if (!rule || rule.field !== fact.field) issue('invalid_fact_criterion',path);
    const available = [];
    for (const [j,id] of fact.evidenceIds.entries()) {
      const cited = matches.get(id);
      if (cited?.span.criterionId !== fact.criterionId) {
        issue('invalid_evidence_link',path+'/evidenceIds/'+j);
        continue;
      }
      if (stage !== 'abstract' || cited.span.field !== 'fulltext') available.push(cited);
    }
    const assertive = ['reported','negated'].includes(fact.status);
    if ((fact.status === 'reported' && fact.value === null) || (!assertive && (fact.value !== null || fact.unit !== ''))) {
      issue('invalid_fact_state',path);
    }
    const textEvidence = available.filter(e => ['title','abstract','fulltext'].includes(e.span.field));
    let eligible = false;
    if (assertive && role === 'study' && origin === 'metadata') {
      const sourceField = fact.field === 'language' ? 'language' : 'publicationType';
      eligible = ['publication','design','language'].includes(fact.field) && fact.scope.measure === 'category' &&
        fact.scope.subject === sourceField && fact.scope.population === 'study' && fact.scope.arm === 'all' &&
        fact.status === 'reported' && fact.unit === '' && typeof fact.value === 'string' &&
        available.some(e => e.span.field === sourceField && e.match.start === 0 &&
          e.match.end === e.source.length && e.source === fact.value);
      if (!eligible) issue('invalid_metadata_fact',path);
    }
    if (assertive && role === 'study' && origin === 'verified') {
      if (!fact.evidenceIds.some(id => ['title','abstract','fulltext'].includes(matches.get(id)?.span.field))) {
        issue('missing_fact_evidence',path);
      }
      eligible = textEvidence.length > 0;
      if ((fact.status === 'reported' || fact.value !== null) &&
          (numericFields.has(fact.field) || ['date','time'].includes(fact.scope.measure))) {
        eligible = textEvidence.some(e => numericFields.has(fact.field)
          ? literalMatches(fact,e.match,e.source)
          : e.match.normalized === fact.value);
        if (textEvidence.length && !eligible) issue('literal_value_or_unit_mismatch',path);
      }
    }
    // Candidate literals can be checked without granting authority to their semantics.
    if (origin === 'candidate' && fact.status === 'reported' && numericFields.has(fact.field) &&
        textEvidence.length && !textEvidence.some(e => literalMatches(fact,e.match,e.source))) {
      issue('literal_value_or_unit_mismatch',path);
    }
    const citations = eligible && origin === 'verified' ? textEvidence : available;
    // Background and keyword occurrences are excluded from the study-fact stream.
    if (role === 'study') facts.push({...wire,eligible,evidenceIds:citations.map(e=>e.span.id)});
  }
  return {valid:errors.length === 0,evidence,errors,facts};
}
