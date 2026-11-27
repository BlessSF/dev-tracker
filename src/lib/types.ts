export type SystemStatus = "active" | "paused" | "done";

export type System = {
  id: string;
  name: string;
  description: string | null;
  color: string;
  status: SystemStatus;
  created_at: string;
};

export type Task = {
  id: string;
  system_id: string;
  title: string;
  done: boolean;
  weight: number;
  completed_at: string | null;
  created_at: string;
};

export type Progress = {
  done: number;
  total: number;
  percent: number;
};

export type SystemWithProgress = System & { progress: Progress };
