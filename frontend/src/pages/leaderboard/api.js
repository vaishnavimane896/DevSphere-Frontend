import { api } from "../../lib/api";

export const leaderboardApi = {
  /** period: "daily" | "weekly" | "all-time" */
  list: (period, limit = 50) => api.get(`/coding/leaderboard?period=${period}&limit=${limit}`),
  compare: (a, b) => api.get(`/coding/leaderboard/compare?a=${a}&b=${b}`),
};
