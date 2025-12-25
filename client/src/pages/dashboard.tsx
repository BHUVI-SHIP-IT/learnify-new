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
  Rocket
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
  Area
} from "recharts";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";
import characterImage from "@assets/generated_images/futuristic_3d_avatar_of_a_learner_with_cybernetic_gear.png";

// Mock Data
const weeklyActivity = [
  { day: 'M', hours: 2.5, intensity: 30 },
  { day: 'T', hours: 4.0, intensity: 60 },
  { day: 'W', hours: 3.5, intensity: 45 },
  { day: 'T', hours: 6.0, intensity: 100 },
  { day: 'F', hours: 1.5, intensity: 20 },
  { day: 'S', hours: 5.0, intensity: 80 },
  { day: 'S', hours: 2.0, intensity: 25 },
];

const lessons = [
  { id: 1, title: "Neural Networks Fundamentals", duration: "14:20", completed: true, current: false },
  { id: 2, title: "Advanced Quantum Computing", duration: "28:45", completed: true, current: false },
  { id: 3, title: "AI-Driven UX Optimization", duration: "41:10", completed: false, current: true },
  { id: 4, title: "Bio-Digital Interfaces", duration: "32:05", completed: false, current: false },
  { id: 5, title: "Cyber-Security Protocols", duration: "55:10", completed: false, current: false },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans overflow-hidden">
       {/* Ambient Global Lighting */}
       <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[150px] opacity-30" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[150px] opacity-30" />
          <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover' }} />
       </div>

      {/* Scrollable Cyber Sidebar */}
      <aside className="w-24 lg:w-80 h-screen border-r border-white/5 bg-black/60 backdrop-blur-3xl flex flex-col fixed left-0 top-0 z-50 transition-all duration-500 border-r-primary/10">
        <div className="p-8 flex items-center gap-4 flex-shrink-0">
          <motion.div whileHover={{ scale: 1.1 }} className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-primary/40 shadow-xl">
            <Zap size={28} className="fill-current" />
          </motion.div>
          <div className="hidden lg:block">
            <h2 className="font-heading font-black text-2xl tracking-tight leading-none">LEARNIFY</h2>
            <p className="text-[10px] font-ui font-bold text-primary tracking-[0.3em] uppercase mt-1">CORE: 4.0.0</p>
          </div>
        </div>

        {/* Scrollable Nav Area */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-8 custom-scrollbar">
           <div>
              <p className="text-[9px] font-ui font-black text-muted-foreground tracking-[0.3em] uppercase mb-4 px-4">Navigation</p>
              <nav className="space-y-2">
                <SidebarItem icon={LayoutDashboard} label="Control" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
                <SidebarItem icon={Compass} label="Discovery" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} badge="05" />
                <SidebarItem icon={Sword} label="Arena" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
                <SidebarItem icon={Dna} label="Genesis" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
              </nav>
           </div>

           <div>
              <p className="text-[9px] font-ui font-black text-muted-foreground tracking-[0.3em] uppercase mb-4 px-4">Social Hub</p>
              <nav className="space-y-2">
                <SidebarItem icon={Users} label="Allies" onClick={() => {}} />
                <SidebarItem icon={Calendar} label="Quests" onClick={() => {}} />
              </nav>
           </div>

           <div className="px-4">
              <div className="cyber-glass p-5 rounded-3xl border-primary/20 relative group">
                 <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                 <div className="flex items-center justify-between mb-3 relative z-10">
                    <span className="text-[10px] font-ui font-black tracking-widest text-primary">RANK: TITAN</span>
                    <Trophy size={14} className="text-primary" />
                 </div>
                 <Progress value={92} className="h-1.5 bg-white/5" indicatorClassName="bg-primary" />
                 <p className="text-[9px] font-black text-muted-foreground mt-3 uppercase tracking-widest">350 XP to NEXT RANK</p>
              </div>
           </div>
        </div>

        <div className="p-6 mt-auto flex-shrink-0 border-t border-white/5">
          <SidebarItem icon={Settings} label="Config" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Shutdown" onClick={handleLogout} className="text-red-500/80 hover:text-red-400" />
        </div>
      </aside>

      {/* Main Simulation Area */}
      <main className="flex-1 ml-24 lg:ml-80 p-8 lg:p-12 h-screen overflow-y-auto relative z-10 custom-scrollbar">
        {/* Cinematic Header */}
        <header className="flex items-center justify-between mb-12 gap-8">
          <div className="relative w-full max-w-2xl hidden md:block group">
             <div className="absolute inset-0 bg-primary/5 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <Search className="absolute left-5 top-4 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="ACCESS KNOWLEDGE MATRIX..." 
              className="pl-14 h-14 bg-white/[0.03] border-none rounded-2xl font-ui font-black text-[10px] tracking-widest focus:bg-white/[0.06] transition-all"
            />
          </div>

          <div className="flex items-center gap-6 ml-auto">
            <Button className="hidden lg:flex h-14 px-10 bg-primary text-black hover:scale-105 transition-all rounded-2xl font-ui font-black text-[10px] tracking-[0.2em] shadow-primary/30 shadow-lg">
              <Plus className="mr-3 h-5 w-5 stroke-[4]" /> UPLOAD DATA
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-14 pl-2 pr-6 flex items-center gap-4 rounded-2xl hover:bg-white/5 transition-all group border border-transparent hover:border-white/10">
                  <div className="relative">
                    <Avatar className="h-11 w-11 border-2 border-primary/50 group-hover:border-primary transition-all">
                      <AvatarImage src={characterImage} />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-background shadow-lg" />
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-ui font-black tracking-widest text-white">X-CALIBER</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1">LEVEL: 42</p>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 bg-[#080a10] border-white/10 text-white p-3 rounded-[2rem] backdrop-blur-3xl">
                <DropdownMenuLabel className="font-heading font-black px-4 py-4 text-xs tracking-[0.2em]">IDENTITY MENU</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-2xl px-5 py-4 focus:bg-white/10 cursor-pointer font-bold transition-all">HARDWARE SYNC</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="rounded-2xl px-5 py-4 text-red-400 focus:bg-red-500/10 cursor-pointer font-bold transition-all">SHUTDOWN</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 md:col-span-8 cyber-glass p-10 rounded-[3rem] border-white/10 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-10">
                 <div className="space-y-6 flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                       <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-[9px] font-ui font-black tracking-widest whitespace-nowrap">MISSION: ACTIVE</span>
                       <Activity size={14} className="text-primary animate-pulse flex-shrink-0" />
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black tracking-tighter italic leading-[1.1] break-words">NEURAL <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">ARCHITECT</span></h1>
                    <div className="flex flex-wrap gap-4">
                       <Button className="h-12 md:h-14 px-6 md:px-10 rounded-2xl bg-white text-black font-ui font-black text-[10px] tracking-widest hover:scale-105 transition-all">CONTINUE LINK</Button>
                       <Button variant="ghost" className="h-12 md:h-14 px-6 md:px-8 rounded-2xl border border-white/10 text-white font-ui font-black text-[10px] tracking-widest">SIM DETAILS</Button>
                    </div>
                 </div>
                 <div className="flex items-center gap-8 flex-shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/5 w-full md:w-auto justify-center md:justify-end">
                    <div className="text-center">
                       <p className="text-4xl md:text-6xl font-heading font-black text-white italic">#04</p>
                       <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest mt-2 uppercase">RANK</p>
                    </div>
                    <div className="text-center">
                       <p className="text-4xl md:text-6xl font-heading font-black text-primary italic">87%</p>
                       <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest mt-2 uppercase">SYNC</p>
                    </div>
                 </div>
              </div>
           </motion.div>

           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="col-span-12 md:col-span-4 cyber-glass p-10 rounded-[3rem] border-white/10 flex flex-col justify-between group overflow-hidden">
              <div className="flex justify-between items-start relative z-10">
                 <div className="h-16 w-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                    <Flame size={32} className="fill-current" />
                 </div>
                 <div className="text-right">
                    <p className="text-[9px] font-ui font-black text-muted-foreground tracking-widest uppercase">FIRE STREAK</p>
                    <p className="text-5xl font-heading font-black text-white italic mt-1">24D</p>
                 </div>
              </div>
              <div className="space-y-4 relative z-10 pt-10">
                 <div className="flex justify-between text-[9px] font-ui font-black tracking-widest text-muted-foreground uppercase">
                    <span>ENERGY LOAD</span>
                    <span className="text-secondary">75%</span>
                 </div>
                 <Progress value={75} className="h-4 bg-white/5 rounded-full p-1" indicatorClassName="bg-gradient-to-r from-secondary to-accent rounded-full" />
              </div>
           </motion.div>
        </div>

        {/* Analytics & Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
           <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 md:col-span-8 cyber-glass p-10 rounded-[3rem] border-white/10">
              <div className="flex justify-between items-center mb-10">
                 <div>
                    <h3 className="text-2xl font-heading font-black tracking-widest italic">COGNITIVE FLUX</h3>
                    <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase mt-1">Neural activity logs</p>
                 </div>
                 <div className="flex gap-2">
                    {['WK', 'MO', 'YR'].map((p) => (
                       <button key={p} className={`px-5 py-2 rounded-2xl text-[10px] font-ui font-black tracking-widest transition-all ${p === 'WK' ? 'bg-primary text-black' : 'bg-white/5 text-muted-foreground'}`}>{p}</button>
                    ))}
                 </div>
              </div>
              <div className="h-[300px] w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyActivity}>
                       <Tooltip cursor={{fill: 'rgba(255,255,255,0.02)'}} contentStyle={{ backgroundColor: '#05070a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px' }} />
                       <Bar dataKey="intensity" radius={[10, 10, 10, 10]} barSize={40}>
                          {weeklyActivity.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.intensity === 100 ? 'hsl(var(--primary))' : 'rgba(255,255,255,0.05)'} className="transition-all hover:brightness-150" />
                          ))}
                       </Bar>
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </motion.div>

           <div className="col-span-12 md:col-span-4 space-y-8">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="cyber-glass p-10 rounded-[3rem] border-white/10">
                 <h3 className="text-xl font-heading font-black tracking-widest italic mb-8">LOG: SEQ 03</h3>
                 <div className="space-y-4">
                    {lessons.map((lesson) => (
                       <div key={lesson.id} className={`flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer ${lesson.current ? 'bg-primary/10 border border-primary/20' : 'bg-white/5 hover:bg-white/10'}`}>
                          <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white text-black' : 'bg-white/10 text-muted-foreground'}`}>
                             {lesson.completed ? <CheckCircle2 size={18} /> : <PlayCircle size={18} />}
                          </div>
                          <div className="flex-1 min-w-0">
                             <p className={`text-xs font-black truncate tracking-tight uppercase ${lesson.current ? 'text-primary' : 'text-white/80'}`}>{lesson.title}</p>
                             <p className="text-[9px] font-ui font-bold text-muted-foreground tracking-widest uppercase mt-1">{lesson.duration}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="cyber-glass p-10 rounded-[3rem] border-white/10 bg-gradient-to-br from-primary/20 to-transparent relative group overflow-hidden">
                 <div className="relative z-10">
                    <Rocket className="text-primary mb-6 animate-bounce" size={32} />
                    <h3 className="text-2xl font-heading font-black tracking-widest italic mb-2">HYPER LINK</h3>
                    <p className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase mb-8">Initiate neural data extraction.</p>
                    <Button className="w-full h-14 rounded-2xl bg-primary text-black font-ui font-black text-[10px] tracking-widest shadow-xl">INITIATE SYNC</Button>
                 </div>
                 <div className="absolute right-[-20%] bottom-[-20%] h-64 w-64 bg-primary blur-[100px] opacity-10 group-hover:opacity-30 transition-all duration-1000" />
              </motion.div>
           </div>
        </div>
      </main>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.1); }
      `}</style>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, badge, className }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-6 px-6 py-5 rounded-2xl transition-all duration-500 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-white hover:bg-white/5'} ${className}`}
    >
      {active && <motion.div layoutId="active-pill" className="absolute left-0 top-0 bottom-0 w-2 bg-primary shadow-primary/50 shadow-[0_0_20px]" />}
      <Icon size={22} className={`transition-all duration-500 ${active ? 'scale-110 drop-shadow-[0_0_8px_theme(colors.primary)]' : 'group-hover:scale-110'}`} />
      <span className="font-ui font-black text-[10px] uppercase tracking-[0.2em] hidden lg:block">{label}</span>
      {badge && <span className="ml-auto hidden lg:flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-black text-[10px] font-black">{badge}</span>}
    </button>
  );
}
