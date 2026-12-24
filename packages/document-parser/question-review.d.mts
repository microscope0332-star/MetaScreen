type Input={questions:{id:string,p:number,text:string,answer:string}[],tree:unknown,rules:{id:string,stage:string,type:string}[]};
export type ReviewCard={kind:'decision'|'case'|'note',id:string,ids:string[],title:string,example:string,sources:number[],choices:string[]};
export function questionReview(ir:Input,source:{blocks:{text:string}[]}):ReviewCard[];
