import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import {
    BookOpen,
    Gamepad2,
    Users,
    BarChart3,
    Settings,
    X,
    ArrowRight
} from 'lucide-react';
import { useNavigationStore } from '@/stores/navigationStore';
import { ROUTES } from '@/lib/routes';

const CLUSTERS = [
    {
        id: 'learning',
        name: 'Learning',
        icon: BookOpen,
        color: 'from-primary to-[#dfff70]',
        routes: [
            { name: 'AI Tutor', path: ROUTES.AI_TUTOR, description: 'Your personal AI learning companion' },
            { name: 'Roadmaps', path: ROUTES.ROADMAPS, description: '40+ career learning paths' },
            { name: 'Workspaces', path: ROUTES.WORKSPACES, description: 'Multi-tool learning environments' },
        ],
    },
    {
        id: 'gaming',
        name: 'Gaming',
        icon: Gamepad2,
        color: 'from-secondary to-accent',
        routes: [
            { name: 'Game Hub', path: ROUTES.GAME_HUB, description: 'Educational games and challenges' },
            { name: 'Leaderboard', path: ROUTES.LEADERBOARD, description: 'Compete globally' },
            { name: 'Achievements', path: ROUTES.ACHIEVEMENTS, description: 'Your badges and rewards' },
        ],
    },
    {
        id: 'social',
        name: 'Social',
        icon: Users,
        color: 'from-blue-500 to-cyan-500',
        routes: [
            { name: 'Community', path: ROUTES.COMMUNITY, description: 'Connect with learners' },
            { name: 'Forums', path: ROUTES.FORUMS, description: 'Ask and answer questions' },
            { name: 'Study Groups', path: ROUTES.GROUPS, description: 'Collaborative learning' },
        ],
    },
    {
        id: 'analytics',
        name: 'Analytics',
        icon: BarChart3,
        color: 'from-pink-500 to-rose-500',
        routes: [
            { name: 'Performance', path: ROUTES.ANALYTICS, description: 'Track your progress' },
            { name: 'Activity Log', path: ROUTES.ACTIVITY_LOG, description: 'Detailed learning history' },
        ],
    },
    {
        id: 'settings',
        name: 'Settings',
        icon: Settings,
        color: 'from-gray-500 to-slate-500',
        routes: [
            { name: 'Profile', path: ROUTES.PROFILE, description: 'Manage your profile' },
            { name: 'Accessibility', path: ROUTES.ACCESSIBILITY, description: 'Customize your experience' },
            { name: 'Security', path: ROUTES.SECURITY, description: 'Account security' },
        ],
    },
] as const;

export default function ClusterNavigation() {
    const { activeCluster, showClusterScreen, setActiveCluster, setShowClusterScreen } = useNavigationStore();
    const [, setLocation] = useLocation();

    const handleClusterClick = (clusterId: string) => {
        setActiveCluster(clusterId as any);
        setShowClusterScreen(true);
    };

    const handleRouteClick = (path: string) => {
        setShowClusterScreen(false);
        setLocation(path);
    };

    const handleClose = () => {
        setShowClusterScreen(false);
        setActiveCluster(null);
    };

    const selectedCluster = CLUSTERS.find(c => c.id === activeCluster);

    return (
        <>
            {/* Cluster Selector - Floating Dock Style */}
            <motion.div
                className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <div className="cyber-glass px-6 py-4 rounded-[2rem] border border-white/10 shadow-2xl flex items-center gap-4">
                    {CLUSTERS.map((cluster, index) => (
                        <motion.button
                            key={cluster.id}
                            onClick={() => handleClusterClick(cluster.id)}
                            className={`relative h-14 w-14 rounded-2xl flex items-center justify-center transition-all group ${activeCluster === cluster.id
                                    ? 'bg-primary text-black scale-110'
                                    : 'bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white'
                                }`}
                            whileHover={{ scale: 1.1, y: -8 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <cluster.icon size={24} strokeWidth={activeCluster === cluster.id ? 3 : 2} />

                            {/* Tooltip */}
                            <div className="absolute bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                <div className="bg-black/90 text-white px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap">
                                    {cluster.name}
                                </div>
                            </div>
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Cluster Screen - Full Screen Overlay */}
            <AnimatePresence>
                {showClusterScreen && selectedCluster && (
                    <motion.div
                        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="h-full w-full flex flex-col items-center justify-center p-8">
                            {/* Close Button */}
                            <motion.button
                                onClick={handleClose}
                                className="absolute top-8 right-8 h-14 w-14 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-white transition-all"
                                whileHover={{ scale: 1.1, rotate: 90 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <X size={24} />
                            </motion.button>

                            {/* Cluster Header */}
                            <motion.div
                                className="text-center mb-16"
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <div className={`inline-flex h-24 w-24 rounded-3xl bg-gradient-to-br ${selectedCluster.color} items-center justify-center mb-6 shadow-2xl`}>
                                    <selectedCluster.icon size={48} className="text-white" strokeWidth={2.5} />
                                </div>
                                <h1 className="text-6xl font-heading font-black tracking-tighter mb-4">
                                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${selectedCluster.color}`}>
                                        {selectedCluster.name}
                                    </span>
                                </h1>
                                <p className="text-muted-foreground text-lg">Choose your destination</p>
                            </motion.div>

                            {/* Route Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
                                {selectedCluster.routes.map((route, index) => (
                                    <motion.button
                                        key={route.path}
                                        onClick={() => handleRouteClick(route.path)}
                                        className="cyber-glass p-8 rounded-[2rem] border border-white/10 text-left group hover:border-primary/50 transition-all"
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + index * 0.1 }}
                                        whileHover={{ scale: 1.05, y: -8 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-2xl font-heading font-black tracking-tight text-white group-hover:text-primary transition-colors">
                                                {route.name}
                                            </h3>
                                            <ArrowRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-2 transition-all" size={24} />
                                        </div>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {route.description}
                                        </p>
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
