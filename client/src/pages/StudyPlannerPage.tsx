import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, CheckCircle2, Circle, Trash2, Edit, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { useTaskStore, Task } from '@/stores/taskStore';

export default function StudyPlannerPage() {
    const { tasks, addTask, updateTask, deleteTask, toggleTask } = useTaskStore();
    const [showAddTask, setShowAddTask] = useState(false);
    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        priority: 'medium' as 'high' | 'medium' | 'low',
        category: 'assignment' as Task['category'],
        dueDate: '',
        subtasks: [],
        tags: [],
        completed: false,
    });

    const handleAddTask = () => {
        if (newTask.title.trim()) {
            addTask(newTask);
            setNewTask({
                title: '',
                description: '',
                priority: 'medium',
                category: 'assignment',
                dueDate: '',
                subtasks: [],
                tags: [],
                completed: false,
            });
            setShowAddTask(false);
        }
    };

    const upcomingTasks = tasks
        .filter(t => !t.completed && t.dueDate)
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    const completedTasks = tasks.filter(t => t.completed);

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'text-red-400 border-red-400/50 bg-red-500/10';
            case 'medium': return 'text-yellow-400 border-yellow-400/50 bg-yellow-500/10';
            case 'low': return 'text-green-400 border-green-400/50 bg-green-500/10';
            default: return 'text-gray-400 border-gray-400/50 bg-gray-500/10';
        }
    };

    const getCategoryIcon = (category: string) => {
        switch (category) {
            case 'assignment': return '📝';
            case 'exam': return '📚';
            case 'project': return '🚀';
            case 'reading': return '📖';
            default: return '📌';
        }
    };

    const getDaysUntil = (dueDate: string) => {
        const days = Math.ceil((new Date(dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
        if (days < 0) return `${Math.abs(days)} days overdue`;
        if (days === 0) return 'Due today';
        if (days === 1) return 'Due tomorrow';
        return `${days} days left`;
    };

    return (
        <DashboardLayout>
            <div className="min-h-screen p-8 lg:p-12 overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                                Study <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Planner</span>
                            </h1>
                            <p className="text-muted-foreground text-lg">Organize your tasks and deadlines</p>
                        </div>
                        <Button
                            onClick={() => setShowAddTask(!showAddTask)}
                            className="h-12 px-6 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                        >
                            <Plus size={20} className="mr-2" />
                            Add Task
                        </Button>
                    </div>

                    {/* Add Task Form */}
                    {showAddTask && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="cyber-glass p-6 rounded-2xl border border-white/10 mb-8"
                        >
                            <h3 className="font-heading font-bold text-lg mb-4">New Task</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <Input
                                    placeholder="Task title"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    className="bg-white/5 border-white/10"
                                />
                                <Input
                                    type="date"
                                    value={newTask.dueDate}
                                    onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                                    className="bg-white/5 border-white/10"
                                />
                                <select
                                    value={newTask.priority}
                                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                                    className="h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm"
                                >
                                    <option value="high">High Priority</option>
                                    <option value="medium">Medium Priority</option>
                                    <option value="low">Low Priority</option>
                                </select>
                                <select
                                    value={newTask.category}
                                    onChange={(e) => setNewTask({ ...newTask, category: e.target.value as any })}
                                    className="h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm"
                                >
                                    <option value="assignment">Assignment</option>
                                    <option value="exam">Exam</option>
                                    <option value="project">Project</option>
                                    <option value="reading">Reading</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <Input
                                placeholder="Description (optional)"
                                value={newTask.description}
                                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                className="bg-white/5 border-white/10 mb-4"
                            />
                            <div className="flex gap-3">
                                <Button onClick={handleAddTask} className="bg-primary text-black font-bold">
                                    Create Task
                                </Button>
                                <Button onClick={() => setShowAddTask(false)} variant="ghost">
                                    Cancel
                                </Button>
                            </div>
                        </motion.div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Upcoming Tasks */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="flex items-center gap-3 mb-4">
                                <Calendar size={24} className="text-primary" />
                                <h2 className="text-2xl font-heading font-bold">Upcoming Tasks</h2>
                                <span className="text-sm text-muted-foreground">({upcomingTasks.length})</span>
                            </div>

                            {upcomingTasks.length === 0 ? (
                                <div className="cyber-glass p-12 rounded-2xl border border-white/10 text-center">
                                    <CheckCircle2 size={48} className="mx-auto mb-4 text-primary" />
                                    <p className="text-lg font-bold mb-2">All caught up!</p>
                                    <p className="text-muted-foreground">No upcoming tasks. Add a new task to get started.</p>
                                </div>
                            ) : (
                                upcomingTasks.map((task) => (
                                    <motion.div
                                        key={task.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="cyber-glass p-6 rounded-2xl border border-white/10 hover:border-primary/30 transition-all group"
                                    >
                                        <div className="flex items-start gap-4">
                                            <button
                                                onClick={() => toggleTask(task.id)}
                                                className="mt-1 flex-shrink-0"
                                            >
                                                <Circle size={24} className="text-muted-foreground group-hover:text-primary transition-colors" />
                                            </button>
                                            <div className="flex-1">
                                                <div className="flex items-start justify-between mb-2">
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-xl">{getCategoryIcon(task.category)}</span>
                                                            <h3 className="font-heading font-bold text-lg">{task.title}</h3>
                                                        </div>
                                                        {task.description && (
                                                            <p className="text-sm text-muted-foreground">{task.description}</p>
                                                        )}
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 hover:bg-white/10"
                                                        >
                                                            <Edit size={16} />
                                                        </Button>
                                                        <Button
                                                            onClick={() => deleteTask(task.id)}
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 hover:bg-red-500/20 hover:text-red-400"
                                                        >
                                                            <Trash2 size={16} />
                                                        </Button>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3 flex-wrap">
                                                    <span className={`text-xs font-bold px-3 py-1 rounded-lg border ${getPriorityColor(task.priority)}`}>
                                                        {task.priority.toUpperCase()}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                        <Clock size={14} />
                                                        {getDaysUntil(task.dueDate)}
                                                    </span>
                                                    {new Date(task.dueDate) < new Date() && (
                                                        <span className="text-xs text-red-400 flex items-center gap-1">
                                                            <AlertCircle size={14} />
                                                            Overdue
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Sidebar - Completed & Stats */}
                        <div className="space-y-6">
                            {/* Quick Stats */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <h3 className="font-heading font-bold text-lg mb-4">Overview</h3>
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Total Tasks</div>
                                        <div className="text-3xl font-mono font-black">{tasks.length}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Completed</div>
                                        <div className="text-3xl font-mono font-black text-primary">{completedTasks.length}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Completion Rate</div>
                                        <div className="text-3xl font-mono font-black text-accent">
                                            {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Recently Completed */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <h3 className="font-heading font-bold text-lg mb-4">Recently Completed</h3>
                                {completedTasks.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">No completed tasks yet</p>
                                ) : (
                                    <div className="space-y-3">
                                        {completedTasks.slice(0, 5).map((task) => (
                                            <div key={task.id} className="flex items-start gap-3">
                                                <CheckCircle2 size={16} className="text-primary mt-1 flex-shrink-0" />
                                                <div className="flex-1">
                                                    <div className="text-sm font-bold line-through text-muted-foreground">{task.title}</div>
                                                    <div className="text-xs text-muted-foreground">{task.category}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
