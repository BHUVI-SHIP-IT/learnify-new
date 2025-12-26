import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface OnboardingStep {
    title: string;
    description: string;
    target?: string; // CSS selector for element to highlight
    position?: 'top' | 'bottom' | 'left' | 'right';
}

const onboardingSteps: OnboardingStep[] = [
    {
        title: 'Welcome to Learnify! 🎉',
        description: 'Your next-generation AI-powered learning ecosystem. Let me show you around!',
    },
    {
        title: 'Create Your First Workspace',
        description: 'Workspaces help you organize your learning materials. Click the "+" button to create one for Frontend, Backend, ML, or School work.',
        target: '.workspace-manager',
        position: 'bottom',
    },
    {
        title: 'Explore the Sidebar',
        description: 'Navigate between Dashboard, AI Tutor, Community, Analytics, and more using the sidebar.',
        target: 'aside',
        position: 'right',
    },
    {
        title: 'Check Your Assignments',
        description: 'View your school/college assignments and deadlines in the Institution Worklist. Add them to your workspace for easy access.',
        target: '.institution-worklist',
        position: 'top',
    },
    {
        title: 'Browse Career Roadmaps',
        description: 'Explore 50+ career roadmaps to guide your learning journey. From Frontend to ML, we have it all!',
        target: '.roadmaps-panel',
        position: 'top',
    },
];

export default function OnboardingTour() {
    const [isActive, setIsActive] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);
    const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

    useEffect(() => {
        // Check if user has completed onboarding
        const completed = localStorage.getItem('learnify_onboarding_completed');
        if (!completed) {
            // Show onboarding after a short delay
            setTimeout(() => setIsActive(true), 1000);
        } else {
            setHasCompletedOnboarding(true);
        }
    }, []);

    const handleNext = () => {
        if (currentStep < onboardingSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            handleComplete();
        }
    };

    const handlePrevious = () => {
        if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSkip = () => {
        handleComplete();
    };

    const handleComplete = () => {
        localStorage.setItem('learnify_onboarding_completed', 'true');
        setIsActive(false);
        setHasCompletedOnboarding(true);
    };

    if (hasCompletedOnboarding || !isActive) {
        return null;
    }

    const step = onboardingSteps[currentStep];
    const progress = ((currentStep + 1) / onboardingSteps.length) * 100;

    return (
        <AnimatePresence>
            {isActive && (
                <>
                    {/* Dark Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                        onClick={handleSkip}
                    />

                    {/* Spotlight Effect */}
                    {step.target && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 pointer-events-none z-[101]"
                            style={{
                                background: 'radial-gradient(circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), transparent 200px, rgba(0,0,0,0.9) 400px)',
                            }}
                        />
                    )}

                    {/* Tooltip Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[102] w-full max-w-lg"
                    >
                        <div className="cyber-glass p-8 rounded-[2rem] border-2 border-primary/30 shadow-[0_0_50px_rgba(132,204,22,0.3)] relative">
                            {/* Close Button */}
                            <button
                                onClick={handleSkip}
                                className="absolute top-6 right-6 h-10 w-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                            >
                                <X size={20} />
                            </button>

                            {/* Icon */}
                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                                <Sparkles size={32} className="text-white" />
                            </div>

                            {/* Content */}
                            <h2 className="text-3xl font-heading font-black mb-4">
                                {step.title}
                            </h2>
                            <p className="text-muted-foreground text-lg mb-8">
                                {step.description}
                            </p>

                            {/* Progress Bar */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                        Step {currentStep + 1} of {onboardingSteps.length}
                                    </span>
                                    <span className="text-xs font-bold text-primary">
                                        {Math.round(progress)}%
                                    </span>
                                </div>
                                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-primary to-accent"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${progress}%` }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </div>
                            </div>

                            {/* Navigation Buttons */}
                            <div className="flex gap-3">
                                {currentStep > 0 && (
                                    <Button
                                        onClick={handlePrevious}
                                        variant="outline"
                                        className="flex-1 h-12 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 font-bold"
                                    >
                                        <ArrowLeft size={20} className="mr-2" />
                                        Previous
                                    </Button>
                                )}

                                <Button
                                    onClick={currentStep === 0 ? handleSkip : handleNext}
                                    className={`h-12 rounded-xl font-bold ${currentStep === 0 ? 'flex-1' : 'flex-1'
                                        } ${currentStep === onboardingSteps.length - 1
                                            ? 'bg-gradient-to-r from-primary to-accent text-black'
                                            : 'bg-primary text-black'
                                        }`}
                                >
                                    {currentStep === 0 ? (
                                        'Skip Tour'
                                    ) : currentStep === onboardingSteps.length - 1 ? (
                                        <>
                                            Get Started
                                            <Sparkles size={20} className="ml-2" />
                                        </>
                                    ) : (
                                        <>
                                            Next
                                            <ArrowRight size={20} className="ml-2" />
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Skip Link */}
                            {currentStep > 0 && currentStep < onboardingSteps.length - 1 && (
                                <button
                                    onClick={handleSkip}
                                    className="w-full text-center mt-4 text-sm text-muted-foreground hover:text-white transition-colors"
                                >
                                    Skip tour
                                </button>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
