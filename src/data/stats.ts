export const STATS_CONFIG = {
  github: {
    username: "om-parmar-2121",
    profileUrl: "https://github.com/om-parmar-2121",
  },
  leetcode: {
    username: "om_parmar57385",
    profileUrl: "https://leetcode.com/u/om_parmar57385/",
  },
  codeforces: {
    handle: "om_parmar2121",
    profileUrl: "https://codeforces.com/profile/om_parmar2121",
  },
} as const;

// === Type Definitions ===
export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubCalendarData {
  totalContributions: number;
  days: ContributionDay[];
}

export const difficulties = ["Easy", "Medium", "Hard"] as const;
export type Difficulty = (typeof difficulties)[number];

export type ContestRating =
  | { status: "rated"; value: number }
  | { status: "unrated" | "unavailable" };

export interface LeetCodeData {
  totalSolved: number;
  difficulty: Record<Difficulty, { solved: number; available: number | null }>;
  contestRating: ContestRating;
}

export interface CodeforcesData {
  currentRating: number | null;
  totalSolved: number;
  buckets: { rating: number; solved: number }[];
  unrated: number;
  complete: boolean;
  unidentified: number;
}
