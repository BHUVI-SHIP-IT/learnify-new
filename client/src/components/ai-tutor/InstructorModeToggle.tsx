import { motion } from 'framer-motion';
import { GraduationCap, User } from 'lucide-react';
import { useAITutorStore } from '@/stores/aiTutorStore';

export default function InstructorModeToggle() {
    const { instructorMode, toggleInstructorMode } = useAITutorStore();

    return (
        <div className="cyber-glass p-6 rounded-2xl border border-white/10">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider">Learning Mode</h3>
                <div className={`px-3 py-1 rounded-lg text-xs font-bold uppercase ${instructorMode
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : 'bg-primary/20 text-primary border border-primary/30'
                    }`}>
                    {instructorMode ? 'Instructor' : 'Student'}
                </div>
            </div>

            {/* Toggle Switch */}
            <button
                onClick={toggleInstructorMode}
                className="w-full h-14 rounded-xl bg-white/5 border-2 border-white/10 relative overflow-hidden group hover:border-white/20 transition-all"
            >
                <motion.div
                    className={`absolute inset-y-0 left-0 w-1/2 rounded-lg ${instructorMode
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                            : 'bg-gradient-to-r from-primary to-accent'
                        }`}
                    animate={{ x: instructorMode ? '100%' : '0%' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />

                <div className="relative z-10 flex items-center justify-between px-4 h-full">
                    <div className={`flex items-center gap-2 transition-colors ${!instructorMode ? 'text-black' : 'text-white'
                        }`}>
                        <User size={18} />
                        <span className="font-bold text-sm">Student</span>
                    </div>

                    <div className={`flex items-center gap-2 transition-colors ${instructorMode ? 'text-black' : 'text-white'
                        }`}>
                        <span className="font-bold text-sm">Instructor</span>
                        <GraduationCap size={18} />
                    </div>
                </div>
            </button>

            {/* Description */}
            <div className="mt-4 space-y-2">
                <div className={`flex items-start gap-3 p-3 rounded-xl transition-all ${!instructorMode ? 'bg-primary/10 border border-primary/20' : 'bg-white/5'
                    }`}>
                    <User size={16} className={instructorMode ? 'text-muted-foreground' : 'text-primary'} />
                    <div>
                        <p className="text-xs font-bold mb-1">Student Mode</p>
                        <p className="text-xs text-muted-foreground">AI explains concepts and answers your questions</p>
                    </div>
                </div>

                <div className={`flex items-start gap-3 p-3 rounded-xl transition-all ${instructorMode ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-white/5'
                    }`}>
                    <GraduationCap size={16} className={instructorMode ? 'text-purple-400' : 'text-muted-foreground'} />
                    <div>
                        <p className="text-xs font-bold mb-1">Instructor Mode</p>
                        <p className="text-xs text-muted-foreground">AI asks questions to test your understanding</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
