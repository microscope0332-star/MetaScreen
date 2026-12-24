import {randomUUID} from 'node:crypto';
import {createProject,openDatabase} from '@metascreen/database';
import {parseSource} from '@metascreen/document-parser';
import {importDocument,appendVersion} from '../../packages/database/criteria.mjs';
import {importLiterature,listRecords} from '../../packages/database/literature.mjs';
import {buildApp} from '../../apps/server/app.mjs';

const definitions={
  dose:['dose','greater_or_equal',12,'Gy','total_dose','TBI','Total TBI dose must be at least 12 Gy.'],
  bus:['concept','contains_concept','busulfan','','concept','busulfan','Patients received busulfan.'],
  count:['count','greater_or_equal',10,'','sample_size','participants','The enrolled sample must contain at least 10 participants.'],
  age:['age','between',[0,21],'years','age_range','age','Age range 0 to 21 years.'],
  follow:['duration','greater_or_equal',6,'months','minimum_followup','followup','Minimum follow-up at least 6 months.'],
  disease:['other','equals','AML','','category','diagnosis','Enroll only patients with AML.'],
  humans:['other','equals','human','','category','species','Only human studies.'],
  design:['design','equals','systematic review','','category','design','Exclude systematic reviews.'],
  pub:['publication','equals','Review','','category','publicationType','Exclude Review.'],
  outcome:['concept','contains_concept','cataracts','','concept','cataracts','Observed cataracts.']
};
export function fixture(ids,op='AND') {
  const scopes={};
  const rules=ids.map((id,p)=>{
    const [field,op,value,unit,measure,subject,quote]=definitions[id];
    scopes[id]={measure,subject,population:'study',arm:'all'};
    return {id,p,field,op,value,unit,quote,description:quote,category:'other',mode:'hybrid',
      type:['pub','design'].includes(id)?'exclude':'include',stage:'abstract',required:true,en:quote,
      reasonCode:'tag_'+id,unknownPolicy:'review',ambiguityFlags:[]};
  });
  const children=rules.map(r=>r.type==='exclude'?{op:'NOT',child:{atom:r.id}}:{atom:r.id});
  const tags=rules.map((r,i)=>({reasonCode:r.reasonCode,priority:i+1,status:'enabled',relatedCriterionIds:[r.id],
    labelZh:r.id,labelEn:r.id,description:r.quote,sourceText:r.quote,origin:'explicit'}));
  const tree=ids.length===1?children[0]:{op,children};
  return {scopes,version:{id:randomUUID(),status:'locked',version:2,
    ir:{schemaVersion:2,rules,tree,framework:'PICO',method:'synthetic',tags,questions:[]}}};
}

export const synthetic='Methods: We enrolled 8 patients. The total TBI dose was 1200 cGy.';
export const alternative='Background: Busulfan is often discussed. Methods: The total TBI dose was 11.9 Gy. No patients received busulfan.';
export async function setup(adapter,file=':memory:',compound=false) {
  const db=openDatabase(file);
  const project=createProject(db,'Synthetic Phase 05').id;
  const {scopes,version:{ir}}=compound?fixture(['dose','bus'],'OR'):fixture(['count','dose']);
  const bytes=Buffer.from(ir.rules.map(r=>r.quote).join('\n'));
  const source=await parseSource('synthetic.txt',bytes);
  const documentId=importDocument(db,project,bytes,source,ir);
  appendVersion(db,documentId,1,'lock',x=>x);
  importLiterature(db,project,Buffer.from('TY  - JOUR\nTI  - Synthetic cohort for software testing\nAB  - '+(compound?alternative:synthetic)+
    '\nAU  - PRIVATE_AUTHOR\nKW  - conditioning\nMH  - Transplantation\nER  - '),{filename:'synthetic.ris'});
  const id=listRecords(db,project,{limit:1,offset:0}).items[0].id;
  const url='/api/projects/'+project+'/literature/'+id+'/screenings';
  const payload={documentId,version:2,scopes,confirmedScopes:true,allowModel:true,trustedFields:[]};
  const app=buildApp({db,adapter});
  const post=(body=payload,path=url)=>app.inject({url:path,method:'POST',headers:{host:'localhost',origin:'http://localhost'},payload:body});
  return {db,app,url,payload,post,project,close:async()=>{await app.close();db.close();}};
}
