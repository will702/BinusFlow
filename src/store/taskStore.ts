import { create } from 'zustand';
import { Task, TaskStatus } from '../types';

interface TaskStore {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  deleteAllTasks: () => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  updateColorForDeletedColor: (removedHex: string, fallbackHex: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  getFilteredTasks: () => Task[];
  getFilteredTasksByStatus: (status: TaskStatus) => Task[];
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  searchQuery: '',
  
  addTask: (task) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    set((state) => ({ tasks: [...state.tasks, newTask] }));
  },
  
  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    }));
  },
  
  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    }));
  },
  
  deleteAllTasks: () => {
    set({ tasks: [] });
  },
  
  moveTask: (taskId, newStatus) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ),
    }));
  },

  updateTaskStatus: (taskId, newStatus) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      ),
    }));
  },

  updateColorForDeletedColor: (removedHex, fallbackHex) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.color === removedHex ? { ...task, color: fallbackHex } : task
      ),
    }));
  },
  
  setSearchQuery: (query) => {
    set({ searchQuery: query });
  },
  
  getFilteredTasks: () => {
    const { tasks, searchQuery } = get();
    if (!searchQuery.trim()) {
      return tasks;
    }
    const query = searchQuery.toLowerCase().trim();
    return tasks.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    );
  },

  getFilteredTasksByStatus: (status: TaskStatus) => {
    const { tasks, searchQuery } = get();
    // First filter by status
    const tasksByStatus = tasks.filter((task) => task.status === status);
    
    // If searchQuery is empty, return all tasks with this status
    if (!searchQuery.trim()) {
      return tasksByStatus;
    }
    
    // Filter by search query (case-insensitive)
    const query = searchQuery.toLowerCase().trim();
    return tasksByStatus.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    );
  },
}));

