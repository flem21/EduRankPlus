export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Creator {
  id: string;
  rank: number;
  name: string;
  avatarId: string;
  videosAnalyzed: number;
  distribution: {
    beginner: number;
    intermediate: number;
    advanced: number;
  };
  avgDifficultyScore: number;
}
