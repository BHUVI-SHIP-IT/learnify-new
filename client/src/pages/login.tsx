import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Trophy, 
  Target, 
  Flame, 
  ArrowRight, 
  Mail, 
  Lock,
  Github,
  Twitter
} from "lucide-react";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full flex overflow-hidden font-sans text-foreground bg-background relative">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Left Section - Marketing & Gamification Preview */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex w-1/2 flex-col justify-center p-16 relative z-10"
      >
        <div className="max-w-xl space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI-Powered Learning V2.0 Live
          </div>

          <h1 className="text-6xl font-heading font-bold leading-tight tracking-tight">
            Level Up Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Learning Experience
            </span>
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed">
            Join the next-generation ecosystem where education meets gamification. 
            Track skills, earn rewards, and master new technologies with AI guidance.
          </p>

          {/* Floating Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-4 rounded-xl border-l-4 border-l-primary"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Trophy size={20} />
                </div>
                <span className="text-sm text-muted-foreground">Global Rank</span>
              </div>
              <div className="text-2xl font-bold font-heading">#15 <span className="text-xs font-normal text-muted-foreground">of 23k</span></div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-card p-4 rounded-xl border-l-4 border-l-secondary"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-secondary/10 text-secondary">
                  <Flame size={20} />
                </div>
                <span className="text-sm text-muted-foreground">Weekly Streak</span>
              </div>
              <div className="text-2xl font-bold font-heading">24 <span className="text-xs font-normal text-muted-foreground">Days</span></div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-primary/20 blur-3xl rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 bg-secondary/20 blur-3xl rounded-full pointer-events-none"></div>

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-heading font-bold mb-2">Welcome Back</h2>
              <p className="text-muted-foreground">Enter your credentials to access the command center.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="learner@learnify.io" 
                    className="pl-10 bg-black/20 border-white/10 focus:border-primary/50 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    className="pl-10 bg-black/20 border-white/10 focus:border-primary/50 h-11"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="remember" className="border-white/20 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground">Remember for 30 days</Label>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(132,204,22,0.3)] transition-all duration-300"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Login to Dashboard <ArrowRight size={18} />
                  </span>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10 hover:text-white">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Button>
                <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10 hover:text-white">
                  <Twitter className="mr-2 h-4 w-4" /> Twitter
                </Button>
              </div>
              <p className="text-center mt-6 text-sm text-muted-foreground">
                Don't have an account? <a href="#" className="text-primary hover:underline font-medium">Sign Up</a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
