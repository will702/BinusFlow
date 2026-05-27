export type TaskStatus = "todo" | "inprogress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  color: string;
}

export interface Color {
  id: string;
  hex: string;
}

