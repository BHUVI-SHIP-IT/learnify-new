import { ReactNode } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import {
    LayoutDashboard,
    Activity,
    Sword,
    Dna,
    Award,
    Settings,
    LogOut,
    Zap,
    Timer,
    Calendar,
    CheckSquare,
    School,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useNavigationStore } from '@/stores/navigationStore';
import MainLayout from './MainLayout';

interface DashboardLayoutProps {
    children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [, setLocation] = useLocation();
    const { sidebarCollapsed, toggleSidebar } = useNavigationStore();

    const handleLogout = () => {
        setLocation('/');
    };

    return (
        <MainLayout>
            <div className="min-h-screen w-full flex">
                {/* Side Navigation - Auto-hide with hover trigger */}
                <div className="group fixed left-0 top-0 h-screen z-50 flex">
                    {/* Thin trigger bar - always visible */}
                    <div className="w-1 bg-primary/20 hover:bg-primary/40 transition-colors" />

                    {/* Sidebar content - hidden by default, slides in on hover */}
                    <aside
                        className="w-0 group-hover:w-80 h-screen border-r border-white/5 bg-black/60 backdrop-blur-3xl flex flex-col transition-all duration-300 ease-in-out border-r-primary/10 overflow-hidden"
                    >
                        <div className="p-8 flex items-center gap-4 flex-shrink-0">
                            <motion.div
                                whileHover={{ rotate: 180, scale: 1.1 }}
                                className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-[0_0_20px_rgba(132,204,22,0.5)]"
                            >
                                <Zap size={28} className="fill-current" />
                            </motion.div>
                            <div>
                                <h2 className="font-heading font-black text-2xl tracking-tight leading-none whitespace-nowrap">LEARNIFY</h2>
                                <p className="text-[10px] font-ui font-bold text-primary tracking-[0.3em] uppercase mt-1 whitespace-nowrap">Version 4.0.0</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-3 min-h-0">
                            <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" />
                            <SidebarItem icon={Activity} label="AI Tutor" path="/ai-tutor" />
                            <SidebarItem icon={Sword} label="Community" path="/community" />
                            <SidebarItem icon={Dna} label="Analytics" path="/analytics" />
                            <SidebarItem icon={Award} label="Achievements" path="/achievements" />

                            {/* Phase 5: Study Tools */}
                            <SidebarItem icon={Timer} label="Focus Room" path="/focus-room" />
                            <SidebarItem icon={Calendar} label="Study Planner" path="/study-planner" />
                            <SidebarItem icon={CheckSquare} label="Task Manager" path="/task-manager" />

                            {/* Classroom & Collaboration */}
                            <SidebarItem icon={School} label="Google Classroom" path="/classroom" />
                        </div>

                        {/* Bottom Section */}
                        <div className="border-t border-white/5 bg-black/20 flex-shrink-0">
                            {/* System Integrity Card */}
                            <div className="cyber-glass p-5 rounded-3xl m-6 border-primary/20">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[10px] font-ui font-black tracking-widest text-primary">SYSTEM INTEGRITY</span>
                                    <span className="text-[10px] font-black text-white">99.9%</span>
                                </div>
                                <Progress value={92} className="h-1.5 bg-white/5" indicatorClassName="bg-primary shadow-[0_0_10px_theme(colors.primary)]" />
                            </div>

                            <div className="px-6 pb-6 space-y-3">
                                <SidebarItem icon={Settings} label="Settings" path="/settings" />
                                <SidebarItem
                                    icon={LogOut}
                                    label="Logout"
                                    onClick={handleLogout}
                                    className="text-red-500/80 hover:text-red-400 hover:bg-red-500/10"
                                />
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Main Content Area */}
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </MainLayout>
    );
}

interface SidebarItemProps {
    icon: any;
    label: string;
    path?: string;
    onClick?: () => void;
    badge?: number;
    className?: string;
}

function SidebarItem({ icon: Icon, label, path, onClick, badge, className = '' }: SidebarItemProps) {
    const [location, setLocation] = useLocation();
    const active = path ? location === path : false;

    const handleClick = () => {
        if (onClick) {
            onClick();
        } else if (path) {
            setLocation(path);
        }
    };

    return (
        <button
            onClick={handleClick}
            className={`w-full flex items-center gap-6 px-6 py-5 rounded-2xl transition-all duration-500 group/item relative overflow-hidden ${active
                ? 'bg-primary/10 text-primary shadow-[inset_0_0_30px_rgba(132,204,22,0.05)]'
                : 'text-muted-foreground hover:text-white hover:bg-white/5'
                } ${className}`}
        >
            {active && (
                <motion.div
                    layoutId="nav-active"
                    className="absolute left-0 top-0 bottom-0 w-2 bg-primary shadow-[0_0_25px_theme(colors.primary)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}
            <Icon
                size={24}
                className={`transition-all duration-500 flex-shrink-0 ${active
                    ? 'scale-110 drop-shadow-[0_0_12px_theme(colors.primary)]'
                    : 'group-hover/item:scale-110 group-hover/item:text-white'
                    }`}
                strokeWidth={active ? 3 : 2}
            />
            <span className="font-ui font-black text-[10px] uppercase tracking-[0.2em] whitespace-nowrap">{label}</span>
            {badge && (
                <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-black text-[10px] font-black shadow-[0_0_15px_theme(colors.primary)]">
                    {badge}
                </span>
            )}
        </button>
    );
}
