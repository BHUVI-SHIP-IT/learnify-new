import { motion, AnimatePresence } from 'framer-motion';
import { X, Brain, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface ReasoningStep {
    title: string;
    content: string;
    expanded?: boolean;
}

interface ReasoningDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    reasoning?: string[];
}

const mockReasoningSteps: ReasoningStep[] = [
    {
        title: '1. Understanding the Question',
        content: 'Analyzing the user\'s query to identify the main topic and learning level. The question is about React Hooks, specifically useState and useEffect. User appears to be at an intermediate level based on the phrasing.',
    },
    {
        title: '2. Planning the Response',
        content: 'Structuring the answer to include:\n- Clear explanation of concepts\n- Code examples for practical understanding\n- Best practices and common pitfalls\n- Related concepts for deeper learning',
    },
    {
        title: '3. Generating Code Examples',
        content: 'Creating practical, runnable code snippets that demonstrate:\n- useState for state management\n- useEffect for side effects\n- Proper cleanup in useEffect\n- Common use cases',
    },
    {
        title: '4. Reviewing for Accuracy',
        content: 'Verifying that:\n- Code examples are syntactically correct\n- Explanations are clear and beginner-friendly\n- No deprecated patterns are used\n- Best practices are followed',
    },
];

export default function ReasoningDrawer({ isOpen, onClose, reasoning }: ReasoningDrawerProps) {
    const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([0]));

    const toggleStep = (index: number) => {
        const newExpanded = new Set(expandedSteps);
        if (newExpanded.has(index)) {
            newExpanded.delete(index);
        } else {
            newExpanded.add(index);
        }
        setExpandedSteps(newExpanded);
    };

    const steps = reasoning ? reasoning.map((r, i) => ({
        title: `Step ${i + 1}`,
        content: r,
    })) : mockReasoningSteps;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-black/95 backdrop-blur-xl border-l border-white/10 z-50 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-gradient-to-b from-purple-500/10 to-transparent">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                    <Brain size={24} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-heading font-black tracking-tight">
                                        AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Reasoning</span>
                                    </h2>
                                    <p className="text-sm text-muted-foreground">How I think through your question</p>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={onClose}
                                className="h-10 w-10 rounded-xl hover:bg-white/10"
                            >
                                <X size={24} />
                            </Button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                            <div className="space-y-4">
                                {steps.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="cyber-glass rounded-2xl border border-white/10 overflow-hidden"
                                    >
                                        {/* Step Header */}
                                        <button
                                            onClick={() => toggleStep(index)}
                                            className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-all"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-bold ${expandedSteps.has(index)
                                                        ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white'
                                                        : 'bg-white/5 text-muted-foreground'
                                                    }`}>
                                                    {index + 1}
                                                </div>
                                                <h3 className="font-heading font-bold text-lg text-left">{step.title}</h3>
                                            </div>
                                            {expandedSteps.has(index) ? (
                                                <ChevronUp size={20} className="text-primary" />
                                            ) : (
                                                <ChevronDown size={20} className="text-muted-foreground" />
                                            )}
                                        </button>

                                        {/* Step Content */}
                                        <AnimatePresence>
                                            {expandedSteps.has(index) && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="p-5 pt-0 border-t border-white/5">
                                                        <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                                                            {step.content}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Info Box */}
                            <div className="mt-8 p-5 rounded-2xl bg-purple-500/10 border border-purple-500/20">
                                <p className="text-sm text-muted-foreground">
                                    💡 <strong className="text-white">Tip:</strong> This reasoning process helps you understand how AI approaches problems. Use it to learn problem-solving strategies!
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
