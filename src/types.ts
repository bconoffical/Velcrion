export interface Level {
  id: number;
  rank: number;
  title: string;
  creators: string;
  wrHolder?: string | null;
  wrPercentage?: string | null;
  fpsTpsText: string;
  fpsTpsVal?: number | null;
  duration: string;
  points: string;
  tags: string; // JSON string
  thumbnailUrl: string;
  videoUrl?: string | null;
  levelIdStr: string;
  version?: string | null;
  isTwoPlayer?: boolean | null;
  hasRedEye?: boolean | null;
  description?: string | null;
}

export interface RecordItem {
  id: number;
  levelId: number;
  player: string;
  percentage: string;
  videoUrl: string;
  fpsTps?: string | null;
  notes?: string | null;
}
