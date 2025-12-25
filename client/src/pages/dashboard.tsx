import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart2, 
  Users, 
  Calendar, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  ChevronDown,
  PlayCircle,
  CheckCircle2,
  Zap,
  Star,
  Plus,
  Compass,
  Sword,
  Shield,
  Dna,
  Flame,
  Activity,
  Award,
  Cpu,
  Target,
  Trophy,
  Rocket,
  ShieldCheck,
  BrainCircuit,
  Boxes
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis
} from "recharts";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import characterImage from "@assets/generated_images/futuristic_3d_avatar_of_a_learner_with_cybernetic_gear.png";
import cyberEye from "@assets/generated_images/cybernetic_eye_with_data_streams_and_neon_glow.png";

// Enhanced Mock Data
const weeklyActivity = [
  { day: 'MON', intensity: 30, cognitive: 20 },
  { day: 'TUE', intensity: 60, cognitive: 45 },
  { day: 'WED', intensity: 45, cognitive: 55 },
  { day: 'THU', intensity: 100, cognitive: 80 },
  { day: 'FRI', intensity: 20, cognitive: 30 },
  { day: 'SAT', intensity: 80, cognitive: 70 },
  { day: 'SUN', intensity: 25, cognitive: 20 },
];

const lessons = [
  { id: 1, title: "Neural Networks Fundamentals", duration: "14:20", completed: true, current: false, xp: 250 },
  { id: 2, title: "Advanced Quantum Computing", duration: "28:45", completed: true, current: false, xp: 400 },
  { id: 3, title: "AI-Driven UX Optimization", duration: "41:10", completed: false, current: true, xp: 650 },
  { id: 4, title: "Bio-Digital Interfaces", duration: "32:05", completed: false, current: false, xp: 300 },
  { id: 5, title: "Cyber-Security Protocols", duration: "55:10", completed: false, current: false, xp: 800 },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans overflow-hidden relative">
       {/* High-Performance Visual Backdrop */}
       <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(132,204,22,0.05)_0%,transparent_50%)]" />
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.05)_0%,transparent_50%)]" />
          <div className="absolute inset-0 opacity-10 mix-blend-overlay scanline" style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover' }} />
       </div>

      {/* Cyber-Sidebar (Scrollable) */}
      <aside className="w-24 lg:w-80 h-screen border-r border-white/5 bg-black/80 backdrop-blur-3xl flex flex-col fixed left-0 top-0 z-50 transition-all duration-700 ease-[0.16, 1, 0.3, 1] border-r-primary/5">
        <div className="p-8 flex items-center gap-5 flex-shrink-0">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 90 }}
            className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-primary/40 shadow-xl glow-border-primary"
          >
            <Zap size={28} className="fill-current" />
          </motion.div>
          <div className="hidden lg:block">
            <h2 className="font-heading font-black text-2xl tracking-tighter leading-none">LEARNIFY</h2>
            <p className="text-[10px] font-ui font-bold text-primary tracking-[0.4em] uppercase mt-1.5">Simulation Active</p>
          </div>
        </div>

        {/* Scrollable Nav Terminal */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-10 custom-scrollbar">
           <div>
              <p className="text-[10px] font-ui font-black text-muted-foreground/50 tracking-[0.4em] uppercase mb-5 px-3">System Hub</p>
              <nav className="space-y-3">
                <SidebarItem icon={LayoutDashboard} label="Control" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
                <SidebarItem icon={Compass} label="Missions" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} badge="05" />
                <SidebarItem icon={Sword} label="Arena" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
                <SidebarItem icon={Dna} label="Genesis" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
              </nav>
           </div>

           <div>
              <p className="text-[10px] font-ui font-black text-muted-foreground/50 tracking-[0.4em] uppercase mb-5 px-3">Allied Network</p>
              <nav className="space-y-3">
                <SidebarItem icon={Users} label="Cadets" onClick={() => {}} />
                <SidebarItem icon={Calendar} label="Ops Log" onClick={() => {}} />
              </nav>
           </div>

           <div className="px-3">
              <div className="cyber-panel p-6 rounded-[2rem] border-primary/20 relative group overflow-hidden">
                 <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]" />
                 <div className="flex items-center justify-between mb-4 relative z-10">
                    <span className="text-[10px] font-ui font-black tracking-widest text-primary">TITAN_RANK</span>
                    <Trophy size={16} className="text-primary glow-text-primary" />
                 </div>
                 <Progress value={92} className="h-2 bg-white/5 rounded-full" indicatorClassName="bg-primary glow-border-primary" />
                 <div className="flex justify-between items-center mt-4 relative z-10">
                    <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">350 XP to LVL 43</p>
                    <Star size={12} className="text-primary/50" />
                 </div>
              </div>
           </div>
        </div>

        <div className="p-8 mt-auto flex-shrink-0 border-t border-white/5 bg-black/40">
          <SidebarItem icon={Settings} label="Config" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Shutdown" onClick={handleLogout} className="text-red-500/80 hover:text-red-400 hover:bg-red-500/10" />
        </div>
      </aside>

      {/* Main Simulation Deck */}
      <main className="flex-1 ml-24 lg:ml-80 p-8 lg:p-14 h-screen overflow-y-auto relative z-10 custom-scrollbar">
        {/* Hyper-Header */}
        <header className="flex items-center justify-between mb-14 gap-10">
          <div className="relative w-full max-w-2xl hidden md:block group">
            <Search className="absolute left-6 top-5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="SEARCH THE MATRIX..." 
              className="pl-16 h-16 bg-white/[0.03] border-none rounded-3xl font-ui font-black text-[11px] tracking-[0.2em] focus:bg-white/[0.07] transition-all shadow-inner"
            />
            <div className="absolute right-6 top-5 px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black text-muted-foreground tracking-widest uppercase">CTRL_K</div>
          </div>

          <div className="flex items-center gap-8 ml-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="hidden lg:flex h-16 px-10 bg-primary text-black hover:bg-primary/90 rounded-[1.5rem] font-ui font-black text-[11px] tracking-[0.2em] shadow-primary/30 shadow-2xl glow-border-primary">
                <Plus className="mr-3 h-6 w-6 stroke-[4]" /> UPLOAD DATA
              </Button>
            </motion.div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-16 pl-3 pr-8 flex items-center gap-5 rounded-[1.5rem] hover:bg-white/5 transition-all group border border-transparent hover:border-white/10 shadow-2xl">
                  <div className="relative">
                    <Avatar className="h-12 w-12 border-2 border-primary/40 group-hover:border-primary transition-all shadow-xl">
                      <AvatarImage src={characterImage} />
                      <AvatarFallback>XC</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1.5 -right-1.5 h-5 w-5 rounded-full bg-green-500 border-[3px] border-background shadow-lg shadow-green-500/30" />
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-sm font-ui font-black tracking-widest text-white glow-text-primary">X-CALIBER</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mt-1.5 opacity-80">LEGENDARY_MAGE</p>
                  </div>
                  <ChevronDown className="h-5 w-5 text-muted-foreground group-hover:text-white transition-colors ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 bg-[#080a10] border-white/10 text-white p-4 rounded-[2.5rem] backdrop-blur-3xl shadow-3xl">
                <DropdownMenuLabel className="font-heading font-black px-4 py-4 text-xs tracking-[0.3em] opacity-50">PLAYER_IDENTITY</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-2xl px-6 py-5 focus:bg-white/10 cursor-pointer font-bold transition-all flex items-center gap-4 group">
                   <ShieldCheck className="text-primary group-hover:scale-110 transition-transform" /> AUGMENTATIONS
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-2xl px-6 py-5 focus:bg-white/10 cursor-pointer font-bold transition-all flex items-center gap-4 group">
                   <Boxes className="text-secondary group-hover:scale-110 transition-transform" /> VAULT ACCESS
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem onClick={handleLogout} className="rounded-2xl px-6 py-5 text-red-400 focus:bg-red-500/10 cursor-pointer font-bold transition-all flex items-center gap-4 group">
                   <LogOut className="group-hover:translate-x-1 transition-transform" /> TERMINAL EXIT
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Dynamic Matrix Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 lg:col-span-8 cyber-panel p-12 rounded-[4rem] border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15 opacity-50" />
              <div className="relative z-10 flex flex-col xl:flex-row justify-between items-center gap-12">
                 <div className="space-y-8 flex-1 min-w-0">
                    <div className="flex items-center gap-4">
                       <span className="px-4 py-1.5 rounded-full bg-primary/20 text-primary text-[10px] font-ui font-black tracking-[0.3em] whitespace-nowrap glow-border-primary">OP: ACTIVE</span>
                       <Activity size={16} className="text-primary animate-pulse flex-shrink-0" />
                    </div>
                    <h1 className="text-5xl lg:text-[5.5rem] font-heading font-black tracking-tighter italic leading-[0.85] break-words">
                       NEURAL <br />
                       <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x glow-text-primary">ARCHITECT</span>
                    </h1>
                    <div className="flex flex-wrap gap-5">
                       <Button className="h-16 px-12 rounded-[1.5rem] bg-white text-black font-ui font-black text-[11px] tracking-[0.2em] hover:scale-105 transition-all shadow-2xl">RESUME_SIM</Button>
                       <Button variant="ghost" className="h-16 px-10 rounded-[1.5rem] border border-white/10 text-white font-ui font-black text-[11px] tracking-[0.2em] hover:bg-white/5">DATA_LOGS</Button>
                    </div>
                 </div>
                 <div className="flex items-center gap-12 flex-shrink-0 pt-8 xl:pt-0 border-t xl:border-t-0 border-white/5 w-full xl:w-auto justify-center">
                    <div className="text-center">
                       <p className="text-6xl lg:text-8xl font-heading font-black text-white italic drop-shadow-2xl">#04</p>
                       <p className="text-[10px] font-ui font-black text-muted-foreground tracking-[0.4em] mt-3 uppercase">GLOBAL_RANK</p>
                    </div>
                    <div className="w-px h-24 bg-white/10 hidden xl:block" />
                    <div className="text-center">
                       <p className="text-6xl lg:text-8xl font-heading font-black text-primary italic drop-shadow-2xl">87%</p>
                       <p className="text-[10px] font-ui font-black text-muted-foreground tracking-[0.4em] mt-3 uppercase">SYNC_RATE</p>
                    </div>
                 </div>
              </div>
              {/* Visual Flare */}
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute -right-40 -top-40 h-[500px] w-[500px] border-[60px] border-primary/[0.02] rounded-full pointer-events-none"
              />
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="col-span-12 lg:col-span-4 cyber-panel p-12 rounded-[4rem] border-white/10 flex flex-col justify-between group overflow-hidden bg-gradient-to-br from-secondary/5 to-transparent">
              <div className="flex justify-between items-start relative z-10">
                 <div className="h-20 w-20 rounded-[2rem] bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_40px_rgba(168,85,247,0.3)] glow-border-secondary">
                    <Flame size={40} className="fill-current" />
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-ui font-black text-muted-foreground tracking-[0.4em] uppercase">FIRE_STREAK</p>
                    <p className="text-6xl font-heading font-black text-white italic mt-2 tracking-tighter">24D</p>
                 </div>
              </div>
              <div className="space-y-5 relative z-10 pt-16">
                 <div className="flex justify-between text-[10px] font-ui font-black tracking-[0.3em] text-muted-foreground uppercase">
                    <span>ENERGY_FLUX</span>
                    <span className="text-secondary">75%</span>
                 </div>
                 <Progress value={75} className="h-5 bg-white/5 rounded-full p-1.5" indicatorClassName="bg-gradient-to-r from-secondary via-accent to-primary rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
                 <p className="text-[9px] font-black text-muted-foreground/50 tracking-[0.2em] uppercase text-center mt-2">Peak performance detected</p>
              </div>
           </motion.div>
        </div>

        {/* Analytics Decker */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 md:col-span-8 cyber-panel p-12 rounded-[4rem] border-white/10 overflow-hidden">
              <div className="flex justify-between items-center mb-12">
                 <div>
                    <h3 className="text-3xl font-heading font-black tracking-widest italic">NEURAL_FLUX</h3>
                    <p className="text-[11px] font-ui font-black text-muted-foreground tracking-[0.4em] uppercase mt-2">Activity simulation logs</p>
                 </div>
                 <div className="flex gap-3">
                    {['WK', 'MO', 'YR'].map((p) => (
                       <button key={p} className={`px-7 py-3 rounded-2xl text-[10px] font-ui font-black tracking-[0.3em] transition-all hover:scale-105 active:scale-95 ${p === 'WK' ? 'bg-primary text-black shadow-primary/20 shadow-xl' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}>{p}</button>
                    ))}
                 </div>
              </div>
              <div className="h-[350px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyActivity}>
                       <defs>
                          <linearGradient id="fluxGlow" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                             <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 10, fontWeight: 900}} />
                       <Tooltip cursor={{stroke: 'hsl(var(--primary) / 0.2)', strokeWidth: 2}} contentStyle={{ backgroundColor: '#05070a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '32px', padding: '20px' }} />
                       <Area type="monotone" dataKey="intensity" stroke="hsl(var(--primary))" strokeWidth={4} fill="url(#fluxGlow)" />
                       <Area type="monotone" dataKey="cognitive" stroke="hsl(var(--secondary))" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>

           <div className="col-span-12 md:col-span-4 space-y-10">
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="cyber-panel p-12 rounded-[4rem] border-white/10 group">
                 <h3 className="text-2xl font-heading font-black tracking-widest italic mb-10 flex items-center gap-4">
                    <BrainCircuit className="text-primary group-hover:rotate-12 transition-transform" /> LOGS_03
                 </h3>
                 <div className="space-y-5">
                    {lessons.map((lesson) => (
                       <div key={lesson.id} className={`flex items-center gap-5 p-5 rounded-3xl transition-all cursor-pointer group/item ${lesson.current ? 'bg-primary/10 border border-primary/20' : 'bg-white/[0.02] hover:bg-white/5'}`}>
                          <div className={`h-14 w-14 rounded-[1.25rem] flex items-center justify-center transition-all ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white text-black glow-border-primary' : 'bg-white/5 text-muted-foreground'}`}>
                             {lesson.completed ? <CheckCircle2 size={24} strokeWidth={3} /> : <PlayCircle size={24} strokeWidth={3} />}
                          </div>
                          <div className="flex-1 min-w-0">
                             <p className={`text-sm font-black truncate tracking-tight uppercase ${lesson.current ? 'text-primary' : 'text-white/80 group-hover/item:text-white'}`}>{lesson.title}</p>
                             <div className="flex justify-between items-center mt-2">
                                <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase">{lesson.duration}</p>
                                <span className="text-[9px] font-black text-primary/40 group-hover/item:text-primary/70">{lesson.xp} XP</span>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
                 <Button className="w-full mt-10 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 text-white font-ui font-black text-[10px] tracking-[0.3em] uppercase hover:bg-white/10">EXPAND_MATRIX</Button>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="cyber-panel p-12 rounded-[4rem] border-white/10 bg-gradient-to-br from-primary/30 to-transparent relative group overflow-hidden">
                 <div className="relative z-10">
                    <div className="h-16 w-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform">
                       <Rocket className="animate-bounce" size={32} />
                    </div>
                    <h3 className="text-3xl font-heading font-black tracking-widest italic mb-3">HYPER_LINK</h3>
                    <p className="text-[11px] font-bold text-muted-foreground tracking-[0.1em] uppercase mb-10 leading-relaxed">Execute neural data extraction protocols for immediate mastery.</p>
                    <Button className="w-full h-16 rounded-[1.5rem] bg-primary text-black font-ui font-black text-[11px] tracking-[0.3em] shadow-primary/40 shadow-2xl glow-border-primary">INITIATE_SYNC</Button>
                 </div>
                 <div className="absolute right-[-30%] bottom-[-30%] h-80 w-80 bg-primary blur-[120px] opacity-10 group-hover:opacity-40 transition-all duration-1000" />
                 {/* Visual HUD decor inside the small card */}
                 <div className="absolute top-4 right-4 text-[8px] font-ui font-black text-primary/30 tracking-widest uppercase">CORE_X_LINK_STABLE</div>
              </motion.div>
           </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, badge, className }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-6 px-6 py-5 rounded-3xl transition-all duration-500 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary shadow-[inset_0_0_40px_rgba(132,204,22,0.08)]' : 'text-muted-foreground hover:text-white hover:bg-white/[0.03]'} ${className}`}
    >
      {active && (
        <motion.div 
          layoutId="active-nav-glow" 
          className="absolute left-0 top-0 bottom-0 w-2.5 bg-primary shadow-primary/60 shadow-[0_0_30px]" 
        />
      )}
      <Icon size={26} className={`transition-all duration-500 ${active ? 'scale-110 drop-shadow-[0_0_15px_theme(colors.primary)]' : 'group-hover:scale-110 group-hover:text-white'}`} strokeWidth={active ? 3 : 2} />
      <span className="font-ui font-black text-[11px] uppercase tracking-[0.3em] hidden lg:block">{label}</span>
      {badge && (
        <motion.span 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="ml-auto hidden lg:flex h-7 w-7 items-center justify-center rounded-xl bg-primary text-black text-[11px] font-black shadow-primary/40 shadow-lg"
        >
          {badge}
        </motion.span>
      )}
    </button>
  );
}
