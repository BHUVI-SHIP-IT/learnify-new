import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, FileText, Users, ExternalLink, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import DashboardLayout from '@/components/layouts/DashboardLayout';

interface ClassroomCourse {
    id: string;
    name: string;
    section: string;
    teacher: string;
    room: string;
    enrollmentCode: string;
}

interface Assignment {
    id: string;
    courseId: string;
    courseName: string;
    title: string;
    description: string;
    dueDate: string;
    points: number;
    status: 'assigned' | 'submitted' | 'graded';
    grade?: number;
}

const mockCourses: ClassroomCourse[] = [
    { id: '1', name: 'Advanced Mathematics', section: 'Section A', teacher: 'Dr. Smith', room: 'Room 301', enrollmentCode: 'abc123' },
    { id: '2', name: 'Computer Science', section: 'Section B', teacher: 'Prof. Johnson', room: 'Lab 2', enrollmentCode: 'xyz789' },
    { id: '3', name: 'Physics', section: 'Section C', teacher: 'Dr. Williams', room: 'Room 205', enrollmentCode: 'phy456' },
];

const mockAssignments: Assignment[] = [
    {
        id: '1',
        courseId: '1',
        courseName: 'Advanced Mathematics',
        title: 'Calculus Problem Set 5',
        description: 'Complete problems 1-20 from Chapter 5',
        dueDate: '2025-12-30T23:59:00',
        points: 100,
        status: 'assigned',
    },
    {
        id: '2',
        courseId: '2',
        courseName: 'Computer Science',
        title: 'Data Structures Project',
        description: 'Implement a binary search tree with all operations',
        dueDate: '2025-12-28T23:59:00',
        points: 150,
        status: 'submitted',
    },
    {
        id: '3',
        courseId: '3',
        courseName: 'Physics',
        title: 'Lab Report: Projectile Motion',
        description: 'Write a detailed lab report on the projectile motion experiment',
        dueDate: '2025-12-26T23:59:00',
        points: 50,
        status: 'graded',
        grade: 45,
    },
];

export default function ClassroomPage() {
    const [activeTab, setActiveTab] = useState<'courses' | 'assignments'>('courses');
    const [isConnected, setIsConnected] = useState(false);

    const getStatusIcon = (status: Assignment['status']) => {
        switch (status) {
            case 'assigned':
                return <Clock size={16} className="text-yellow-400" />;
            case 'submitted':
                return <CheckCircle size={16} className="text-blue-400" />;
            case 'graded':
                return <CheckCircle size={16} className="text-green-400" />;
        }
    };

    const getStatusText = (status: Assignment['status']) => {
        switch (status) {
            case 'assigned':
                return 'Not Submitted';
            case 'submitted':
                return 'Submitted';
            case 'graded':
                return 'Graded';
        }
    };

    const getDaysUntilDue = (dueDate: string) => {
        const due = new Date(dueDate);
        const now = new Date();
        const diff = due.getTime() - now.getTime();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return days;
    };

    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                                Google <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Classroom</span>
                            </h1>
                            <p className="text-muted-foreground text-lg">Sync your classes and assignments</p>
                        </div>

                        {!isConnected ? (
                            <Button
                                onClick={() => setIsConnected(true)}
                                className="h-14 px-8 rounded-2xl bg-gradient-to-r from-primary to-accent text-black font-bold uppercase tracking-wider"
                            >
                                <ExternalLink size={20} className="mr-2" />
                                Connect Google Classroom
                            </Button>
                        ) : (
                            <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-green-500/10 border-2 border-green-500/30">
                                <CheckCircle size={20} className="text-green-400" />
                                <span className="font-bold text-green-400">Connected</span>
                            </div>
                        )}
                    </div>

                    {!isConnected ? (
                        <div className="cyber-glass p-12 rounded-[3rem] border-white/10 text-center">
                            <div className="max-w-2xl mx-auto">
                                <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
                                    <BookOpen size={48} className="text-white" />
                                </div>
                                <h2 className="text-3xl font-heading font-black mb-4">Connect Your Classroom</h2>
                                <p className="text-muted-foreground text-lg mb-8">
                                    Link your Google Classroom account to automatically sync courses, assignments, and deadlines to Learnify.
                                </p>
                                <Button
                                    onClick={() => setIsConnected(true)}
                                    className="h-14 px-8 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                                >
                                    <ExternalLink size={20} className="mr-2" />
                                    Connect Now
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Tabs */}
                            <div className="flex gap-4 mb-8">
                                <button
                                    onClick={() => setActiveTab('courses')}
                                    className={`px-6 py-3 rounded-xl font-bold uppercase tracking-wider transition-all ${activeTab === 'courses'
                                            ? 'bg-primary text-black'
                                            : 'bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    <BookOpen size={20} className="inline mr-2" />
                                    Courses ({mockCourses.length})
                                </button>
                                <button
                                    onClick={() => setActiveTab('assignments')}
                                    className={`px-6 py-3 rounded-xl font-bold uppercase tracking-wider transition-all ${activeTab === 'assignments'
                                            ? 'bg-primary text-black'
                                            : 'bg-white/5 hover:bg-white/10'
                                        }`}
                                >
                                    <FileText size={20} className="inline mr-2" />
                                    Assignments ({mockAssignments.length})
                                </button>
                            </div>

                            {/* Content */}
                            {activeTab === 'courses' ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {mockCourses.map((course) => (
                                        <motion.div
                                            key={course.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="cyber-glass p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-all cursor-pointer group"
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                                    <BookOpen size={24} className="text-white" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                                    {course.section}
                                                </span>
                                            </div>

                                            <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                                                {course.name}
                                            </h3>

                                            <div className="space-y-2 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-2">
                                                    <Users size={14} />
                                                    <span>{course.teacher}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} />
                                                    <span>{course.room}</span>
                                                </div>
                                            </div>

                                            <div className="mt-4 pt-4 border-t border-white/10">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-muted-foreground">Code:</span>
                                                    <code className="px-2 py-1 rounded bg-white/5 text-primary font-mono text-xs">
                                                        {course.enrollmentCode}
                                                    </code>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {mockAssignments.map((assignment) => {
                                        const daysUntilDue = getDaysUntilDue(assignment.dueDate);
                                        const isOverdue = daysUntilDue < 0;
                                        const isDueSoon = daysUntilDue <= 2 && daysUntilDue >= 0;

                                        return (
                                            <motion.div
                                                key={assignment.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className={`cyber-glass p-6 rounded-2xl border-2 transition-all cursor-pointer hover:scale-[1.01] ${isOverdue
                                                        ? 'border-red-500/30 bg-red-500/5'
                                                        : isDueSoon
                                                            ? 'border-yellow-500/30 bg-yellow-500/5'
                                                            : 'border-white/10'
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                                                {assignment.courseName}
                                                            </span>
                                                            <div className="flex items-center gap-2 text-sm">
                                                                {getStatusIcon(assignment.status)}
                                                                <span className="font-bold">{getStatusText(assignment.status)}</span>
                                                            </div>
                                                        </div>

                                                        <h3 className="text-xl font-heading font-bold mb-2">
                                                            {assignment.title}
                                                        </h3>

                                                        <p className="text-muted-foreground text-sm mb-4">
                                                            {assignment.description}
                                                        </p>

                                                        <div className="flex items-center gap-6 text-sm">
                                                            <div className="flex items-center gap-2">
                                                                <Calendar size={14} className="text-muted-foreground" />
                                                                <span>
                                                                    Due: {new Date(assignment.dueDate).toLocaleDateString()}
                                                                    {isOverdue && <span className="text-red-400 ml-2">(Overdue)</span>}
                                                                    {isDueSoon && <span className="text-yellow-400 ml-2">(Due Soon)</span>}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <FileText size={14} className="text-muted-foreground" />
                                                                <span>{assignment.points} points</span>
                                                            </div>
                                                            {assignment.grade !== undefined && (
                                                                <div className="flex items-center gap-2 text-green-400 font-bold">
                                                                    <CheckCircle size={14} />
                                                                    <span>{assignment.grade}/{assignment.points}</span>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <Button
                                                        variant="ghost"
                                                        className="h-10 px-4 rounded-xl hover:bg-white/10 font-bold uppercase tracking-wider text-xs"
                                                    >
                                                        <ExternalLink size={16} className="mr-2" />
                                                        Open
                                                    </Button>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
