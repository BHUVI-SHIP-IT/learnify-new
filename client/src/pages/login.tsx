import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Trophy, 
  Flame, 
  ArrowRight, 
  Mail, 
  Lock,
  Zap,
  Star,
  ShieldCheck
} from "lucide-react";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import shapesImage from "@assets/generated_images/abstract_3d_gaming_geometric_shapes_with_neon_glow.png";

// Custom Google/OAuth Icons
const GoogleIcon = () => (
  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
  </svg>
);

const GithubIcon = () => (
  <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex overflow-hidden font-sans text-foreground bg-[#05070a] relative">
      {/* Dynamic Background Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute inset-[-10%] opacity-40 bg-cover bg-center mix-blend-screen animate-slow-pan"
          style={{ backgroundImage: `url(${bgImage})`, backgroundSize: '120% 120%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#05070a] via-transparent to-primary/10" />
        
        {/* Large Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-primary/10 blur-[150px] rounded-full animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] bg-secondary/10 blur-[150px] rounded-full animate-pulse-slow" style={{ animationDelay: '-4s' }} />

        {/* Animated Particles Simulation */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/40 rounded-full"
              initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%", opacity: 0 }}
              animate={{ 
                y: [null, "-100%"], 
                opacity: [0, 1, 0],
                x: [null, (Math.random() - 0.5) * 200 + "px"] 
              }}
              transition={{ 
                duration: Math.random() * 10 + 10, 
                repeat: Infinity, 
                ease: "linear",
                delay: Math.random() * 10
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Left Section - Ultra-Modern Marketing */}
      <motion.div 
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex w-[55%] flex-col justify-center p-20 relative z-10"
      >
        <div className="relative group mb-12">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 2, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative"
          >
            <img src={shapesImage} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gaming Visual" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Floating Achievement Card */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute bottom-6 right-6 glass p-4 rounded-2xl flex items-center gap-4 border-primary/30"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                <Zap className="fill-current" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">New Milestone</p>
                <p className="text-sm font-bold">Fastest Learner Award</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <ShieldCheck className="text-primary h-4 w-4" />
            <span className="text-sm font-semibold tracking-wide">ENTER THE MULTIVERSE OF KNOWLEDGE</span>
          </div>

          <h1 className="text-7xl font-heading font-black leading-[1.1] tracking-tighter">
            Ascend Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#dfff70] to-secondary animate-gradient-x">
              Learning Rank
            </span>
          </h1>

          <div className="flex gap-10 mt-10">
            <div className="space-y-1">
              <p className="text-3xl font-heading font-bold text-white">#15</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Global Rank</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="space-y-1">
              <p className="text-3xl font-heading font-bold text-white">12.5k</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">XP Earned</p>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="space-y-1">
              <p className="text-3xl font-heading font-bold text-white">24</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Day Streak</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Section - Enhanced Login/Signup Card */}
      <div className="w-full lg:w-[45%] flex items-center justify-center p-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-[480px]"
        >
          <div className="glass p-10 md:p-12 rounded-[2.5rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
            {/* Animated Glow Backdrops */}
            <motion.div 
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" 
            />
            <motion.div 
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" 
            />

            <div className="mb-10 text-center relative z-10">
              <motion.div
                key={isLogin ? 'login' : 'signup'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <h2 className="text-4xl font-heading font-black tracking-tight">{isLogin ? "Welcome Back" : "Join the Elite"}</h2>
                <p className="text-muted-foreground font-medium">
                  {isLogin ? "Access your learning command center" : "Start your journey to mastery today"}
                </p>
              </motion.div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 overflow-hidden"
                  >
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      placeholder="Master Learner" 
                      className="bg-white/5 border-white/10 h-12 focus:ring-primary/50"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="learner@learnify.io" 
                    className="pl-12 bg-white/5 border-white/10 h-12 focus:ring-primary/50 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {isLogin && <a href="#" className="text-xs text-primary font-bold hover:brightness-110 tracking-wide uppercase">Forgot?</a>}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-12 bg-white/5 border-white/10 h-12 focus:ring-primary/50 transition-all"
                    required
                  />
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center space-x-2 py-1">
                  <Checkbox id="remember" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                  <Label htmlFor="remember" className="text-sm font-medium text-muted-foreground cursor-pointer">Stay synced across devices</Label>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-black bg-primary text-black hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_10px_30px_rgba(132,204,22,0.3)] group"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-3">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-5 w-5 border-2 border-black border-t-transparent rounded-full"
                    />
                    SYNCING...
                  </div>
                ) : (
                  <span className="flex items-center gap-2 tracking-tighter uppercase">
                    {isLogin ? "Initialize Session" : "Create Core Account"} 
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-8 space-y-6 relative z-10">
              <div className="relative">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold"><span className="bg-[#0f1420] px-4 text-muted-foreground">Or Connect With</span></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 hover:text-white font-bold transition-all">
                  <GoogleIcon /> Google
                </Button>
                <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 hover:text-white font-bold transition-all">
                  <GithubIcon /> GitHub
                </Button>
              </div>

              <p className="text-center text-sm font-medium text-muted-foreground">
                {isLogin ? "New to the platform?" : "Already a member?"}{" "}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary font-bold hover:underline transition-all"
                >
                  {isLogin ? "Initialize Signup" : "Return to Login"}
                </button>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
