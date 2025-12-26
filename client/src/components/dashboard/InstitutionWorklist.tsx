import { motion } from 'framer-motion';
import { Calendar, Clock, AlertCircle, Plus, BookOpen, FileText, Presentation } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Task {
    id: string;
    title: string;
    type: 'assignment' | 'exam' | 'project';
    priority: 'high' | 'medium' | 'low';
    deadline: Date;
    institution: string;
    subject: string;
}

const mockTasks: Task[] = [
    {
        id: '1',
        title: 'React Final Project - Build E-commerce App',
        type: 'project',
        priority: 'high',
        deadline: new Date('2025-12-30'),
        institution: 'University',
        subject: 'Web Development'
    },
    {
        id: '2',
        title: 'Data Structures Mid-term Exam',
        type: 'exam',
        priority: 'high',
        deadline: new Date('2025-12-28'),
        institution: 'College',
        subject: 'Computer Science'
    },
    {
        id: '3',
        title: 'Machine Learning Assignment - Linear Regression',
        type: 'assignment',
        priority: 'medium',
        deadline: new Date('2026-01-05'),
        institution: 'University',
        subject: 'AI/ML'
    },
    {
        id: '4',
        title: 'Database Design Project',
        type: 'project',
        priority: 'medium',
        deadline: new Date('2026-01-10'),
        institution: 'College',
        subject: 'Database Systems'
    },
    {
        id: '5',
        title: 'Cybersecurity Quiz - Chapter 1-5',
        type: 'exam',
        priority: 'low',
        deadline: new Date('2026-01-15'),
        institution: 'School',
        subject: 'Security'
    },
];

const taskTypeIcons = {
    assignment: FileText,
    exam: BookOpen,
    project: Presentation,
};

const priorityColors = {
    high: 'from-red-500 to-rose-500',
    medium: 'from-orange-500 to-amber-500',
    low: 'from-blue-500 to-cyan-500',
};

const priorityShadows = {
    high: 'shadow-[0_0_30px_rgba(239,68,68,0.3)]',
    medium: 'shadow-[0_0_20px_rgba(249,115,22,0.2)]',
    low: 'shadow-[0_0_15px_rgba(59,130,246,0.1)]',
};

function getDaysUntilDeadline(deadline: Date): number {
    const now = new Date();
    const diff = deadline.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function InstitutionWorklist() {
    const handleAddToWorkspace = (taskId: string) => {
        console.log('Add task to workspace:', taskId);
        // TODO: Implement add to workspace functionality
    };

    if (mockTasks.length === 0) {
        return (
            <div className="cyber-glass p-8 rounded-[2rem] border border-white/10 text-center">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 opacity-50">
                    <Calendar size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-heading font-black mb-2">No Tasks Yet</h3>
                <p className="text-muted-foreground text-sm">
                    Your assignments and exams will appear here
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-2xl font-heading font-black tracking-tight">
                        Institution <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Worklist</span>
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">{mockTasks.length} pending tasks</p>
                </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                {mockTasks.map((task, index) => {
                    const Icon = taskTypeIcons[task.type];
                    const daysLeft = getDaysUntilDeadline(task.deadline);
                    const isUrgent = daysLeft <= 3;

                    return (
                        <motion.div
                            key={task.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`cyber-glass p-6 rounded-2xl border transition-all hover:scale-[1.02] ${isUrgent
                                    ? `border-red-500/30 ${priorityShadows.high}`
                                    : 'border-white/10'
                                }`}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-4 flex-1">
                                    {/* Icon */}
                                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${priorityColors[task.priority]} flex items-center justify-center flex-shrink-0`}>
                                        <Icon size={20} className="text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-heading font-bold text-base mb-2 line-clamp-2">{task.title}</h4>

                                        {/* Badges */}
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider">
                                                {task.type}
                                            </span>
                                            <span className={`px-3 py-1 rounded-lg bg-gradient-to-r ${priorityColors[task.priority]} text-white text-xs font-bold uppercase tracking-wider`}>
                                                {task.priority}
                                            </span>
                                            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-bold">
                                                {task.institution}
                                            </span>
                                        </div>

                                        {/* Subject */}
                                        <p className="text-sm text-muted-foreground mb-3">{task.subject}</p>

                                        {/* Deadline */}
                                        <div className="flex items-center gap-4 text-sm">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} className="text-primary" />
                                                <span className="text-muted-foreground">
                                                    {task.deadline.toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className={`flex items-center gap-2 ${isUrgent ? 'text-red-400' : 'text-muted-foreground'}`}>
                                                <Clock size={14} />
                                                <span className="font-bold">
                                                    {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                                                </span>
                                            </div>
                                            {isUrgent && (
                                                <div className="flex items-center gap-1 text-red-400">
                                                    <AlertCircle size={14} />
                                                    <span className="text-xs font-bold uppercase">Urgent</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <Button
                                onClick={() => handleAddToWorkspace(task.id)}
                                className="w-full h-10 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-bold uppercase tracking-wider text-xs"
                            >
                                <Plus size={16} className="mr-2" />
                                Add to Workspace
                            </Button>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
