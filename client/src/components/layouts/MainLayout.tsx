import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import bgImage from '@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png';

interface MainLayoutProps {
    children: ReactNode;
    showBackground?: boolean;
}

export default function MainLayout({ children, showBackground = true }: MainLayoutProps) {
    return (
        <div className="min-h-screen w-full flex flex-col bg-background text-foreground font-sans overflow-hidden">
            {/* Ambient Lighting System */}
            {showBackground && (
                <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/10 blur-[150px] rounded-full animate-pulse-slow opacity-40" />
                    <div
                        className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/10 blur-[150px] rounded-full animate-pulse-slow opacity-40"
                        style={{ animationDelay: '-4s' }}
                    />
                    <div
                        className="absolute inset-[-10%] opacity-20 mix-blend-screen animate-slow-pan"
                        style={{ backgroundImage: `url(${bgImage})`, backgroundSize: '120% 120%' }}
                    />
                    {/* Animated Moving Grid */}
                    <div className="absolute inset-0 grid-background animate-grid-move animate-grid-blink opacity-30" />
                </div>
            )}

            {/* Main Content */}
            <motion.main
                className="relative z-10 flex-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                {children}
            </motion.main>
        </div>
    );
}
