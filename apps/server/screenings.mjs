import {screeningSchemas} from '@metascreen/shared-schema';
import {ScreeningValidationError} from '@metascreen/moonbit-core';
import {detail} from '../../packages/database/literature.mjs';
import {documentInfo,readVersion} from '../../packages/database/criteria.mjs';
import {saveScreening,readScreening,screeningHistory} from '../../packages/database/hybrid.mjs';
import {screenOne} from './hybrid.mjs';

const root='/api/projects/:project/literature/:id/screenings';
const body={type:'object',additionalProperties:false,
  required:['documentId','version','scopes','confirmedScopes','allowModel','trustedFields'],
  properties:{modelDirect:{type:'boolean'},allStudyMinimum:{type:'boolean'},initial:{type:'boolean'},exclusionOnly:{type:'boolean'},documentId:{type:'string',format:'uuid'},version:{type:'integer',minimum:1},
    scopes:screeningSchemas.Scopes,confirmedScopes:{const:true},allowModel:{type:'boolean'},
    trustedFields:{type:'array',uniqueItems:true,items:{enum:['publicationType','language']},maxItems:2}}};

export async function screeningRoutes(app,{db,adapter}) {
  app.setErrorHandler((error,req,reply)=>{
    const code=error instanceof ScreeningValidationError?'invalid_screening_input':error.message;
    const status=new Map([['not_found',404],['version_not_locked',409],['invalid_screening_input',400],['unsupported_priority_protocol',400]]).get(code);
    if (!status) throw error;
    return reply.code(status).send({error:{code,requestId:req.id}});
  });
  app.get('/api/screening/model',()=>({provider:adapter?.provider??null,model:adapter?.model??null,
    ready:adapter?.ready??false,fields:['title','abstract','abstractSections','keywords','meshTerms','year','language','publicationTypes','criteria','scopes']}));
  app.post(root,{bodyLimit:512*1024,schema:{body}},async(req,reply)=>{
    const {project,id}=req.params;
    const {documentId,version:number,scopes,allowModel,trustedFields}=req.body;
    documentInfo(db,project,documentId);
    const version=readVersion(db,documentId,number);
    if (version.status!=='locked') throw Error('version_not_locked');
    const {record}=detail(db,project,id);
    const snapshot=await screenOne({version,record,scopes,adapter,allowModel,trustedFields,initial:req.body.initial,modelDirect:req.body.modelDirect,allStudyMinimum:req.body.allStudyMinimum,exclusionOnly:req.body.exclusionOnly});
    return reply.code(201).send(saveScreening(db,snapshot));
  });
  app.get(root,req=>screeningHistory(db,req.params.project,req.params.id));
  app.get(root+'/:run',req=>readScreening(db,req.params.project,req.params.id,req.params.run));
}
