import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Code, Server, Brain, Database, Shield, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useWorkspaceStore, WorkspaceType } from '@/stores/workspaceStore';

interface CreateWorkspaceModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const workspaceTypes = [
    {
        id: 'frontend' as WorkspaceType,
        name: 'Frontend Development',
        icon: Code,
        color: 'from-blue-500 to-cyan-500',
        description: 'React, Vue, Angular'
    },
    {
        id: 'backend' as WorkspaceType,
        name: 'Backend Development',
        icon: Server,
        color: 'from-green-500 to-emerald-500',
        description: 'Node.js, Python, Java'
    },
    {
        id: 'ml' as WorkspaceType,
        name: 'Machine Learning',
        icon: Brain,
        color: 'from-purple-500 to-pink-500',
        description: 'TensorFlow, PyTorch'
    },
    {
        id: 'data-science' as WorkspaceType,
        name: 'Data Science',
        icon: Database,
        color: 'from-orange-500 to-red-500',
        description: 'Pandas, NumPy, R'
    },
    {
        id: 'cybersecurity' as WorkspaceType,
        name: 'Cybersecurity',
        icon: Shield,
        color: 'from-red-500 to-rose-500',
        description: 'Penetration Testing'
    },
    {
        id: 'school' as WorkspaceType,
        name: 'School Worklist',
        icon: GraduationCap,
        color: 'from-primary to-accent',
        description: 'Assignments & Projects'
    },
];

export default function CreateWorkspaceModal({ isOpen, onClose }: CreateWorkspaceModalProps) {
    const [selectedType, setSelectedType] = useState<WorkspaceType | null>(null);
    const [workspaceName, setWorkspaceName] = useState('');
    const addWorkspace = useWorkspaceStore(state => state.addWorkspace);

    const handleCreate = () => {
        if (selectedType && workspaceName.trim()) {
            addWorkspace({
                name: workspaceName,
                type: selectedType,
                panels: [],
            });

            // Reset and close
            setSelectedType(null);
            setWorkspaceName('');
            onClose();
        }
    };

    const handleTypeSelect = (type: WorkspaceType) => {
        setSelectedType(type);
        if (!workspaceName) {
            const typeName = workspaceTypes.find(t => t.id === type)?.name || '';
            setWorkspaceName(`My ${typeName}`);
        }
    };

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
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-4xl"
                    >
                        <div className="cyber-glass p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden">
                            {/* Animated Background Glow */}
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
                                transition={{ duration: 8, repeat: Infinity }}
                                className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"
                            />

                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-8 right-8 h-12 w-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all"
                            >
                                <X size={24} />
                            </button>

                            {/* Header */}
                            <div className="mb-10 relative z-10">
                                <h2 className="text-4xl font-heading font-black tracking-tighter mb-2">
                                    Create New <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Workspace</span>
                                </h2>
                                <p className="text-muted-foreground text-lg">Choose a workspace type to get started</p>
                            </div>

                            {/* Workspace Types Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 relative z-10">
                                {workspaceTypes.map((type) => (
                                    <motion.button
                                        key={type.id}
                                        onClick={() => handleTypeSelect(type.id)}
                                        className={`p-6 rounded-2xl border-2 transition-all text-left ${selectedType === type.id
                                                ? 'border-primary bg-primary/10 shadow-[0_0_30px_rgba(132,204,22,0.3)]'
                                                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                                            }`}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4`}>
                                            <type.icon size={24} className="text-white" />
                                        </div>
                                        <h3 className="text-lg font-heading font-black mb-1">{type.name}</h3>
                                        <p className="text-xs text-muted-foreground">{type.description}</p>
                                    </motion.button>
                                ))}
                            </div>

                            {/* Workspace Name Input */}
                            {selectedType && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-4 mb-8 relative z-10"
                                >
                                    <Label htmlFor="workspace-name" className="text-sm font-bold uppercase tracking-wider">
                                        Workspace Name
                                    </Label>
                                    <Input
                                        id="workspace-name"
                                        value={workspaceName}
                                        onChange={(e) => setWorkspaceName(e.target.value)}
                                        placeholder="Enter workspace name..."
                                        className="h-14 bg-white/5 border-white/10 text-lg"
                                        autoFocus
                                    />
                                </motion.div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-4 relative z-10">
                                <Button
                                    onClick={onClose}
                                    variant="outline"
                                    className="flex-1 h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    onClick={handleCreate}
                                    disabled={!selectedType || !workspaceName.trim()}
                                    className="flex-1 h-14 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Create Workspace
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
