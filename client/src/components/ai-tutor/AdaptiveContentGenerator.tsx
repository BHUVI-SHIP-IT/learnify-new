import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, CreditCard, BookOpen, Calculator, Download, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

type ContentType = 'quiz' | 'flashcards' | 'summary' | 'practice';

const contentTypes = [
    { id: 'quiz' as ContentType, name: 'Quiz', icon: FileText, description: 'Multiple choice questions' },
    { id: 'flashcards' as ContentType, name: 'Flashcards', icon: CreditCard, description: 'Study cards for memorization' },
    { id: 'summary' as ContentType, name: 'Summary', icon: BookOpen, description: 'Concise notes and key points' },
    { id: 'practice' as ContentType, name: 'Practice Problems', icon: Calculator, description: 'Exercises to test knowledge' },
];

const mockGeneratedContent = {
    quiz: `# React Hooks Quiz

**Question 1:** What is the purpose of useState in React?
a) To fetch data from an API
b) To manage component state
c) To handle routing
d) To style components

**Answer:** b) To manage component state

**Question 2:** When does useEffect run?
a) Only on component mount
b) After every render
c) Before component unmounts
d) Depends on the dependency array

**Answer:** d) Depends on the dependency array

**Question 3:** What does the cleanup function in useEffect do?
a) Removes the component from DOM
b) Cleans up side effects before re-running or unmounting
c) Clears all state
d) Resets props

**Answer:** b) Cleans up side effects before re-running or unmounting`,

    flashcards: `# React Hooks Flashcards

**Card 1:**
Front: What is useState?
Back: A React Hook that lets you add state to functional components. Returns an array with current state and a setter function.

**Card 2:**
Front: What is useEffect?
Back: A Hook for performing side effects in functional components. Runs after render and can clean up before re-running.

**Card 3:**
Front: What are Hook rules?
Back: 1) Only call Hooks at the top level 2) Only call Hooks from React functions 3) Don't call Hooks inside loops or conditions`,

    summary: `# React Hooks Summary

## Key Concepts

**useState**
- Adds state to functional components
- Returns [state, setState]
- Triggers re-render when state changes

**useEffect**
- Handles side effects (data fetching, subscriptions, DOM updates)
- Runs after render by default
- Can specify dependencies to control when it runs
- Can return cleanup function

**Best Practices**
- Keep Hooks at component top level
- Use multiple useStates for unrelated data
- Specify dependencies in useEffect
- Clean up subscriptions and timers

## Common Patterns
- Fetching data with useEffect
- Form handling with useState
- Subscribing to external data sources`,

    practice: `# React Hooks Practice Problems

**Problem 1: Counter Component**
Create a counter component using useState that:
- Displays current count
- Has increment and decrement buttons
- Resets to 0 with a reset button

**Problem 2: Data Fetching**
Build a component that:
- Fetches user data from an API using useEffect
- Shows loading state while fetching
- Displays error if fetch fails
- Cleans up on unmount

**Problem 3: Form Validation**
Create a login form with:
- Email and password fields using useState
- Real-time validation
- Submit button disabled until valid
- Clear form after submission`,
};

export default function AdaptiveContentGenerator() {
    const [selectedType, setSelectedType] = useState<ContentType>('quiz');
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState([50]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedContent, setGeneratedContent] = useState('');
    const [showContent, setShowContent] = useState(false);

    const handleGenerate = async () => {
        if (!topic.trim()) return;

        setIsGenerating(true);
        setShowContent(false);

        // Simulate generation delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        setGeneratedContent(mockGeneratedContent[selectedType]);
        setShowContent(true);
        setIsGenerating(false);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedContent);
    };

    const getDifficultyLabel = (value: number) => {
        if (value < 33) return 'Beginner';
        if (value < 66) return 'Intermediate';
        return 'Advanced';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Sparkles size={24} className="text-white" />
                </div>
                <div>
                    <h2 className="text-2xl font-heading font-black tracking-tight">
                        Content <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Generator</span>
                    </h2>
                    <p className="text-sm text-muted-foreground">Create custom learning materials with AI</p>
                </div>
            </div>

            {/* Content Type Selection */}
            <div>
                <Label className="text-sm font-bold uppercase tracking-wider mb-3 block">Content Type</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {contentTypes.map((type) => (
                        <button
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                            className={`p-4 rounded-xl border-2 transition-all text-left ${selectedType === type.id
                                    ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(132,204,22,0.2)]'
                                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                                }`}
                        >
                            <type.icon size={24} className={selectedType === type.id ? 'text-primary' : 'text-muted-foreground'} />
                            <h3 className="font-bold text-sm mt-2">{type.name}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{type.description}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Topic Input */}
            <div>
                <Label htmlFor="topic" className="text-sm font-bold uppercase tracking-wider mb-3 block">
                    Topic
                </Label>
                <Input
                    id="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., React Hooks, Python Basics, Machine Learning..."
                    className="h-12 bg-white/5 border-white/10"
                />
            </div>

            {/* Difficulty Slider */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <Label className="text-sm font-bold uppercase tracking-wider">Difficulty</Label>
                    <span className="text-sm font-bold text-primary">{getDifficultyLabel(difficulty[0])}</span>
                </div>
                <Slider
                    value={difficulty}
                    onValueChange={setDifficulty}
                    max={100}
                    step={1}
                    className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>Beginner</span>
                    <span>Intermediate</span>
                    <span>Advanced</span>
                </div>
            </div>

            {/* Generate Button */}
            <Button
                onClick={handleGenerate}
                disabled={!topic.trim() || isGenerating}
                className="w-full h-14 rounded-xl bg-gradient-to-r from-primary to-accent text-black font-bold uppercase tracking-wider disabled:opacity-50"
            >
                {isGenerating ? (
                    <>
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="mr-2"
                        >
                            <Sparkles size={20} />
                        </motion.div>
                        Generating...
                    </>
                ) : (
                    <>
                        <Sparkles size={20} className="mr-2" />
                        Generate Content
                    </>
                )}
            </Button>

            {/* Generated Content */}
            {showContent && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="cyber-glass p-6 rounded-2xl border border-white/10"
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-heading font-bold text-lg">Generated {contentTypes.find(t => t.id === selectedType)?.name}</h3>
                        <div className="flex gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleCopy}
                                className="h-9 px-3 rounded-xl hover:bg-white/10"
                            >
                                <Copy size={16} className="mr-2" />
                                Copy
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-9 px-3 rounded-xl hover:bg-white/10"
                            >
                                <Download size={16} className="mr-2" />
                                Export
                            </Button>
                        </div>
                    </div>

                    <div className="prose prose-invert max-w-none">
                        <pre className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground bg-white/5 p-4 rounded-xl">
                            {generatedContent}
                        </pre>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
