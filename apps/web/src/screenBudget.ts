// Allow one initial call and two retries for each of 6,000 records.
export const batchDefaults = Object.freeze({callBudget: 18_000, tokenBudget: 30_000_000});
export const trialBudget = Object.freeze({callBudget: 10, tokenBudget: 60_000});

export function batchTotals(calls: number, tokens: number) {
  return {
    callBudget: Math.max(calls, batchDefaults.callBudget),
    tokenBudget: Math.max(tokens, batchDefaults.tokenBudget),
  };
}
