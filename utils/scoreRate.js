const { toNum } = require('./response');

// 保留精度用于计算，页面展示时再四舍五入。
function scoreRate(score) {
  const total = toNum(score.total_score, null);
  const full = toNum(score.full_score, null);
  if (total == null || total < 0 || full == null || full <= 0) return null;
  return total / full * 100;
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

module.exports = { scoreRate: scoreRate, round1: round1 };
