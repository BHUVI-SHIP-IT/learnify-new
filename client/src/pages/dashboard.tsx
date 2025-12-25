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
  Dna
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
  Tooltip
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
];

const CircularProgress = ({ value, size = 56, strokeWidth = 5, className }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle className="text-white/5" strokeWidth={strokeWidth} stroke="currentColor" fill="transparent" r={radius} cx={size / 2} cy={size / 2} />
        <circle
          className="text-primary transition-all duration-1000 ease-out drop-shadow-[0_0_8px_theme(colors.primary)]"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <span className="absolute text-[10px] font-black text-white">{value}%</span>
    </div>
  );
};

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-[#05070a] text-foreground font-sans overflow-hidden selection:bg-primary/30">
       {/* Ambient Global Glow */}
       <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full opacity-50" />
          <div 
            className="absolute inset-0 opacity-10 mix-blend-overlay"
            style={{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover' }}
          />
       </div>

      {/* Futuristic Sidebar */}
      <aside className="w-24 lg:w-72 h-screen border-r border-white/5 bg-black/60 backdrop-blur-2xl flex flex-col fixed left-0 top-0 z-50 transition-all duration-500 ease-[0.16, 1, 0.3, 1]">
        <div className="p-8 flex items-center gap-4">
          <motion.div 
            whileHover={{ rotate: 180 }}
            className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary via-[#dfff70] to-secondary flex items-center justify-center text-black shadow-[0_0_20px_rgba(132,204,22,0.4)]"
          >
            <Zap size={24} className="fill-current" />
          </motion.div>
          <div className="hidden lg:block">
            <h2 className="font-heading font-black text-2xl tracking-tighter leading-none">LEARNIFY</h2>
            <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase mt-1">Cyber-Ecosystem</p>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-3 mt-6">
          <SidebarItem icon={LayoutDashboard} label="Control Center" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <SidebarItem icon={Compass} label="Discovery" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} />
          <SidebarItem icon={Sword} label="Battle Arena" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
          <SidebarItem icon={Dna} label="Skill DNA" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
          <SidebarItem icon={Star} label="Hall of Fame" active={activeTab === "events"} onClick={() => setActiveTab("events")} />
        </nav>

        <div className="p-6 mt-auto">
          <div className="glass p-4 rounded-2xl mb-6 hidden lg:block border-primary/20">
             <div className="flex items-center gap-3 mb-3">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-[10px] font-bold tracking-widest uppercase">System Status: Online</span>
             </div>
             <p className="text-xs text-muted-foreground mb-3">Next Rank: **Grandmaster** (92%)</p>
             <Progress value={92} className="h-1 bg-white/5" indicatorClassName="bg-primary shadow-[0_0_10px_theme(colors.primary)]" />
          </div>
          <SidebarItem icon={Settings} label="Config" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Emergency Exit" onClick={handleLogout} className="text-red-400/80 hover:text-red-400 hover:bg-red-500/10" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-24 lg:ml-72 p-6 lg:p-10 h-screen overflow-y-auto relative z-10 custom-scrollbar">
        {/* Cinematic Header */}
        <header className="flex items-center justify-between mb-10 gap-6">
          <div className="relative w-full max-w-xl hidden md:block group">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search the Knowledge Matrix..." 
              className="pl-12 h-12 bg-white/5 border-white/10 rounded-2xl focus:bg-white/10 focus:ring-primary/20 transition-all border-none shadow-inner"
            />
            <div className="absolute right-4 top-3.5 px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-bold text-muted-foreground">⌘ K</div>
          </div>

          <div className="flex items-center gap-5 ml-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="hidden md:flex h-12 px-6 bg-primary text-black hover:bg-primary/90 rounded-2xl font-black uppercase tracking-tighter shadow-[0_5px_15px_rgba(132,204,22,0.3)]">
                <Plus className="mr-2 h-5 w-5 stroke-[3]" /> Mint Lesson
              </Button>
            </motion.div>
            
            <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white relative">
              <Bell className="h-6 w-6" />
              <span className="absolute top-3 right-3 h-2.5 w-2.5 bg-primary rounded-full border-2 border-[#05070a] shadow-[0_0_10px_theme(colors.primary)]"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-12 pl-2 pr-5 flex items-center gap-4 rounded-2xl hover:bg-white/5 transition-all group">
                  <div className="relative">
                    <Avatar className="h-10 w-10 border-2 border-primary/40 group-hover:border-primary transition-colors">
                      <AvatarImage src={characterImage} />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-[#05070a]" />
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-sm font-black leading-none tracking-tight">X-CALIBER</p>
                    <p className="text-[10px] font-bold text-primary uppercase tracking-widest mt-1">Level 42 Mage</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-white transition-colors" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 bg-[#0a0e17] border-white/10 text-white p-2 rounded-2xl backdrop-blur-xl">
                <DropdownMenuLabel className="font-heading font-black px-4 py-3">PLAYER PROFILE</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5" />
                <DropdownMenuItem className="rounded-xl px-4 py-3 focus:bg-white/10 cursor-pointer">Augmentations</DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl px-4 py-3 focus:bg-white/10 cursor-pointer">Vault</DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl px-4 py-3 focus:bg-white/10 cursor-pointer">Allies</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5" />
                <DropdownMenuItem onClick={handleLogout} className="rounded-xl px-4 py-3 text-red-400 focus:bg-red-500/10 focus:text-red-400 cursor-pointer">Terminal Shutdown</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Dynamic Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-10">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-12 lg:col-span-8 glass p-8 rounded-[2.5rem] relative overflow-hidden group border-white/10 shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-50" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-black text-primary uppercase tracking-widest">Ongoing Mission</div>
                  <span className="text-xs font-bold text-muted-foreground">Estimated Finish: 2h 40m</span>
                </div>
                <h1 className="text-5xl font-heading font-black tracking-tighter leading-tight">QUANTUM <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#dfff70]">ALGORITHMS</span></h1>
                <div className="flex gap-4">
                  <Button className="rounded-xl bg-white text-black font-black hover:scale-105 transition-transform uppercase tracking-tighter">Resume Simulation</Button>
                  <Button variant="ghost" className="rounded-xl border border-white/10 text-white font-bold hover:bg-white/5 uppercase tracking-tighter">Details</Button>
                </div>
              </div>
              <div className="flex items-center gap-10">
                 <div className="text-center">
                    <p className="text-4xl font-heading font-black text-white">#04</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Ranking</p>
                 </div>
                 <div className="text-center">
                    <p className="text-4xl font-heading font-black text-primary">87%</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sync Rate</p>
                 </div>
              </div>
            </div>
            {/* Visual Flair */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -right-20 -top-20 h-64 w-64 border-[40px] border-white/5 rounded-full pointer-events-none"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-4 glass p-8 rounded-[2.5rem] flex flex-col justify-between border-white/10 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div className="h-12 w-12 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                <Flame className="fill-current" />
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Current Streak</p>
                <p className="text-3xl font-heading font-black">24 DAYS</p>
              </div>
            </div>
            <div className="space-y-2 relative z-10">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                <span>Daily XP Target</span>
                <span className="text-secondary">750/1000</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-secondary to-[#c084fc] shadow-[0_0_15px_rgba(168,85,247,0.4)]" 
                />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Matrix Activity */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 lg:col-span-8 glass p-8 rounded-[2.5rem] border-white/10"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-2xl font-heading font-black tracking-tight">KNOWLEDGE FLUX</h3>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Cognitive load over 7 days</p>
              </div>
              <div className="flex gap-2">
                {['WK', 'MO', 'YR'].map((p) => (
                  <button key={p} className={`px-3 py-1.5 rounded-xl text-[10px] font-black transition-all ${p === 'WK' ? 'bg-primary text-black' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}>{p}</button>
                ))}
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivity}>
                  <defs>
                    <linearGradient id="fluxGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1}/>
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.03)', radius: 10}}
                    contentStyle={{ backgroundColor: '#0a0e17', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', fontWeight: 'bold' }}
                  />
                  <Bar dataKey="intensity" radius={[10, 10, 10, 10]} barSize={40}>
                    {weeklyActivity.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.intensity === 100 ? 'url(#fluxGradient)' : 'rgba(255,255,255,0.08)'} 
                        className="transition-all duration-500 hover:brightness-125"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Side Quest Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-4 space-y-8"
          >
            {/* Learning Sequence */}
            <div className="glass p-8 rounded-[2.5rem] border-white/10">
              <h3 className="text-xl font-heading font-black tracking-tight mb-6">SEQUENCE: 03</h3>
              <div className="space-y-4">
                {lessons.map((lesson) => (
                  <div 
                    key={lesson.id}
                    className={`group flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer ${lesson.current ? 'bg-primary/10 border border-primary/30' : 'bg-white/5 border border-transparent hover:border-white/10'}`}
                  >
                    <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center transition-all ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white text-black animate-pulse' : 'bg-white/10 text-muted-foreground'}`}>
                       {lesson.completed ? <CheckCircle2 size={18} strokeWidth={3} /> : <PlayCircle size={18} strokeWidth={3} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-black truncate tracking-tight ${lesson.current ? 'text-primary' : 'text-white/80 group-hover:text-white'}`}>{lesson.title}</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{lesson.duration} • Module 0{lesson.id}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-6 h-12 rounded-xl bg-white/5 border border-white/10 text-white font-black hover:bg-white/10 uppercase tracking-tighter">View Full Matrix</Button>
            </div>

            {/* AI Core Interaction */}
            <div className="glass p-8 rounded-[2.5rem] border-white/10 bg-gradient-to-br from-primary/20 via-transparent to-transparent relative overflow-hidden group">
              <div className="relative z-10">
                <div className="h-10 w-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-4 shadow-[0_0_15px_rgba(132,204,22,0.3)]">
                  <Dna size={20} className="animate-spin-slow" />
                </div>
                <h3 className="text-xl font-heading font-black tracking-tight mb-2">NEURAL LINK</h3>
                <p className="text-xs font-medium text-muted-foreground leading-relaxed mb-6">Analyze your learning patterns with 99.8% accuracy. Get bespoke feedback.</p>
                <Button className="w-full h-12 rounded-xl bg-primary text-black font-black hover:scale-105 transition-all shadow-[0_10px_20px_rgba(132,204,22,0.3)]">INITIALIZE AI LINK</Button>
              </div>
              <div className="absolute right-0 bottom-0 h-40 w-40 bg-primary blur-[80px] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity" />
            </div>
          </motion.div>

        </div>
      </main>
      
      <style>{`
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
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
      className={`w-full flex items-center gap-5 px-5 py-4 rounded-2xl transition-all duration-300 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary shadow-[inset_0_0_20px_rgba(132,204,22,0.05)]' : 'text-muted-foreground hover:text-white hover:bg-white/5'} ${className}`}
    >
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary shadow-[0_0_20px_theme(colors.primary)]"
        />
      )}
      <Icon size={22} className={`transition-all duration-500 ${active ? 'scale-110 drop-shadow-[0_0_8px_theme(colors.primary)]' : 'group-hover:scale-110 group-hover:text-white'}`} strokeWidth={active ? 3 : 2} />
      <span className="font-black text-sm uppercase tracking-tighter hidden lg:block">{label}</span>
      {badge && (
        <span className="ml-auto hidden lg:flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-black text-[10px] font-black shadow-[0_0_10px_theme(colors.primary)]">
          {badge}
        </span>
      )}
    </button>
  );
}
