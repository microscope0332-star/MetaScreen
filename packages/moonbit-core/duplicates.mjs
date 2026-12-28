import {createHash} from 'node:crypto';
import {literatureKey,newCitationIndex,indexCitation,citationCandidates} from './screening.generated.mjs';

const key=s=>literatureKey((s??'').normalize('NFKC').replace(/[\p{P}\p{Z}\s]+/gu,''));
export function matchData(r) {
  const names=r.authors.map(key).filter(Boolean);
  return {id:r.id,title:key(r.title),authors:names.join('|'),lead:names[0]??'',year:r.year,
    journal:key(r.journal),doi:r.doi??'',pmid:r.pmid??'',conflict:r.tags.includes('IDENTIFIER_CONFLICT'),
    conference:r.publicationTypes.some(t=>/^(?:conf|cpaper|inproceedings|proceedings)|meeting|会议/i.test(t)),
    followup:r.title.match(/\d+[\s-]*(?:year|month|年|月)[\s-]*(?:follow[\s-]?up|随访)/i)?.[0]??''};
}

// The library returns input positions. Project and linked record IDs stay
// local to the database host so existing review decisions remain addressable.
export function duplicateGroups(project, rows) {
  const index = newCitationIndex();
  for (const row of rows) {
    indexCitation(index, row.title, row.authors, row.lead, row.year ?? 0,
      row.journal, row.doi, row.pmid, row.conflict, row.conference, row.followup);
  }
  const groups = new Map();
  for (const {members, kind, score} of JSON.parse(citationCandidates(index))) {
    const ids = members.map(i => rows[i].id).sort();
    const links = members.flatMap(i => rows[i].linkedIds ?? []).sort();
    const id = createHash('sha256').update(JSON.stringify([project, ids, links])).digest('hex');
    if (!groups.has(id)) groups.set(id, {id, kind, ids, score: score ?? null});
  }
  return [...groups.values()];
}
