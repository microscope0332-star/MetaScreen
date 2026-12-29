declare module '*/screening.generated.mjs' {
  export function createDesignGate(cohorts:boolean, qualitative:boolean): unknown;
  export function poolTriage(text:string):string;
  export function screenDesign(gate:unknown,title:string,summary:string):string;
}
