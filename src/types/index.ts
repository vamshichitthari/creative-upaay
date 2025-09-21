export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low' | 'Completed';
  comments: number;
  files: number;
  users: string[];
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
  count: number;
  tasks: Task[];
}

export interface DashboardState {
  columns: Column[];
  filter: string;
  searchTerm: string;
}