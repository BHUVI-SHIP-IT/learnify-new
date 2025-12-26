import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Lock, Circle, Award, Clock, BookOpen, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface Milestone {
    id: number;
    title: string;
    description: string;
    estimatedTime: string;
    resources: string[];
    completed: boolean;
    locked: boolean;
}

const mockRoadmap = {
    title: 'React Developer',
    category: 'Frontend Development',
    totalMilestones: 8,
    completedMilestones: 2,
    milestones: [
        {
            id: 1,
            title: 'HTML & CSS Fundamentals',
            description: 'Master the basics of web development with HTML5 and CSS3',
            estimatedTime: '2 weeks',
            resources: ['MDN Web Docs', 'FreeCodeCamp', 'CSS Tricks'],
            completed: true,
            locked: false,
        },
        {
            id: 2,
            title: 'JavaScript Essentials',
            description: 'Learn core JavaScript concepts including ES6+ features',
            estimatedTime: '3 weeks',
            resources: ['JavaScript.info', 'Eloquent JavaScript', 'You Don\'t Know JS'],
            completed: true,
            locked: false,
        },
        {
            id: 3,
            title: 'React Basics',
            description: 'Understand components, props, state, and the React lifecycle',
            estimatedTime: '2 weeks',
            resources: ['React Official Docs', 'React Tutorial', 'Scrimba React Course'],
            completed: false,
            locked: false,
        },
        {
            id: 4,
            title: 'React Hooks',
            description: 'Master useState, useEffect, and custom hooks',
            estimatedTime: '1 week',
            resources: ['React Hooks Docs', 'useHooks.com', 'React Hooks Course'],
            completed: false,
            locked: true,
        },
        {
            id: 5,
            title: 'State Management',
            description: 'Learn Redux, Context API, and Zustand',
            estimatedTime: '2 weeks',
            resources: ['Redux Toolkit', 'Context API Guide', 'Zustand Docs'],
            completed: false,
            locked: true,
        },
        {
            id: 6,
            title: 'React Router',
            description: 'Implement routing and navigation in React apps',
            estimatedTime: '1 week',
            resources: ['React Router Docs', 'Routing Tutorial'],
            completed: false,
            locked: true,
        },
        {
            id: 7,
            title: 'Advanced Patterns',
            description: 'Higher-order components, render props, and compound components',
            estimatedTime: '2 weeks',
            resources: ['Advanced React Patterns', 'React Design Patterns'],
            completed: false,
            locked: true,
        },
        {
            id: 8,
            title: 'Testing & Deployment',
            description: 'Write tests with Jest and deploy to production',
            estimatedTime: '1 week',
            resources: ['Jest Docs', 'React Testing Library', 'Vercel Deployment'],
            completed: false,
            locked: true,
        },
    ] as Milestone[],
};

export default function SmartRoadmapViewer() {
    const [roadmap] = useState(mockRoadmap);
    const [expandedMilestone, setExpandedMilestone] = useState<number | null>(3);

    const progress = (roadmap.completedMilestones / roadmap.totalMilestones) * 100;

    const handleMilestoneClick = (milestone: Milestone) => {
        if (!milestone.locked) {
            setExpandedMilestone(expandedMilestone === milestone.id ? null : milestone.id);
        }
    };

    const handleMarkComplete = (milestoneId: number) => {
        // This would update the milestone status
        console.log('Mark complete:', milestoneId);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                <div className="flex items-start justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-heading font-black tracking-tight mb-2">
                            {roadmap.title}
                        </h1>
                        <p className="text-muted-foreground">{roadmap.category}</p>
                    </div>
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Award size={32} className="text-white" />
                    </div>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-bold uppercase tracking-wider">Overall Progress</span>
                        <span className="text-sm font-bold text-primary">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-3 bg-white/5" indicatorClassName="bg-gradient-to-r from-primary to-accent" />
                    <p className="text-xs text-muted-foreground">
                        {roadmap.completedMilestones} of {roadmap.totalMilestones} milestones completed
                    </p>
                </div>
            </div>

            {/* Milestones */}
            <div className="space-y-3">
                {roadmap.milestones.map((milestone, index) => {
                    const isExpanded = expandedMilestone === milestone.id;
                    const isLast = index === roadmap.milestones.length - 1;

                    return (
                        <div key={milestone.id} className="relative">
                            {/* Connecting Line */}
                            {!isLast && (
                                <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-white/10 z-0" />
                            )}

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative z-10 cyber-glass rounded-2xl border-2 transition-all ${milestone.completed
                                        ? 'border-green-500/30 bg-green-500/5'
                                        : milestone.locked
                                            ? 'border-white/10 opacity-60'
                                            : 'border-primary/30 bg-primary/5'
                                    }`}
                            >
                                {/* Milestone Header */}
                                <button
                                    onClick={() => handleMilestoneClick(milestone)}
                                    disabled={milestone.locked}
                                    className="w-full p-5 flex items-start gap-4 text-left hover:bg-white/5 transition-all disabled:cursor-not-allowed"
                                >
                                    {/* Status Icon */}
                                    <div className={`flex-shrink-0 h-12 w-12 rounded-xl flex items-center justify-center ${milestone.completed
                                            ? 'bg-green-500/20 text-green-400'
                                            : milestone.locked
                                                ? 'bg-white/5 text-muted-foreground'
                                                : 'bg-primary/20 text-primary'
                                        }`}>
                                        {milestone.completed ? (
                                            <CheckCircle2 size={24} />
                                        ) : milestone.locked ? (
                                            <Lock size={24} />
                                        ) : (
                                            <Circle size={24} />
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-4 mb-2">
                                            <h3 className="font-heading font-bold text-lg">{milestone.title}</h3>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground flex-shrink-0">
                                                <Clock size={14} />
                                                {milestone.estimatedTime}
                                            </div>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{milestone.description}</p>
                                    </div>
                                </button>

                                {/* Expanded Content */}
                                {isExpanded && !milestone.locked && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="border-t border-white/10 p-5"
                                    >
                                        <div className="space-y-4">
                                            {/* Resources */}
                                            <div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <BookOpen size={16} className="text-primary" />
                                                    <h4 className="font-bold text-sm uppercase tracking-wider">Learning Resources</h4>
                                                </div>
                                                <div className="space-y-2">
                                                    {milestone.resources.map((resource, i) => (
                                                        <a
                                                            key={i}
                                                            href="#"
                                                            className="flex items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group"
                                                        >
                                                            <ExternalLink size={14} className="text-muted-foreground group-hover:text-primary" />
                                                            <span className="text-sm">{resource}</span>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Action Button */}
                                            {!milestone.completed && (
                                                <Button
                                                    onClick={() => handleMarkComplete(milestone.id)}
                                                    className="w-full h-12 rounded-xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                                                >
                                                    <CheckCircle2 size={20} className="mr-2" />
                                                    Mark as Complete
                                                </Button>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        </div>
                    );
                })}
            </div>

            {/* Completion Certificate Preview */}
            {progress === 100 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="cyber-glass p-8 rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-accent/10 text-center"
                >
                    <Award size={64} className="mx-auto text-primary mb-4" />
                    <h3 className="text-2xl font-heading font-black mb-2">Congratulations! 🎉</h3>
                    <p className="text-muted-foreground mb-6">
                        You've completed the {roadmap.title} roadmap!
                    </p>
                    <Button className="h-12 px-8 rounded-xl bg-gradient-to-r from-primary to-accent text-black font-bold uppercase tracking-wider">
                        <Award size={20} className="mr-2" />
                        Download Certificate
                    </Button>
                </motion.div>
            )}
        </div>
    );
}
