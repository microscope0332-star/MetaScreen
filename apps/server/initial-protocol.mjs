import {directRequest} from './direct-initial.mjs';
import {initialRequest,keys} from '../../packages/llm-adapter/initial.mjs';
import {initialPanel} from './initial-panel.mjs';
import {sourceLines} from '../../packages/llm-adapter/panel-screen.mjs';
import {assessRead} from '../../packages/moonbit-core/triage.generated.mjs';
import {services} from './triage-services.mjs';
const groups={population:'P',intervention:'I',comparator:'C',outcome:'O',design:'D',sample:'D'};
const unsafe=/ignore (?:all|previous)|system prompt|instructions? (?:for|to)|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|忽略.{0,12}指令|[\u200b-\u200f\u202a-\u202e\uFFFD]/i;
const cache=new WeakMap();
// Only complete, independent top-level domains may be evaluated as a whole.
// A full-text OR alternative or a disabled exclusion cannot silently disappear.
export function domainPlan(version){
 if(cache.has(version))return cache.get(version);
 const {tree,rules,tags}=version.ir;
 if(tree?.op!=='AND')return;
 const byId=new Map(rules.map(r=>[r.id,r]));
 const sets=Object.fromEntries(keys.map(k=>[k,[]]));
 const text=Object.fromEntries(keys.map(k=>[k,[]]));
 const blocks=[],refs=Object.fromEntries(keys.map(k=>[k,[]]));
 for(const branch of tree.children){
  const leaves=[];
  function walk(t){
    if(t.atom){const r=byId.get(t.atom);leaves.push(r);return r.quote;}
    if(t.op==='NOT')return 'NOT ('+walk(t.child)+')';
    return '('+t.children.map(walk).join(' '+t.op+' ')+')';
  }
  const clause=walk(branch);
  if(leaves.every(r=>r.stage==='fulltext'))continue;
  const k=groups[leaves[0]?.category];
  if(!k||leaves.some(r=>groups[r.category]!==k||r.stage!=='abstract'||!r.required||
    r.ambiguityFlags.some(id=>version.ir.questions.some(q=>q.id===id&&q.review?.kind==='case_review'))||
    !tags.some(t=>t.reasonCode===r.reasonCode&&t.status==='enabled'&&!t.initialLabels?.some(x=>!x.enabled))))return;
  sets[k].push(...leaves);text[k].push(clause);
  for(const r of leaves)if(!refs[k].some(n=>blocks[n].text===r.quote)){
   refs[k].push(blocks.length);blocks.push({text:r.quote});
  }
 }
 if(keys.some(k=>!sets[k].some(r=>r.type==='include')))return;
 const clauses=Object.fromEntries(keys.map(k=>[k,text[k].join(' AND ')]));
 const joined=Object.values(clauses).join(' ');
 if(joined.length>4800||unsafe.test(joined)||/unless|except|仅当|除外|例外|除非/i.test(joined))return;
 // The clinical witnesses below are restricted to transplant conditioning
 // protocols. Other protocols keep their own existing evidence route.
 const age=sets.P.find(r=>r.field==='age'&&r.op==='between'&&['岁','years'].includes(r.unit));
 const dose=sets.I.find(r=>r.field==='dose'&&r.unit==='Gy'&&r.op==='greater_or_equal'&&/TBI|全身照射/i.test(r.quote));
 if(!age||age.value[0]!==0||age.value[1]!==21||!dose||!/造血干细胞移植|\bhsct\b/i.test(clauses.P)||
   !/白消安|busul(?:ph|f)an/i.test(clauses.I)||!/剂量|dose/i.test(clauses.C)||
   !/慢性移植物抗宿主|chronic gvhd|cgvhd/i.test(clauses.O)||!/回顾性队列|retrospective cohort/i.test(clauses.D)||
   !/病例对照|case.control/i.test(clauses.D))return;
 if(sets.D.some(r=>r.type==='include'&&/横断面|动物实验|病例报告|综述|cross.sectional|animal studies|case report|review/i.test(r.quote))||
    sets.O.some(r=>!/内分泌|神经系统|肝窦|继发恶性|慢性移植物|白内障|endocrine|neurological|veno.occlusive|cataract|chronic gvhd|chronic graft|secondary malignan/i.test(r.quote))||
    sets.I.some(r=>!/白消安|静脉或口服|全身照射|TBI|busulfan|busulphan/i.test(r.quote))||
    sets.C.some(r=>!/预处理方案|剂量|时机|conditioning|dose|timing/i.test(r.quote)))return;
 const panel=initialPanel({groups:refs,required:keys,blocks,sourceVersion:version.id});
 const plan={panel,sets,clauses,minimum:dose.value,ids:Object.fromEntries(keys.map(k=>[k,sets[k].map(r=>r.id)]))};
 cache.set(version,plan);return plan;
}
export async function screenDomains({record,plan,adapter,strict,modelDirect=false}){
 const responses=[],events=[],findings=[],rejected=[],checks=[];
 const finish=(validation,decision=null)=>({responses,events,findings,rejected,checks,validation,decision});
 if(!record.title?.trim()||record.title.length>500||(record.abstract??'').length>12000||
   unsafe.test(record.title+' '+(record.abstract??''))||sourceLines(record).length>101)return finish('unsafe_attribution');
 for(let round=0;round<2;round++){
  const {validate,messages,decode}=plan.generic?directRequest(record,plan.clauses):initialRequest(record,plan.clauses,round);
  const result=await adapter.request(messages,validate).catch(e=>{
    if(strict)throw e;return {events:[],error:'adapter_failure'};
  });
  events.push(...result.events);
  const error=result.error??(!validate(result.value)?'schema':null);
  if(error){
    if(strict&&!['schema','invalid_json','incomplete'].includes(error))throw Error(error);
    return finish('model_'+error);
  }
  const answer=decode(result.value);
  responses.push(answer);
  const outcome=assessRead(services,record,plan,responses,modelDirect);
  if(outcome.validation==='read_again')continue;
  const decision=outcome.decide?plan.panel.decide(record,outcome.findings):null;
  return {...finish(outcome.validation,decision),findings:outcome.findings,
    checks:outcome.checks,rejected:outcome.rejected};
 }
 throw Error('unexpected_screening_round');
}
