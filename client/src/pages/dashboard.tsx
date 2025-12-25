import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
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
  Dna,
  Flame,
  Activity,
  Award,
  Cpu,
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
  XAxis,
  Tooltip,
  AreaChart,
  Area
} from "recharts";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import characterImage from "@assets/generated_images/futuristic_3d_avatar_of_a_learner_with_cybernetic_gear.png";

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
        <div className="p-6 lg:p-8 flex items-center gap-3 lg:gap-5 flex-shrink-0">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 90 }}
            className="h-10 w-10 lg:h-12 lg:w-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-primary/40 shadow-xl glow-border-primary"
          >
            <Zap size={24} className="fill-current lg:w-7 lg:h-7" />
          </motion.div>
          <div className="hidden lg:block">
            <h2 className="font-heading font-black text-xl lg:text-2xl tracking-tighter leading-none uppercase italic">LEARNIFY</h2>
            <p className="text-[9px] lg:text-[10px] font-ui font-bold text-primary tracking-[0.3em] lg:tracking-[0.4em] uppercase mt-1">Simulation Active</p>
          </div>
        </div>

        {/* Scrollable Nav Terminal */}
        <div className="flex-1 overflow-y-auto px-4 lg:px-6 py-4 lg:py-6 space-y-8 lg:space-y-10 custom-scrollbar">
           <div>
              <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground/50 tracking-[0.3em] lg:tracking-[0.4em] uppercase mb-4 lg:mb-5 px-3">System Hub</p>
              <nav className="space-y-2 lg:space-y-3">
                <SidebarItem icon={LayoutDashboard} label="Control" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
                <SidebarItem icon={Compass} label="Missions" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} badge="05" />
                <SidebarItem icon={Sword} label="Arena" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
                <SidebarItem icon={Dna} label="Genesis" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
              </nav>
           </div>

           <div>
              <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground/50 tracking-[0.3em] lg:tracking-[0.4em] uppercase mb-4 lg:mb-5 px-3">Allied Network</p>
              <nav className="space-y-2 lg:space-y-3">
                <SidebarItem icon={Award} label="Cadets" onClick={() => {}} />
                <SidebarItem icon={Calendar} label="Ops Log" onClick={() => {}} />
              </nav>
           </div>

           <div className="px-3">
              <div className="cyber-panel p-4 lg:p-6 rounded-2xl lg:rounded-[2rem] border-primary/20 relative group overflow-hidden">
                 <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-[2rem]" />
                 <div className="flex items-center justify-between mb-3 lg:mb-4 relative z-10">
                    <span className="text-[9px] lg:text-[10px] font-ui font-black tracking-widest text-primary uppercase">TITAN_RANK</span>
                    <Trophy size={14} className="text-primary glow-text-primary lg:w-4 lg:h-4" />
                 </div>
                 <Progress value={92} className="h-1.5 lg:h-2 bg-white/5 rounded-full" indicatorClassName="bg-primary glow-border-primary" />
                 <div className="flex justify-between items-center mt-3 lg:mt-4 relative z-10">
                    <p className="text-[8px] lg:text-[9px] font-black text-muted-foreground uppercase tracking-widest">350 XP to LVL 43</p>
                    <Star size={10} className="text-primary/50 lg:w-3 lg:h-3" />
                 </div>
              </div>
           </div>
        </div>

        <div className="p-6 lg:p-8 mt-auto flex-shrink-0 border-t border-white/5 bg-black/40">
          <SidebarItem icon={Settings} label="Config" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Shutdown" onClick={handleLogout} className="text-red-500/80 hover:text-red-400 hover:bg-red-500/10" />
        </div>
      </aside>

      {/* Main Simulation Deck */}
      <main className="flex-1 ml-24 lg:ml-80 p-6 md:p-8 lg:p-14 h-screen overflow-y-auto relative z-10 custom-scrollbar">
        {/* Hyper-Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 lg:mb-14 gap-6 lg:gap-10">
          <div className="relative w-full max-w-2xl group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="SEARCH THE MATRIX..." 
              className="pl-16 h-14 lg:h-16 bg-white/[0.03] border-none rounded-2xl lg:rounded-3xl font-ui font-black text-[10px] lg:text-[11px] tracking-[0.2em] focus:bg-white/[0.07] transition-all shadow-inner uppercase"
            />
            <div className="hidden sm:block absolute right-6 top-1/2 -translate-y-1/2 px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-[9px] font-black text-muted-foreground tracking-widest uppercase">CTRL_K</div>
          </div>

          <div className="flex items-center gap-4 lg:gap-8 ml-auto w-full md:w-auto justify-between md:justify-end">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1 md:flex-none">
              <Button className="w-full md:w-auto h-14 lg:h-16 px-6 lg:px-10 bg-primary text-black hover:bg-primary/90 rounded-2xl lg:rounded-[1.5rem] font-ui font-black text-[10px] lg:text-[11px] tracking-[0.15em] lg:tracking-[0.2em] shadow-primary/30 shadow-2xl glow-border-primary uppercase whitespace-nowrap">
                <Plus className="mr-2 lg:mr-3 h-5 w-5 lg:h-6 lg:w-6 stroke-[4]" /> UPLOAD DATA
              </Button>
            </motion.div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-14 lg:h-16 pl-2 lg:pl-3 pr-4 lg:pr-8 flex items-center gap-3 lg:gap-5 rounded-2xl lg:rounded-[1.5rem] hover:bg-white/5 transition-all group border border-transparent hover:border-white/10 shadow-2xl">
                  <div className="relative">
                    <Avatar className="h-10 w-10 lg:h-12 lg:w-12 border-2 border-primary/40 group-hover:border-primary transition-all shadow-xl">
                      <AvatarImage src={characterImage} />
                      <AvatarFallback>XC</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 lg:-bottom-1.5 lg:-right-1.5 h-4 w-4 lg:h-5 lg:w-5 rounded-full bg-green-500 border-[2px] lg:border-[3px] border-background shadow-lg shadow-green-500/30" />
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-xs lg:text-sm font-ui font-black tracking-widest text-white glow-text-primary uppercase italic leading-none">X-CALIBER</p>
                    <p className="text-[9px] lg:text-[10px] font-black text-primary uppercase tracking-[0.1em] lg:tracking-[0.2em] mt-1 lg:mt-1.5 opacity-80 leading-none">LEGENDARY_MAGE</p>
                  </div>
                  <ChevronDown className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground group-hover:text-white transition-colors ml-1 lg:ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 lg:w-80 bg-[#080a10] border-white/10 text-white p-3 lg:p-4 rounded-[2rem] lg:rounded-[2.5rem] backdrop-blur-3xl shadow-3xl">
                <DropdownMenuLabel className="font-heading font-black px-4 py-3 lg:py-4 text-[10px] lg:text-xs tracking-[0.2em] lg:tracking-[0.3em] opacity-50 uppercase italic">PLAYER_IDENTITY</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-xl lg:rounded-2xl px-5 lg:px-6 py-4 lg:py-5 focus:bg-white/10 cursor-pointer font-bold transition-all flex items-center gap-4 group uppercase text-[10px] lg:text-xs tracking-widest">
                   <ShieldCheck className="text-primary group-hover:scale-110 transition-transform lg:w-5 lg:h-5" /> AUGMENTATIONS
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl lg:rounded-2xl px-5 lg:px-6 py-4 lg:py-5 focus:bg-white/10 cursor-pointer font-bold transition-all flex items-center gap-4 group uppercase text-[10px] lg:text-xs tracking-widest">
                   <Boxes className="text-secondary group-hover:scale-110 transition-transform lg:w-5 lg:h-5" /> VAULT ACCESS
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem onClick={handleLogout} className="rounded-xl lg:rounded-2xl px-5 lg:px-6 py-4 lg:py-5 text-red-400 focus:bg-red-500/10 cursor-pointer font-bold transition-all flex items-center gap-4 group uppercase text-[10px] lg:text-xs tracking-widest">
                   <LogOut className="group-hover:translate-x-1 transition-transform lg:w-5 lg:h-5" /> TERMINAL EXIT
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Dynamic Matrix Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-12 lg:mb-14">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 lg:col-span-8 cyber-panel p-8 md:p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[4rem] border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15 opacity-50" />
              <div className="relative z-10 flex flex-col xl:flex-row justify-between items-center gap-8 lg:gap-12">
                 <div className="space-y-6 lg:space-y-8 flex-1 min-w-0 w-full">
                    <div className="flex items-center gap-3 lg:gap-4">
                       <span className="px-3 lg:px-4 py-1 lg:py-1.5 rounded-full bg-primary/20 text-primary text-[8px] lg:text-[10px] font-ui font-black tracking-[0.2em] lg:tracking-[0.3em] whitespace-nowrap glow-border-primary uppercase italic">OP: ACTIVE</span>
                       <Activity size={14} className="text-primary animate-pulse flex-shrink-0 lg:w-4 lg:h-4" />
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-heading font-black tracking-tighter italic leading-[0.9] lg:leading-[0.85] break-words uppercase">
                       NEURAL <br />
                       <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary animate-gradient-x glow-text-primary">ARCHITECT</span>
                    </h1>
                    <div className="flex flex-wrap gap-4 lg:gap-5">
                       <Button className="flex-1 sm:flex-none h-14 lg:h-16 px-8 lg:px-12 rounded-xl lg:rounded-[1.5rem] bg-white text-black font-ui font-black text-[10px] lg:text-[11px] tracking-[0.15em] lg:tracking-[0.2em] hover:scale-105 transition-all shadow-2xl uppercase whitespace-nowrap">RESUME_SIM</Button>
                       <Button variant="ghost" className="flex-1 sm:flex-none h-14 lg:h-16 px-6 lg:px-10 rounded-xl lg:rounded-[1.5rem] border border-white/10 text-white font-ui font-black text-[10px] lg:text-[11px] tracking-[0.15em] lg:tracking-[0.2em] hover:bg-white/5 uppercase whitespace-nowrap">DATA_LOGS</Button>
                    </div>
                 </div>
                 <div className="flex items-center gap-8 lg:gap-12 flex-shrink-0 pt-6 lg:pt-8 xl:pt-0 border-t xl:border-t-0 border-white/5 w-full xl:w-auto justify-center">
                    <div className="text-center">
                       <p className="text-5xl lg:text-8xl font-heading font-black text-white italic drop-shadow-2xl uppercase">#04</p>
                       <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground tracking-[0.3em] lg:tracking-[0.4em] mt-2 lg:mt-3 uppercase leading-none">GLOBAL_RANK</p>
                    </div>
                    <div className="w-px h-16 lg:h-24 bg-white/10 hidden sm:block" />
                    <div className="text-center">
                       <p className="text-5xl lg:text-8xl font-heading font-black text-primary italic drop-shadow-2xl uppercase">87%</p>
                       <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground tracking-[0.3em] lg:tracking-[0.4em] mt-2 lg:mt-3 uppercase leading-none">SYNC_RATE</p>
                    </div>
                 </div>
              </div>
              {/* Visual Flare */}
              <motion.div 
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute -right-40 -top-40 h-[400px] lg:h-[500px] w-[400px] lg:w-[500px] border-[40px] lg:border-[60px] border-primary/[0.02] rounded-full pointer-events-none"
              />
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="col-span-12 lg:col-span-4 cyber-panel p-8 md:p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[4rem] border-white/10 flex flex-col justify-between group overflow-hidden bg-gradient-to-br from-secondary/5 to-transparent min-h-[300px]">
              <div className="flex justify-between items-start relative z-10">
                 <div className="h-16 w-16 lg:h-20 lg:w-20 rounded-2xl lg:rounded-[2rem] bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_30px_rgba(168,85,247,0.3)] lg:shadow-[0_0_40px_rgba(168,85,247,0.3)] glow-border-secondary">
                    <Flame size={32} className="fill-current lg:w-10 lg:h-10" />
                 </div>
                 <div className="text-right">
                    <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground tracking-[0.3em] lg:tracking-[0.4em] uppercase leading-none">FIRE_STREAK</p>
                    <p className="text-5xl lg:text-6xl font-heading font-black text-white italic mt-1 lg:mt-2 tracking-tighter uppercase leading-none">24D</p>
                 </div>
              </div>
              <div className="space-y-4 lg:space-y-5 relative z-10 pt-12 lg:pt-16">
                 <div className="flex justify-between text-[9px] lg:text-[10px] font-ui font-black tracking-[0.2em] lg:tracking-[0.3em] text-muted-foreground uppercase">
                    <span>ENERGY_FLUX</span>
                    <span className="text-secondary">75%</span>
                 </div>
                 <Progress value={75} className="h-4 lg:h-5 bg-white/5 rounded-full p-1 lg:p-1.5" indicatorClassName="bg-gradient-to-r from-secondary via-accent to-primary rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)]" />
                 <p className="text-[8px] lg:text-[9px] font-black text-muted-foreground/50 tracking-[0.15em] lg:tracking-[0.2em] uppercase text-center mt-1 lg:mt-2">Peak performance detected</p>
              </div>
           </motion.div>
        </div>

        {/* Analytics Decker */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 lg:gap-10">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 xl:col-span-8 cyber-panel p-8 md:p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[4rem] border-white/10 overflow-hidden">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 lg:mb-12 gap-6 sm:gap-0">
                 <div>
                    <h3 className="text-2xl lg:text-3xl font-heading font-black tracking-widest italic uppercase">NEURAL_FLUX</h3>
                    <p className="text-[10px] lg:text-[11px] font-ui font-black text-muted-foreground tracking-[0.3em] lg:tracking-[0.4em] uppercase mt-1 lg:mt-2">Activity simulation logs</p>
                 </div>
                 <div className="flex gap-2 lg:gap-3 w-full sm:w-auto">
                    {['WK', 'MO', 'YR'].map((p) => (
                       <button key={p} className={`flex-1 sm:flex-none px-5 lg:px-7 py-2.5 lg:py-3 rounded-xl lg:rounded-2xl text-[9px] lg:text-[10px] font-ui font-black tracking-[0.2em] lg:tracking-[0.3em] transition-all hover:scale-105 active:scale-95 uppercase ${p === 'WK' ? 'bg-primary text-black shadow-primary/20 shadow-xl' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}>{p}</button>
                    ))}
                 </div>
              </div>
              <div className="h-[300px] lg:h-[350px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={weeklyActivity}>
                       <defs>
                          <linearGradient id="fluxGlow" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                             <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#666', fontSize: 10, fontWeight: 900}} />
                       <YAxis hide />
                       <Tooltip cursor={{stroke: 'hsl(var(--primary) / 0.2)', strokeWidth: 2}} contentStyle={{ backgroundColor: '#05070a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '16px' }} />
                       <Area type="monotone" dataKey="intensity" stroke="hsl(var(--primary))" strokeWidth={4} fill="url(#fluxGlow)" />
                       <Area type="monotone" dataKey="cognitive" stroke="hsl(var(--secondary))" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
                    </AreaChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>

           <div className="col-span-12 xl:col-span-4 space-y-8 lg:space-y-10">
              <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="cyber-panel p-8 md:p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[4rem] border-white/10 group">
                 <h3 className="text-xl lg:text-2xl font-heading font-black tracking-widest italic mb-8 lg:mb-10 flex items-center gap-3 lg:gap-4 uppercase">
                    <BrainCircuit className="text-primary group-hover:rotate-12 transition-transform lg:w-6 lg:h-6" /> LOGS_03
                 </h3>
                 <div className="space-y-4 lg:space-y-5">
                    {lessons.map((lesson) => (
                       <div key={lesson.id} className={`flex items-center gap-4 lg:gap-5 p-4 lg:p-5 rounded-2xl lg:rounded-3xl transition-all cursor-pointer group/item ${lesson.current ? 'bg-primary/10 border border-primary/20' : 'bg-white/[0.02] hover:bg-white/5'}`}>
                          <div className={`h-12 w-12 lg:h-14 lg:w-14 rounded-[1rem] lg:rounded-[1.25rem] flex items-center justify-center transition-all ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white text-black glow-border-primary' : 'bg-white/5 text-muted-foreground'}`}>
                             {lesson.completed ? <CheckCircle2 size={20} strokeWidth={3} lg:size={24} /> : <PlayCircle size={20} strokeWidth={3} lg:size={24} />}
                          </div>
                          <div className="flex-1 min-w-0">
                             <p className={`text-xs lg:text-sm font-black truncate tracking-tight uppercase ${lesson.current ? 'text-primary' : 'text-white/80 group-hover/item:text-white'}`}>{lesson.title}</p>
                             <div className="flex justify-between items-center mt-1.5 lg:mt-2">
                                <p className="text-[9px] lg:text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase">{lesson.duration}</p>
                                <span className="text-[8px] lg:text-[9px] font-black text-primary/40 group-hover/item:text-primary/70">{lesson.xp} XP</span>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
                 <Button className="w-full mt-8 lg:mt-10 h-14 lg:h-16 rounded-xl lg:rounded-[1.5rem] bg-white/5 border border-white/10 text-white font-ui font-black text-[9px] lg:text-[10px] tracking-[0.2em] lg:tracking-[0.3em] uppercase hover:bg-white/10">EXPAND_MATRIX</Button>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="cyber-panel p-8 md:p-10 lg:p-12 rounded-[2.5rem] lg:rounded-[4rem] border-white/10 bg-gradient-to-br from-primary/30 to-transparent relative group overflow-hidden">
                 <div className="relative z-10">
                    <div className="h-14 w-14 lg:h-16 lg:w-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 lg:mb-8 group-hover:scale-110 transition-transform">
                       <Rocket className="animate-bounce lg:w-8 lg:h-8" size={28} />
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-heading font-black tracking-widest italic mb-2 lg:mb-3 uppercase italic">HYPER_LINK</h3>
                    <p className="text-[10px] lg:text-[11px] font-bold text-muted-foreground tracking-wider lg:tracking-[0.1em] uppercase mb-8 lg:mb-10 leading-relaxed italic">Execute neural data extraction protocols for immediate mastery.</p>
                    <Button className="w-full h-14 lg:h-16 rounded-xl lg:rounded-[1.5rem] bg-primary text-black font-ui font-black text-[10px] lg:text-[11px] tracking-[0.2em] lg:tracking-[0.3em] shadow-primary/40 shadow-2xl glow-border-primary uppercase whitespace-nowrap">INITIATE_SYNC</Button>
                 </div>
                 <div className="absolute right-[-30%] bottom-[-30%] h-64 lg:h-80 w-64 lg:w-80 bg-primary blur-[100px] lg:blur-[120px] opacity-10 group-hover:opacity-40 transition-all duration-1000" />
                 <div className="absolute top-4 right-4 text-[7px] lg:text-[8px] font-ui font-black text-primary/30 tracking-widest uppercase">CORE_X_LINK_STABLE</div>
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
      className={`w-full flex items-center gap-4 lg:gap-6 px-4 lg:px-6 py-4 lg:py-5 rounded-2xl lg:rounded-3xl transition-all duration-500 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary shadow-[inset_0_0_40px_rgba(132,204,22,0.08)]' : 'text-muted-foreground hover:text-white hover:bg-white/[0.03]'} ${className}`}
    >
      {active && (
        <motion.div 
          layoutId="active-nav-glow" 
          className="absolute left-0 top-0 bottom-0 w-1.5 lg:w-2.5 bg-primary shadow-primary/60 shadow-[0_0_30px]" 
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <Icon size={22} className={`transition-all duration-500 lg:w-6 lg:h-6 ${active ? 'scale-110 drop-shadow-[0_0_15px_theme(colors.primary)]' : 'group-hover:scale-110 group-hover:text-white'}`} strokeWidth={active ? 3 : 2} />
      <span className="font-ui font-black text-[9px] lg:text-[11px] uppercase tracking-[0.2em] lg:tracking-[0.3em] hidden lg:block">{label}</span>
      {badge && (
        <motion.span 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="ml-auto hidden lg:flex h-6 w-6 lg:h-7 lg:w-7 items-center justify-center rounded-lg lg:rounded-xl bg-primary text-black text-[9px] lg:text-[11px] font-black shadow-primary/40 shadow-lg"
        >
          {badge}
        </motion.span>
      )}
    </button>
  );
}
