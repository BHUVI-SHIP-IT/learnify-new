import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Plus, X, Code, Server, Brain, Database, Shield, GraduationCap } from 'lucide-react';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import CreateWorkspaceModal from './CreateWorkspaceModal';

const workspaceIcons = {
    frontend: Code,
    backend: Server,
    ml: Brain,
    'data-science': Database,
    cybersecurity: Shield,
    school: GraduationCap,
};

const workspaceColors = {
    frontend: 'from-blue-500 to-cyan-500',
    backend: 'from-green-500 to-emerald-500',
    ml: 'from-purple-500 to-pink-500',
    'data-science': 'from-orange-500 to-red-500',
    cybersecurity: 'from-red-500 to-rose-500',
    school: 'from-primary to-accent',
};

export default function WorkspaceManager() {
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const { workspaces, activeWorkspaceId, setActiveWorkspace, removeWorkspace } = useWorkspaceStore();

    const handleRemoveWorkspace = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        removeWorkspace(id);
    };

    if (workspaces.length === 0) {
        return (
            <>
                <div className="cyber-glass p-8 rounded-[2rem] border border-white/10 text-center">
                    <div className="max-w-md mx-auto">
                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
                            <Plus size={40} className="text-white" />
                        </div>
                        <h3 className="text-2xl font-heading font-black mb-3">No Workspaces Yet</h3>
                        <p className="text-muted-foreground mb-6">
                            Create your first workspace to organize your learning materials and projects
                        </p>
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="h-14 px-8 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider inline-flex items-center gap-3"
                        >
                            <Plus size={20} />
                            Create Workspace
                        </button>
                    </div>
                </div>

                <CreateWorkspaceModal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                />
            </>
        );
    }

    return (
        <>
            <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-2">
                {/* Workspace Tabs */}
                {workspaces.map((workspace) => {
                    const Icon = workspaceIcons[workspace.type];
                    const isActive = workspace.id === activeWorkspaceId;

                    return (
                        <motion.button
                            key={workspace.id}
                            onClick={() => {
                                setActiveWorkspace(workspace.id);
                                window.location.href = `/workspace/${workspace.id}`;
                            }}
                            className={`relative flex items-center gap-3 px-6 py-4 rounded-2xl transition-all group min-w-fit ${isActive
                                ? 'bg-primary/10 border-2 border-primary shadow-[0_0_30px_rgba(132,204,22,0.2)]'
                                : 'bg-white/5 border-2 border-white/10 hover:border-white/20 hover:bg-white/10'
                                }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Active Indicator */}
                            {isActive && (
                                <motion.div
                                    layoutId="active-workspace"
                                    className="absolute inset-0 rounded-2xl bg-primary/5"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Icon */}
                            <div className={`h-8 w-8 rounded-lg bg-gradient-to-br ${workspaceColors[workspace.type]} flex items-center justify-center flex-shrink-0 relative z-10`}>
                                <Icon size={16} className="text-white" />
                            </div>

                            {/* Name */}
                            <span className={`font-ui font-bold text-sm uppercase tracking-wider relative z-10 ${isActive ? 'text-primary' : 'text-white'
                                }`}>
                                {workspace.name}
                            </span>

                            {/* Close Button */}
                            <button
                                onClick={(e) => handleRemoveWorkspace(e, workspace.id)}
                                className="h-6 w-6 rounded-lg bg-white/5 hover:bg-red-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all relative z-10 ml-2"
                            >
                                <X size={14} className="text-white group-hover:text-red-400" />
                            </button>
                        </motion.button>
                    );
                })}

                {/* Add Workspace Button */}
                <motion.button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="flex items-center justify-center h-14 w-14 rounded-2xl bg-white/5 border-2 border-white/10 hover:border-primary hover:bg-primary/10 transition-all flex-shrink-0"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Plus size={24} className="text-primary" />
                </motion.button>
            </div>

            <CreateWorkspaceModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />
        </>
    );
}
