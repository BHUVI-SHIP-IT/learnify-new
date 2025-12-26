import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
    category: 'assignment' | 'exam' | 'project' | 'reading' | 'other';
    dueDate: string;
    completed: boolean;
    subtasks: { id: string; title: string; completed: boolean }[];
    tags: string[];
    assignedTo?: string[];
    createdAt: string;
}

interface TaskState {
    tasks: Task[];
    addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    toggleTask: (id: string) => void;
    toggleSubtask: (taskId: string, subtaskId: string) => void;
    getTasks: () => Task[];
    getTasksByStatus: (completed: boolean) => Task[];
}

export const useTaskStore = create<TaskState>()(
    persist(
        (set, get) => ({
            tasks: [],

            addTask: (task) => {
                const newTask: Task = {
                    ...task,
                    id: Date.now().toString(),
                    createdAt: new Date().toISOString(),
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

            toggleTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id ? { ...task, completed: !task.completed } : task
                    ),
                }));
            },

            toggleSubtask: (taskId, subtaskId) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === taskId
                            ? {
                                ...task,
                                subtasks: task.subtasks.map((st) =>
                                    st.id === subtaskId ? { ...st, completed: !st.completed } : st
                                ),
                            }
                            : task
                    ),
                }));
            },

            getTasks: () => get().tasks,

            getTasksByStatus: (completed) => {
                return get().tasks.filter((task) => task.completed === completed);
            },
        }),
        {
            name: 'task-storage',
        }
    )
);
