import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, LayoutList, LayoutGrid, Filter, Users, MessageSquare, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { useTaskStore, Task } from '@/stores/taskStore';

type ViewMode = 'kanban' | 'list';

export default function TaskManagerPage() {
    const { tasks, addTask, updateTask, toggleTask } = useTaskStore();
    const [viewMode, setViewMode] = useState<ViewMode>('kanban');
    const [showAddTask, setShowAddTask] = useState(false);

    const todoTasks = tasks.filter(t => !t.completed);
    const doneTasks = tasks.filter(t => t.completed);

    return (
        <DashboardLayout>
            <div className="min-h-screen p-8 lg:p-12 overflow-y-auto custom-scrollbar">
                <div className="max-w-[1800px] mx-auto">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                                Task <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Manager</span>
                            </h1>
                            <p className="text-muted-foreground text-lg">Collaborate and manage tasks with your team</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="cyber-glass rounded-xl p-1 flex gap-1">
                                <button
                                    onClick={() => setViewMode('kanban')}
                                    className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'kanban' ? 'bg-primary text-black' : 'text-muted-foreground hover:text-white'
                                        }`}
                                >
                                    <LayoutGrid size={18} />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`px-4 py-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary text-black' : 'text-muted-foreground hover:text-white'
                                        }`}
                                >
                                    <LayoutList size={18} />
                                </button>
                            </div>
                            <Button
                                onClick={() => setShowAddTask(!showAddTask)}
                                className="h-12 px-6 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                            >
                                <Plus size={20} className="mr-2" />
                                New Task
                            </Button>
                        </div>
                    </div>

                    {/* Kanban View */}
                    {viewMode === 'kanban' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {/* To Do Column */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-3 w-3 rounded-full bg-yellow-400" />
                                        <h2 className="font-heading font-bold text-lg">To Do</h2>
                                        <span className="text-sm text-muted-foreground">({todoTasks.length})</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {todoTasks.map((task) => (
                                        <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} />
                                    ))}
                                    {todoTasks.length === 0 && (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <p className="text-sm">No tasks</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* In Progress Column */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-3 w-3 rounded-full bg-blue-400" />
                                        <h2 className="font-heading font-bold text-lg">In Progress</h2>
                                        <span className="text-sm text-muted-foreground">(0)</span>
                                    </div>
                                </div>
                                <div className="text-center py-12 text-muted-foreground">
                                    <p className="text-sm">Drag tasks here</p>
                                </div>
                            </div>

                            {/* Done Column */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-3 w-3 rounded-full bg-green-400" />
                                        <h2 className="font-heading font-bold text-lg">Done</h2>
                                        <span className="text-sm text-muted-foreground">({doneTasks.length})</span>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {doneTasks.map((task) => (
                                        <TaskCard key={task.id} task={task} onToggle={() => toggleTask(task.id)} completed />
                                    ))}
                                    {doneTasks.length === 0 && (
                                        <div className="text-center py-12 text-muted-foreground">
                                            <p className="text-sm">No completed tasks</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* List View */}
                    {viewMode === 'list' && (
                        <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                            <div className="space-y-3">
                                {tasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all flex items-center gap-4"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() => toggleTask(task.id)}
                                            className="h-5 w-5 rounded accent-primary"
                                        />
                                        <div className="flex-1">
                                            <h3 className={`font-bold ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                                                {task.title}
                                            </h3>
                                            <p className="text-sm text-muted-foreground">{task.description}</p>
                                        </div>
                                        <span className="text-xs px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                                            {task.priority}
                                        </span>
                                    </div>
                                ))}
                                {tasks.length === 0 && (
                                    <div className="text-center py-12 text-muted-foreground">
                                        <p>No tasks yet. Create your first task!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}

function TaskCard({ task, onToggle, completed = false }: { task: Task; onToggle: () => void; completed?: boolean }) {
    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'border-red-400/50 bg-red-500/10';
            case 'medium': return 'border-yellow-400/50 bg-yellow-500/10';
            case 'low': return 'border-green-400/50 bg-green-500/10';
            default: return 'border-gray-400/50 bg-gray-500/10';
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl bg-white/5 border ${getPriorityColor(task.priority)} hover:border-primary/30 transition-all cursor-pointer group`}
            onClick={onToggle}
        >
            <div className="flex items-start justify-between mb-3">
                <h3 className={`font-bold ${completed ? 'line-through text-muted-foreground' : ''}`}>
                    {task.title}
                </h3>
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                    {task.priority}
                </span>
            </div>
            {task.description && (
                <p className="text-sm text-muted-foreground mb-3">{task.description}</p>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>2</span>
                </div>
                <div className="flex items-center gap-1">
                    <MessageSquare size={14} />
                    <span>3</span>
                </div>
                <div className="flex items-center gap-1">
                    <Paperclip size={14} />
                    <span>1</span>
                </div>
            </div>
        </motion.div>
    );
}
