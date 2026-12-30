import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {compileCriteria} from '@metascreen/moonbit-core';
import {directPlan} from '../apps/server/direct-initial.mjs';

const uid=s=>createHash('sha256').update(String(s)).digest('hex').replace(/^(.{8})(.{4}).(.{3}).(.{3})(.{12}).*$/,'$1-$2-4$3-8$4-$5');
const maps={
 wound:[
 ['Original research','研究类型、语种、期刊及年份'],
 ['According to the guidance','对照或基线'],
 ['In addition,','护士为成人实施的伤口护理干预与来源'],
 ['Finally,','机构及地区'],
 ['Studies involving','特殊伤口、烧伤或减压床垫','exclude'],
 ['Studies concerning','非西医等治疗','exclude']],
 burn:[
 ['Studies were included','原始全文、语言及期刊'],
 ['(2) Participants','接受治疗的成人烧伤幸存者'],
 ['(3) in the case','混合人群单独统计'],
 ['(4) a non-selective','非选择性抽样'],
 ['(5) PTSD','创伤后应激障碍评估'],
 ['(6) sufficient','患病率和标准误所需数据'],
 ['Studies of paediatric','儿童烧伤','exclude'],
 ['Studies that reported','混合统计或选择性样本','exclude'],
 ['After the quality','仅用于荟萃分析的事后时间窗','exclude','fulltext']],
 ecm:[
 ['Original research','原始研究、语言与发表时间'],
 ['We included studies reporting','细胞外基质、肿瘤免疫特征及免疫检查点抑制反应'],
 ['We included studies regarding','癌症患者，年龄等不限'],
 ['Articles not published','语种、全文可用性与文献类型','exclude']]
};
export function protocol(key,criteria){
 const map=maps[key],offsets=map.map(([start])=>criteria.indexOf(start));
 assert(offsets[0]===0&&offsets.every((n,i)=>!i||n>offsets[i-1]));
 const scopes={};
 const rules=map.map(([_,label,type='include',stage='abstract'],p)=>{
   const id='condition'+(p+1),quote=criteria.slice(offsets[p],offsets[p+1]).trim();
   scopes[id]={measure:'category',subject:id,population:'study',arm:'all'};
   return {id,p,field:'other',op:'semantic_match',value:quote,unit:'',quote,description:quote,category:'other',mode:'semantic',
     type,stage,required:true,en:quote,reasonCode:'tag_'+id,unknownPolicy:'review',ambiguityFlags:[]};
 });
 assert.equal(rules.map(r=>r.quote).join(' ').replace(/\s/g,''),criteria.replace(/\s/g,''));
 const tags=rules.map((r,i)=>({reasonCode:r.reasonCode,priority:i+1,status:'enabled',relatedCriterionIds:[r.id],
   labelZh:map[i][1],labelEn:r.id,description:r.quote,sourceText:r.quote,origin:'explicit'}));
 const tree={op:'AND',children:rules.map(r=>r.type==='exclude'?{op:'NOT',child:{atom:r.id}}:{atom:r.id})};
 const ir={schemaVersion:2,rules,tree,framework:'PICO',method:'manual',tags,questions:[]};
 const version={id:uid(JSON.stringify(ir)),status:'locked',version:1,ir};
 const program=compileCriteria(version,scopes),plan=directPlan(version);
 assert(plan?.canKeep&&Object.keys(plan.ids).length===rules.filter(r=>r.stage==='abstract').length);
 return {version,scopes,program,plan,uid};
}
