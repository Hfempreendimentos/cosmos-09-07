export interface HistoricalPost {
  title: string;
  period: string;
  highlights: string[];
  story: string[];
  team: {
    coach: string;
    players: string[];
  };
  achievements: {
    title: string;
    description: string;
  }[];
}
