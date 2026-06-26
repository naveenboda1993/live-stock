function randomBetween(min, max) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

function randomChange(currentPrice) {
  const changePercent = (Math.random() - 0.5) * 0.04;
  return +(currentPrice * (1 + changePercent)).toFixed(2);
}

function getRandomDirection() {
  return Math.random() > 0.5 ? 1 : -1;
}

function generateCandlestick(basePrice) {
  const open = randomChange(basePrice);
  const close = randomChange(basePrice);
  const high = Math.max(open, close) + randomBetween(0, 2);
  const low = Math.min(open, close) - randomBetween(0, 2);
  return { open: +open.toFixed(2), high: +high.toFixed(2), low: +low.toFixed(2), close: +close.toFixed(2) };
}

module.exports = { randomBetween, randomChange, getRandomDirection, generateCandlestick };
