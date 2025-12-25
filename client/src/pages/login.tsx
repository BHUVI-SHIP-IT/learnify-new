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
  ShieldCheck,
  Cpu,
  MousePointer2,
  Gamepad2
} from "lucide-react";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import coreImage from "@assets/generated_images/cinematic_3d_crystal_core_with_energy_waves.png";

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
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.042-1.416-4.042-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6086 8.199-11.386 0-6.627-5.373-12-12-12z" />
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
    <div className="min-h-screen w-full flex overflow-hidden font-sans text-foreground bg-[#020408] relative">
      {/* Background Simulation */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-40 bg-cover bg-center mix-blend-color-dodge"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020408]/50 to-[#020408]" />
        
        {/* Animated HUD Grid */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: 'linear-gradient(rgba(132, 204, 22, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(132, 204, 22, 0.2) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      {/* Left Section - Hero Visuals */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex w-3/5 flex-col justify-center p-24 relative z-10"
      >
        <div className="relative mb-12">
           <motion.div
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="relative z-10 rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(132,204,22,0.15)]"
           >
             <img src={coreImage} className="w-full h-full object-cover" alt="Power Core" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-transparent" />
           </motion.div>
           
           {/* Dynamic Badge */}
           <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             className="absolute -top-6 -right-6 glass p-6 rounded-3xl border-primary/40 shadow-primary/20 shadow-2xl z-20"
           >
             <div className="flex items-center gap-3">
               <Cpu className="text-primary animate-pulse" size={24} />
               <div>
                 <p className="text-[10px] font-ui font-black text-primary tracking-widest">NEURAL LINK</p>
                 <p className="text-sm font-black">STABLE</p>
               </div>
             </div>
           </motion.div>
        </div>

        <div className="space-y-6">
          <h1 className="text-8xl font-heading font-black leading-[0.9] tracking-tighter italic">
            ASCEND <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#dfff70] to-accent drop-shadow-[0_0_20px_rgba(132,204,22,0.5)]">
              LIMITLESS
            </span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-lg leading-relaxed">
            Initialize your cognitive expansion. Join the elite network of developers mastering the machine.
          </p>
          
          <div className="flex gap-4 pt-4">
             <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3 border-white/5">
                <Gamepad2 className="text-primary" size={20} />
                <span className="text-xs font-ui font-black tracking-widest uppercase">Gamified Path</span>
             </div>
             <div className="glass px-6 py-3 rounded-2xl flex items-center gap-3 border-white/5">
                <MousePointer2 className="text-secondary" size={20} />
                <span className="text-xs font-ui font-black tracking-widest uppercase">Pro Interactions</span>
             </div>
          </div>
        </div>
      </motion.div>

      {/* Right Section - Auth Card */}
      <div className="w-full lg:w-2/5 flex items-center justify-center p-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <div className="cyber-glass p-12 rounded-[2.5rem] border-white/10 relative">
             <div className="mb-10 text-center">
                <h2 className="text-4xl font-heading font-black tracking-tight mb-2 uppercase">
                   {isLogin ? "Session: Start" : "Protocol: Join"}
                </h2>
                <p className="text-xs font-ui font-black text-muted-foreground tracking-widest uppercase">
                   {isLogin ? "Credentials required" : "Identity generation active"}
                </p>
             </div>

             <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-2">
                    <Label className="text-[10px] font-ui font-black tracking-widest uppercase text-muted-foreground">Identity Name</Label>
                    <Input placeholder="X-CALIBER" className="bg-white/5 border-white/10 h-12 rounded-xl focus:bg-white/10 transition-all" />
                  </motion.div>
                )}

                <div className="space-y-2">
                  <Label className="text-[10px] font-ui font-black tracking-widest uppercase text-muted-foreground">Neural Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                    <Input type="email" placeholder="synapse@learnify.io" className="pl-12 bg-white/5 border-white/10 h-12 rounded-xl focus:bg-white/10 transition-all" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-[10px] font-ui font-black tracking-widest uppercase text-muted-foreground">Pass-Key</Label>
                    {isLogin && <a href="#" className="text-[10px] font-ui font-black text-primary tracking-widest uppercase">Recover?</a>}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                    <Input type="password" placeholder="••••••••" className="pl-12 bg-white/5 border-white/10 h-12 rounded-xl focus:bg-white/10 transition-all" required />
                  </div>
                </div>

                <Button type="submit" className="w-full h-14 bg-primary text-black font-ui font-black text-xs tracking-widest rounded-2xl shadow-primary/20 shadow-xl hover:scale-105 transition-all">
                  {isLoading ? "SYNCING..." : isLogin ? "INITIALIZE" : "GENERATE"}
                </Button>
             </form>

             <div className="mt-8 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10"></span></div>
                  <div className="relative flex justify-center text-[9px] font-ui font-black tracking-[0.3em] uppercase"><span className="bg-[#05070a] px-4 text-muted-foreground">Direct Link</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl font-ui font-black text-[10px] tracking-widest uppercase">
                    <GoogleIcon /> Google
                  </Button>
                  <Button variant="outline" className="h-12 border-white/10 bg-white/5 hover:bg-white/10 rounded-xl font-ui font-black text-[10px] tracking-widest uppercase">
                    <GithubIcon /> GitHub
                  </Button>
                </div>

                <p className="text-center text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase">
                   {isLogin ? "No Access ID?" : "Already Synced?"}{" "}
                   <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline ml-2">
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
