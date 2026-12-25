export const legacyConflict:string;
export const grouping:string;
export const groupingChoices:string[];
export function autoTree(rules:unknown[],questions?:unknown[]):any;
export function reconcile(tree:unknown,rules:unknown[]):any;
export function answerDecision<T>(ir:T,source:unknown,q:unknown,value:string):T;
