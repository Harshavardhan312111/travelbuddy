
import { User, Trip } from '../types';

export const calculateMatchScore = (user1: User, user2: User, trip?: Trip): number => {
  let score = 0;

  // 1. Common Interests (40%)
  const commonInterests = user1.interests.filter(i => user2.interests.includes(i));
  const unionInterests = new Set([...user1.interests, ...user2.interests]);
  const interestScore = unionInterests.size > 0 ? (commonInterests.length / unionInterests.size) * 40 : 0;
  score += interestScore;

  // 2. Budget Similarity (30%)
  const maxBudget = Math.max(user1.budget, user2.budget);
  const budgetDiff = Math.abs(user1.budget - user2.budget);
  const budgetScore = maxBudget > 0 ? (1 - budgetDiff / maxBudget) * 30 : 30;
  score += budgetScore;

  // 3. Travel Style Overlap (30%)
  const commonStyles = user1.travelStyle.filter(s => user2.travelStyle.includes(s));
  const unionStyles = new Set([...user1.travelStyle, ...user2.travelStyle]);
  const styleScore = unionStyles.size > 0 ? (commonStyles.length / unionStyles.size) * 30 : 0;
  score += styleScore;

  return Math.round(score);
};

export const findMatchesForTrip = (trip: Trip, currentUser: User, allUsers: User[]): { user: User; score: number }[] => {
  return allUsers
    .filter(u => u.id !== currentUser.id)
    .map(u => ({
      user: u,
      score: calculateMatchScore(currentUser, u, trip)
    }))
    .sort((a, b) => b.score - a.score);
};
