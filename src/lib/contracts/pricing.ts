export function impliedProbability(yesPool: number, noPool: number) {
  const total = yesPool + noPool;
  if (total === 0) return 50;
  return Math.round((yesPool / total) * 100);
}

export function estimatePayout(stake: number, sidePool: number, oppositePool: number) {
  if (stake <= 0) return 0;
  const poolAfterStake = sidePool + stake;
  const share = stake / poolAfterStake;
  return Math.round(stake + oppositePool * share);
}
