import { motion } from 'framer-motion';
import { Plus, Code, Server, Brain, Database, Shield, GraduationCap, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface Roadmap {
    id: number;
    name: string;
    category: 'frontend' | 'backend' | 'ml' | 'data-science' | 'cybersecurity' | 'school';
    icon: string;
}

const mockRoadmaps: Roadmap[] = [
    // Frontend (10)
    { id: 1, name: 'React Developer', category: 'frontend', icon: '⚛️' },
    { id: 2, name: 'Vue.js Developer', category: 'frontend', icon: '💚' },
    { id: 3, name: 'Angular Developer', category: 'frontend', icon: '🅰️' },
    { id: 4, name: 'Frontend Architect', category: 'frontend', icon: '🏗️' },
    { id: 5, name: 'UI/UX Designer', category: 'frontend', icon: '🎨' },
    { id: 6, name: 'Web Performance Expert', category: 'frontend', icon: '⚡' },
    { id: 7, name: 'TypeScript Expert', category: 'frontend', icon: '📘' },
    { id: 8, name: 'Next.js Developer', category: 'frontend', icon: '▲' },
    { id: 9, name: 'Svelte Developer', category: 'frontend', icon: '🔥' },
    { id: 10, name: 'Mobile Web Developer', category: 'frontend', icon: '📱' },

    // Backend (10)
    { id: 11, name: 'Node.js Developer', category: 'backend', icon: '🟢' },
    { id: 12, name: 'Python Backend', category: 'backend', icon: '🐍' },
    { id: 13, name: 'Java Spring Boot', category: 'backend', icon: '☕' },
    { id: 14, name: 'Go Developer', category: 'backend', icon: '🔷' },
    { id: 15, name: 'Rust Developer', category: 'backend', icon: '🦀' },
    { id: 16, name: 'API Design Expert', category: 'backend', icon: '🔌' },
    { id: 17, name: 'Microservices Architect', category: 'backend', icon: '🏢' },
    { id: 18, name: 'GraphQL Developer', category: 'backend', icon: '◆' },
    { id: 19, name: 'DevOps Engineer', category: 'backend', icon: '⚙️' },
    { id: 20, name: 'Cloud Architect', category: 'backend', icon: '☁️' },

    // Machine Learning (10)
    { id: 21, name: 'ML Engineer', category: 'ml', icon: '🤖' },
    { id: 22, name: 'Deep Learning Expert', category: 'ml', icon: '🧠' },
    { id: 23, name: 'NLP Specialist', category: 'ml', icon: '💬' },
    { id: 24, name: 'Computer Vision', category: 'ml', icon: '👁️' },
    { id: 25, name: 'TensorFlow Developer', category: 'ml', icon: '🔶' },
    { id: 26, name: 'PyTorch Developer', category: 'ml', icon: '🔥' },
    { id: 27, name: 'MLOps Engineer', category: 'ml', icon: '🔄' },
    { id: 28, name: 'AI Research Scientist', category: 'ml', icon: '🔬' },
    { id: 29, name: 'Reinforcement Learning', category: 'ml', icon: '🎮' },
    { id: 30, name: 'Generative AI', category: 'ml', icon: '✨' },

    // Data Science (8)
    { id: 31, name: 'Data Scientist', category: 'data-science', icon: '📊' },
    { id: 32, name: 'Data Analyst', category: 'data-science', icon: '📈' },
    { id: 33, name: 'Business Intelligence', category: 'data-science', icon: '💼' },
    { id: 34, name: 'Data Engineer', category: 'data-science', icon: '🔧' },
    { id: 35, name: 'Big Data Specialist', category: 'data-science', icon: '🗄️' },
    { id: 36, name: 'Statistical Analyst', category: 'data-science', icon: '📉' },
    { id: 37, name: 'Data Visualization', category: 'data-science', icon: '🎨' },
    { id: 38, name: 'Quantitative Analyst', category: 'data-science', icon: '💹' },

    // Cybersecurity (7)
    { id: 39, name: 'Penetration Tester', category: 'cybersecurity', icon: '🔒' },
    { id: 40, name: 'Security Analyst', category: 'cybersecurity', icon: '🛡️' },
    { id: 41, name: 'Ethical Hacker', category: 'cybersecurity', icon: '👨‍💻' },
    { id: 42, name: 'Security Architect', category: 'cybersecurity', icon: '🏰' },
    { id: 43, name: 'Incident Responder', category: 'cybersecurity', icon: '🚨' },
    { id: 44, name: 'Cryptography Expert', category: 'cybersecurity', icon: '🔐' },
    { id: 45, name: 'Cloud Security', category: 'cybersecurity', icon: '☁️🔒' },

    // School (5)
    { id: 46, name: 'High School Math', category: 'school', icon: '➗' },
    { id: 47, name: 'Physics Mastery', category: 'school', icon: '⚛️' },
    { id: 48, name: 'Chemistry Expert', category: 'school', icon: '🧪' },
    { id: 49, name: 'Biology Scholar', category: 'school', icon: '🧬' },
    { id: 50, name: 'Computer Science', category: 'school', icon: '💻' },
];

const categoryColors = {
    frontend: 'from-blue-500 to-cyan-500',
    backend: 'from-green-500 to-emerald-500',
    ml: 'from-purple-500 to-pink-500',
    'data-science': 'from-orange-500 to-red-500',
    cybersecurity: 'from-red-500 to-rose-500',
    school: 'from-primary to-accent',
};

const categoryIcons = {
    frontend: Code,
    backend: Server,
    ml: Brain,
    'data-science': Database,
    cybersecurity: Shield,
    school: GraduationCap,
};

export default function RoadmapsPanel() {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const filteredRoadmaps = selectedCategory
        ? mockRoadmaps.filter(r => r.category === selectedCategory)
        : mockRoadmaps;

    const categories = Array.from(new Set(mockRoadmaps.map(r => r.category)));

    const handleAddToWorkspace = (roadmapId: number) => {
        console.log('Add roadmap to workspace:', roadmapId);
        // TODO: Implement add to workspace functionality
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-2xl font-heading font-black tracking-tight">
                        Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Roadmaps</span>
                    </h3>
                    <p className="text-muted-foreground text-sm mt-1">{mockRoadmaps.length} career paths available</p>
                </div>
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
                <button
                    onClick={() => setSelectedCategory(null)}
                    className={`px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap ${selectedCategory === null
                            ? 'bg-primary text-black'
                            : 'bg-white/5 border border-white/10 hover:bg-white/10'
                        }`}
                >
                    All ({mockRoadmaps.length})
                </button>
                {categories.map((category) => {
                    const Icon = categoryIcons[category as keyof typeof categoryIcons];
                    const count = mockRoadmaps.filter(r => r.category === category).length;

                    return (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 whitespace-nowrap ${selectedCategory === category
                                    ? 'bg-primary text-black'
                                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                }`}
                        >
                            <Icon size={14} />
                            {category.replace('-', ' ')} ({count})
                        </button>
                    );
                })}
            </div>

            {/* Roadmaps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
                {filteredRoadmaps.map((roadmap, index) => {
                    const CategoryIcon = categoryIcons[roadmap.category];

                    return (
                        <motion.div
                            key={roadmap.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.02 }}
                            className="cyber-glass p-5 rounded-2xl border border-white/10 hover:border-primary/30 transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-4">
                                {/* Icon */}
                                <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${categoryColors[roadmap.category]} flex items-center justify-center text-2xl flex-shrink-0`}>
                                    {roadmap.icon}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-heading font-bold text-sm mb-1 line-clamp-1">{roadmap.name}</h4>
                                    <div className="flex items-center gap-2">
                                        <CategoryIcon size={12} className="text-muted-foreground" />
                                        <span className="text-xs text-muted-foreground capitalize">
                                            {roadmap.category.replace('-', ' ')}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Button */}
                            <Button
                                onClick={() => handleAddToWorkspace(roadmap.id)}
                                className="w-full h-9 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-bold uppercase tracking-wider text-xs group-hover:bg-primary group-hover:text-black transition-all"
                            >
                                <Plus size={14} className="mr-2" />
                                Add to Workspace
                            </Button>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
