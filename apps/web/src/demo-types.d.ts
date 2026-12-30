declare module '*/screening.generated.mjs' {
  export function createDesignGate(cohorts:boolean, qualitative:boolean): unknown;
  export function referenceMetrics(input:string,subtract:string):string;
  export function screenDesign(gate:unknown,title:string,summary:string):string;
}
