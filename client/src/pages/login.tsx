import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  ArrowRight, 
  Mail, 
  Lock,
  Zap,
  Terminal,
  Database,
  ShieldAlert
} from "lucide-react";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import holoImage from "@assets/generated_images/ultra-futuristic_holographic_interface_elements_in_3d.png";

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
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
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
    <div className="min-h-screen w-full flex flex-col lg:flex-row overflow-x-hidden overflow-y-auto font-sans text-foreground bg-background relative selection:bg-primary/40">
      {/* Simulation Backdrop */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-screen animate-pulse"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="absolute inset-0 scanline opacity-20" />
      </div>
      
      {/* Cinematic Content Section */}
      <motion.div 
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="w-full lg:w-[60%] flex flex-col justify-center p-8 md:p-16 lg:p-24 relative z-10"
      >
        <div className="relative mb-12 lg:mb-16 max-w-2xl mx-auto lg:mx-0">
           <motion.div
             whileHover={{ scale: 1.02, rotate: -1 }}
             className="relative z-10 rounded-[2rem] lg:rounded-[4rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(132,204,22,0.1)]"
           >
             <img src={holoImage} className="w-full h-auto lg:h-full object-cover" alt="Holographic Interface" />
             <div className="absolute inset-0 bg-gradient-to-tr from-background/90 via-transparent to-primary/5" />
           </motion.div>
           
           {/* Floating HUD Elements - Hidden on small screens to reduce clutter */}
           <motion.div 
             animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
             transition={{ duration: 5, repeat: Infinity }}
             className="hidden md:flex absolute -top-8 -left-8 lg:-top-12 lg:-left-12 cyber-panel p-4 lg:p-6 rounded-2xl lg:rounded-3xl border-primary/30 z-20"
           >
             <div className="flex items-center gap-4">
                <div className="h-10 w-10 lg:h-12 lg:w-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary glow-border-primary">
                   <Terminal size={20} />
                </div>
                <div>
                   <p className="text-[8px] lg:text-[10px] font-ui font-black text-primary tracking-[0.3em]">INIT_CORE</p>
                   <p className="text-xs lg:text-sm font-black uppercase">BOOTING...</p>
                </div>
             </div>
           </motion.div>

           <motion.div 
             animate={{ y: [0, 20, 0] }}
             transition={{ duration: 6, repeat: Infinity, delay: 1 }}
             className="hidden md:flex absolute -bottom-8 -right-8 lg:-bottom-10 lg:-right-10 cyber-panel p-4 lg:p-6 rounded-2xl lg:rounded-3xl border-secondary/30 z-20"
           >
             <div className="flex items-center gap-4">
                <div className="h-10 w-10 lg:h-12 lg:w-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary">
                   <Database size={20} />
                </div>
                <div>
                   <p className="text-[8px] lg:text-[10px] font-ui font-black text-secondary tracking-[0.3em]">DATA_SYNC</p>
                   <p className="text-xs lg:text-sm font-black text-white uppercase">READY</p>
                </div>
             </div>
           </motion.div>
        </div>

        <div className="space-y-6 lg:space-y-8 text-center lg:text-left max-w-3xl mx-auto lg:mx-0">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-xl mx-auto lg:mx-0">
             <Zap size={14} className="text-primary animate-bounce" />
             <span className="text-[8px] lg:text-[10px] font-ui font-black text-primary tracking-[0.2em] lg:tracking-[0.4em] uppercase">Enter the Knowledge Multiverse</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-heading font-black leading-[0.9] tracking-tighter italic">
            EVOLVE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x glow-text-primary">
              BEYOND
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground font-medium max-w-xl leading-relaxed mx-auto lg:mx-0">
            The next evolution of learning is here. Master complex architectures through an immersive, gamified neural interface.
          </p>
        </div>
      </motion.div>

      {/* Modernized Auth Terminal */}
      <div className="w-full lg:w-[40%] flex items-center justify-center p-6 md:p-8 lg:p-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg"
        >
          <div className="cyber-panel p-8 md:p-12 lg:p-16 rounded-[2rem] lg:rounded-[3.5rem] border-white/10 relative overflow-hidden">
             {/* Background Glows */}
             <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
             <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

             <div className="mb-10 lg:mb-12 text-center relative z-10">
                <div className="h-14 w-14 lg:h-16 lg:w-16 rounded-2xl bg-primary mx-auto flex items-center justify-center text-black mb-6 glow-border-primary shadow-[0_0_20px_rgba(132,204,22,0.5)]">
                   <ShieldAlert size={32} strokeWidth={2.5} />
                </div>
                <h2 className="text-3xl lg:text-4xl font-heading font-black tracking-tight mb-3 uppercase">
                   {isLogin ? "Neural Auth" : "Create Core"}
                </h2>
                <div className="flex justify-center gap-2 items-center">
                   <div className="h-1 w-1 rounded-full bg-primary animate-ping" />
                   <p className="text-[10px] font-ui font-black text-muted-foreground tracking-[0.2em] lg:tracking-[0.3em] uppercase">
                      Encryption Active
                   </p>
                </div>
             </div>

             <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6 relative z-10">
                {!isLogin && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-2">
                    <Label className="text-[9px] lg:text-[10px] font-ui font-black tracking-[0.1em] lg:tracking-[0.2em] uppercase text-primary/70">Access Alias</Label>
                    <Input placeholder="X-ARCHITECT" className="bg-white/[0.03] border-white/5 h-12 lg:h-14 rounded-xl lg:rounded-2xl focus:bg-white/10 focus:ring-primary/20 transition-all font-bold tracking-tight" />
                  </motion.div>
                )}

                <div className="space-y-2">
                  <Label className="text-[9px] lg:text-[10px] font-ui font-black tracking-[0.1em] lg:tracking-[0.2em] uppercase text-primary/70">Matrix Address</Label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input type="email" placeholder="synapse@matrix.io" className="pl-14 bg-white/[0.03] border-white/5 h-12 lg:h-14 rounded-xl lg:rounded-2xl focus:bg-white/10 focus:ring-primary/20 transition-all font-bold tracking-tight" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-[9px] lg:text-[10px] font-ui font-black tracking-[0.1em] lg:tracking-[0.2em] uppercase text-primary/70">Cryptic Key</Label>
                    {isLogin && <a href="#" className="text-[9px] lg:text-[10px] font-ui font-black text-primary/50 tracking-widest uppercase hover:text-primary transition-colors">Recover?</a>}
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input type="password" placeholder="••••••••" className="pl-14 bg-white/[0.03] border-white/5 h-12 lg:h-14 rounded-xl lg:rounded-2xl focus:bg-white/10 focus:ring-primary/20 transition-all font-bold tracking-tight" required />
                  </div>
                </div>

                <Button type="submit" className="w-full h-14 lg:h-16 bg-primary text-black font-ui font-black text-xs lg:text-sm tracking-[0.2em] rounded-xl lg:rounded-[1.5rem] shadow-primary/30 shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all group mt-2">
                  {isLoading ? "SYNCING..." : (
                    <span className="flex items-center gap-3">
                       {isLogin ? "INITIALIZE" : "CREATE CORE"}
                       <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </Button>
             </form>

             <div className="mt-8 lg:mt-10 space-y-6 lg:space-y-8 relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/5"></span></div>
                  <div className="relative flex justify-center text-[8px] lg:text-[9px] font-ui font-black tracking-[0.3em] lg:tracking-[0.4em] uppercase"><span className="bg-background/80 backdrop-blur-md px-4 lg:px-6 text-muted-foreground">Oauth Gateway</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-12 lg:h-14 border-white/5 bg-white/[0.03] hover:bg-white/10 rounded-xl lg:rounded-2xl font-ui font-black text-[9px] lg:text-[10px] tracking-widest uppercase transition-all">
                    <GoogleIcon /> Google
                  </Button>
                  <Button variant="outline" className="h-12 lg:h-14 border-white/5 bg-white/[0.03] hover:bg-white/10 rounded-xl lg:rounded-2xl font-ui font-black text-[9px] lg:text-[10px] tracking-widest uppercase transition-all">
                    <GithubIcon /> GitHub
                  </Button>
                </div>

                <p className="text-center text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground tracking-[0.2em] uppercase">
                   {isLogin ? "Need a neural ID?" : "Already synced?"}{" "}
                   <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:glow-text-primary ml-2 lg:ml-3 font-black underline underline-offset-4 decoration-primary/30">
                      {isLogin ? "REGISTER" : "LOGIN"}
                   </button>
                </p>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
