
const calculateScore = (user1, user2) => {
  let score = 0;

  // 1. Common Interests (40%)
  const set1 = new Set(user1.interests || []);
  const set2 = new Set(user2.interests || []);
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);
  score += union.size > 0 ? (intersection.size / union.size) * 40 : 0;

  // 2. Budget Similarity (30%)
  const maxBudget = Math.max(user1.budget, user2.budget);
  const diff = Math.abs(user1.budget - user2.budget);
  score += maxBudget > 0 ? (1 - diff / maxBudget) * 30 : 30;

  // 3. Travel Style (30%)
  const styleSet1 = new Set(user1.travelStyle || []);
  const styleSet2 = new Set(user2.travelStyle || []);
  const styleIntersection = new Set([...styleSet1].filter(x => styleSet2.has(x)));
  const styleUnion = new Set([...styleSet1, ...styleSet2]);
  score += styleUnion.size > 0 ? (styleIntersection.size / styleUnion.size) * 30 : 0;

  return Math.round(score);
};

module.exports = { calculateScore };
