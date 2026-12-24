import {trialClause} from '../shared-schema/trial-eligibility.mjs';
export function trialParagraph({blocks}){
 if(blocks.length!==1||blocks[0].heading)return null;
 const quote=blocks[0].text.trim();
 if(!trialClause(quote))return null;
 const id='trial_eligibility';
 return {framework:'PICOS',tree:{atom:id},rules:[{id,p:0,quote,description:quote,type:'include',field:'concept',
   category:'design',mode:'hybrid',op:'exists',value:true,unit:'',stage:'abstract',required:true,
   en:'Required trial eligibility condition contradicted'}],questions:[
   {p:0,text:'请核对全文，确认只纳入报告原始随机对照试验的人体研究。若需保留综述、方案、混合设计或其他例外，请关闭医学语义核验。'},
   {p:0,text:'人群、干预、比较和结局限制按原文保留。请确认年龄范围是否适用于所有受试者，是否存在其他可接受的人群或干预。'}
 ]};
}

