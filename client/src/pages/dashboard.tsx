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
  Terminal,
  Trophy,
  Target,
  Flame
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
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen w-full flex bg-black text-foreground font-sans overflow-hidden">
       {/* UI Grid Overlay */}
       <div className="fixed inset-0 pointer-events-none z-0 opacity-10" style={{ backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Sidebar */}
      <aside className="w-24 lg:w-72 h-screen border-r border-white/5 bg-black flex flex-col fixed left-0 top-0 z-50">
        <div className="p-8 flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-black shadow-[0_0_20px_theme(colors.primary)]">
            <Zap size={24} fill="currentColor" />
          </div>
          <div className="hidden lg:block text-left">
            <h2 className="font-heading font-black text-2xl tracking-tighter leading-none italic">LEARNIFY</h2>
            <p className="text-[9px] font-black text-primary tracking-[0.4em] uppercase mt-1">CORE_PROTOCOL</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-4 mt-8">
          <SidebarItem icon={Terminal} label="Control Center" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <SidebarItem icon={Compass} label="Exploration" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} />
          <SidebarItem icon={Sword} label="Combat Arena" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
          <SidebarItem icon={Dna} label="Skill DNA" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
          <SidebarItem icon={Trophy} label="Rankings" active={activeTab === "events"} onClick={() => setActiveTab("events")} />
        </nav>

        <div className="p-6 mt-auto">
          <SidebarItem icon={Settings} label="Config" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Shutdown" onClick={() => setLocation("/")} className="text-red-500/80" />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-24 lg:ml-72 p-8 h-screen overflow-y-auto relative z-10">
        <header className="flex items-center justify-between mb-12">
           <div className="relative group w-full max-w-md">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input className="pl-12 bg-white/5 border-none h-12 rounded-xl focus:bg-white/10 w-full" placeholder="SEARCH_DATABASE..." />
           </div>

           <div className="flex items-center gap-6 ml-4">
              <Button className="hidden md:flex bg-primary text-black font-black uppercase tracking-tighter h-12 px-6 rounded-xl neon-glow">
                 <Plus className="mr-2 h-5 w-5 stroke-[4]" /> New Protocol
              </Button>

              <div className="flex items-center gap-4 bg-white/5 p-1 rounded-2xl border border-white/5">
                 <Avatar className="h-10 w-10 border-2 border-primary/20">
                    <AvatarImage src={characterImage} />
                    <AvatarFallback>JD</AvatarFallback>
                 </Avatar>
                 <div className="pr-4 hidden lg:block text-left">
                    <p className="text-xs font-black tracking-tight">X_OPERATIVE</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Lv. 42</p>
                 </div>
              </div>
           </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Main Hero Card */}
           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="col-span-12 lg:col-span-8 p-10 rounded-[3rem] bg-gradient-to-br from-primary/20 to-secondary/10 border border-white/5 relative overflow-hidden flex flex-col justify-center">
              <div className="relative z-10">
                 <div className="flex items-center gap-2 mb-4">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <span className="text-[10px] font-black tracking-[0.3em] uppercase">ACTIVE_SIMULATION</span>
                 </div>
                 <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tighter leading-none mb-6">NEURAL <br /><span className="text-primary text-neon">ARCHITECT</span></h1>
                 <div className="flex flex-wrap gap-4">
                    <Button className="h-12 px-8 bg-white text-black font-black uppercase tracking-tighter rounded-xl hover:scale-105 transition-all">RESUME_LINK</Button>
                    <Button variant="outline" className="h-12 px-8 border-white/10 bg-transparent font-black uppercase tracking-tighter rounded-xl text-white">SIM_DATA</Button>
                 </div>
              </div>
              <div className="absolute right-[-10%] top-[-10%] h-[120%] w-[50%] bg-primary/20 blur-[100px] pointer-events-none" />
           </motion.div>

           {/* Stats Block */}
           <div className="col-span-12 lg:col-span-4 grid grid-cols-1 gap-8">
              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 group hover:border-primary/20 transition-all">
                 <div className="flex justify-between items-center mb-4">
                    <Target className="text-secondary" />
                    <span className="text-[10px] font-black tracking-widest uppercase">Sync Rate</span>
                 </div>
                 <div className="text-4xl font-heading font-black mb-4">87.4%</div>
                 <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '87.4%' }} className="h-full bg-secondary shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                 </div>
              </div>

              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 group hover:border-primary/20 transition-all">
                 <div className="flex justify-between items-center mb-4">
                    <Flame className="text-primary" />
                    <span className="text-[10px] font-black tracking-widest uppercase">Hot Streak</span>
                 </div>
                 <div className="text-4xl font-heading font-black mb-4">24 DAYS</div>
                 <div className="flex gap-1">
                    {[1,1,1,1,0,0,0].map((v, i) => (
                      <div key={i} className={`h-1.5 flex-1 rounded-full ${v ? 'bg-primary' : 'bg-white/5'}`} />
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, className }: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-5 px-6 py-4 rounded-2xl transition-all duration-300 relative group ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-white/5 hover:text-white'} ${className}`}>
      {active && <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-primary rounded-r-full shadow-[0_0_15px_theme(colors.primary)]" />}
      <Icon size={22} strokeWidth={active ? 3 : 2} className={active ? 'drop-shadow-[0_0_8px_theme(colors.primary)]' : ''} />
      <span className="font-black text-xs uppercase tracking-[0.1em] hidden lg:block text-left">{label}</span>
    </button>
  );
}
