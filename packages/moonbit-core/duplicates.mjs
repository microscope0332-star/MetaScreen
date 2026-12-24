import {createHash} from 'node:crypto';
import {literatureKey,matchLiterature,titleSimilarity} from './screening.generated.mjs';

const key=s=>literatureKey((s??'').normalize('NFKC').replace(/[\p{P}\p{Z}\s]+/gu,''));
export function matchData(r) {
  const names=r.authors.map(key).filter(Boolean);
  return {id:r.id,title:key(r.title),authors:names.join('|'),lead:names[0]??'',year:r.year,
    journal:key(r.journal),doi:r.doi??'',pmid:r.pmid??'',conflict:r.tags.includes('IDENTIFIER_CONFLICT'),
    conference:r.publicationTypes.some(t=>/^(?:conf|cpaper|inproceedings|proceedings)|meeting|会议/i.test(t)),
    followup:r.title.match(/\d+[\s-]*(?:year|month|年|月)[\s-]*(?:follow[\s-]?up|随访)/i)?.[0]??''};
}

const agree=(a,b)=>!!a && a===b;
function compare(a,b,score) {
  const other=a.conference!==b.conference || a.followup!==b.followup;
  const kind=matchLiterature(a.doi,b.doi,a.pmid,b.pmid,score,agree(a.authors,b.authors),
    agree(a.year,b.year),agree(a.lead,b.lead),agree(a.journal,b.journal),other);
  return kind && (a.conflict||b.conflict?'IDENTIFIER_CONFLICT':kind);
}
function buckets(rows,by) {
  const index=new Map();
  for (const r of rows) {
    const k=by(r);
    if (!k) continue;
    if (!index.has(k)) index.set(k,[]);
    index.get(k).push(r);
  }
  return [...index.values()].filter(group=>group.length>1);
}
const differs=(rows,field)=>new Set(rows.map(r=>r[field]).filter(Boolean)).size>1;
const common=(rows,field)=>!!rows[0][field] && rows.every(r=>r[field]===rows[0][field]);

// Never take a transitive closure through records with missing identifiers.
export function duplicateGroups(project,rows) {
  const groups=new Map();
  function add(members,kind,score=null) {
    const ids=members.map(r=>r.id).sort();
    const links=members.flatMap(r=>r.linkedIds??[]).sort();
    const id=createHash('sha256').update(JSON.stringify([project,ids,links])).digest('hex');
    if (!groups.has(id)) groups.set(id,{id,kind,ids,score});
  }
  for (const by of [r=>r.doi,r=>r.pmid,r=>r.title]) {
    for (const group of buckets(rows,by)) {
      if (differs(group,'doi')||differs(group,'pmid')||group.some(r=>r.conflict)) {
        add(group,'IDENTIFIER_CONFLICT');
      } else if (common(group,'doi') || common(group,'pmid')) {
        const kinds=group.slice(1).map(r=>compare(group[0],r,group[0].title===r.title?1000:0));
        add(group,kinds.includes('RELATED_REPORT')?'RELATED_REPORT':kinds[0]);
      } else {
        for (const subset of buckets(group,r=>r.authors && r.year && JSON.stringify([r.authors,r.year]))) {
          const kinds=subset.slice(1).map(r=>compare(subset[0],r,1000));
          add(subset,kinds.includes('RELATED_REPORT')?'RELATED_REPORT':'TITLE_AUTHORS_YEAR',1000);
        }
      }
    }
  }
  // Bound work for common authors and journal volumes. Exact keys above have no window.
  for (const by of [r=>r.lead,r=>r.journal && r.year && JSON.stringify([r.journal,r.year])]) {
    for (const group of buckets(rows,by)) {
      group.sort((a,b)=>a.title<b.title?-1:a.title>b.title?1:0);
      for (let i=0;i<group.length;i++) {
        const a=group[i];
        for (let j=i+1;j<Math.min(group.length,i+9);j++) {
          const b=group[j];
          if (agree(a.doi,b.doi)||agree(a.pmid,b.pmid)) continue;
          if (a.title===b.title && (differs([a,b],'doi')||differs([a,b],'pmid')||
            (agree(a.authors,b.authors)&&agree(a.year,b.year)))) continue;
          const score=titleSimilarity(a.title,b.title);
          const kind=compare(a,b,score);
          if (kind) add([a,b],kind,score);
        }
      }
    }
  }
  return [...groups.values()];
}
