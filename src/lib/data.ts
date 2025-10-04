import type { Creator } from '@/lib/types';

const rawCreators = [
  {
    id: 'fcc',
    name: 'freeCodeCamp.org',
    avatarId: 'avatar-fcc',
    distribution: { beginner: 50, intermediate: 100, advanced: 80 },
  },
  {
    id: 'traversy',
    name: 'Traversy Media',
    avatarId: 'avatar-traversy',
    distribution: { beginner: 120, intermediate: 150, advanced: 40 },
  },
  {
    id: 'webdev',
    name: 'Web Dev Simplified',
    avatarId: 'avatar-webdev',
    distribution: { beginner: 80, intermediate: 90, advanced: 20 },
  },
  {
    id: 'fireship',
    name: 'Fireship',
    avatarId: 'avatar-fireship',
    distribution: { beginner: 20, intermediate: 110, advanced: 130 },
  },
  {
    id: 'kevin',
    name: 'Kevin Powell',
    avatarId: 'avatar-kevin',
    distribution: { beginner: 60, intermediate: 70, advanced: 10 },
  },
  {
    id: 'mosh',
    name: 'Programming with Mosh',
    avatarId: 'avatar-mosh',
    distribution: { beginner: 90, intermediate: 120, advanced: 90 },
  },
];

const calculateAverageDifficulty = (dist: { beginner: number; intermediate: number; advanced: number; }) => {
  const total = dist.beginner + dist.intermediate + dist.advanced;
  if (total === 0) return 0;
  const weightedSum = dist.beginner * 1 + dist.intermediate * 2 + dist.advanced * 3;
  return weightedSum / total;
};

export const creators: Creator[] = rawCreators
  .map(c => ({
    ...c,
    videosAnalyzed: c.distribution.beginner + c.distribution.intermediate + c.distribution.advanced,
    avgDifficultyScore: calculateAverageDifficulty(c.distribution),
    rank: 0, // placeholder for rank
  }))
  .sort((a, b) => b.avgDifficultyScore - a.avgDifficultyScore)
  .map((c, index) => ({ ...c, rank: index + 1 }));
