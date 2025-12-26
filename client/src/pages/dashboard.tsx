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
  Cpu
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
import DashboardLayout from "@/components/layouts/DashboardLayout";
import WorkspaceManager from "@/components/dashboard/WorkspaceManager";
import InstitutionWorklist from "@/components/dashboard/InstitutionWorklist";
import RoadmapsPanel from "@/components/dashboard/RoadmapsPanel";
import OnboardingTour from "@/components/dashboard/OnboardingTour";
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

const CircularProgress = ({ value, size = 64, strokeWidth = 6, className }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle className="text-white/5" strokeWidth={strokeWidth} stroke="currentColor" fill="transparent" r={radius} cx={size / 2} cy={size / 2} />
        <circle
          className="text-primary transition-all duration-1000 ease-out drop-shadow-[0_0_10px_theme(colors.primary)]"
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
      <span className="absolute text-[11px] font-black text-white">{value}%</span>
    </div>
  );
};

export default function Dashboard() {
  const [, setLocation] = useLocation();

  const handleLogout = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans overflow-hidden">
      {/* Ambient Lighting System */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-primary/10 blur-[150px] rounded-full animate-pulse-slow opacity-40" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-secondary/10 blur-[150px] rounded-full animate-pulse-slow opacity-40" style={{ animationDelay: '-4s' }} />
        <div
          className="absolute inset-[-10%] opacity-20 mix-blend-screen animate-slow-pan"
          style={{ backgroundImage: `url(${bgImage})`, backgroundSize: '120% 120%' }}
        />
        {/* Animated Moving Grid */}
        <div className="absolute inset-0 grid-background animate-grid-move animate-grid-blink opacity-30" />
      </div>




      {/* Side Navigation - Cyber Panel */}
      <aside className="w-24 lg:w-80 h-screen border-r border-white/5 bg-black/60 backdrop-blur-3xl flex flex-col fixed left-0 top-0 z-50 transition-all duration-500 border-r-primary/10">
        <div className="p-8 flex items-center gap-4 flex-shrink-0">
          <motion.div
            whileHover={{ rotate: 180, scale: 1.1 }}
            className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-black shadow-[0_0_20px_rgba(132,204,22,0.5)]"
          >
            <Zap size={28} className="fill-current" />
          </motion.div>
          <div className="hidden lg:block">
            <h2 className="font-heading font-black text-2xl tracking-tight leading-none">LEARNIFY</h2>
            <p className="text-[10px] font-ui font-bold text-primary tracking-[0.3em] uppercase mt-1">Version 4.0.0</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar px-5 py-4 space-y-3">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" path="/dashboard" />
          <SidebarItem icon={Activity} label="AI Tutor" path="/ai-tutor" />
          <SidebarItem icon={Sword} label="Community" path="/community" />
          <SidebarItem icon={Dna} label="Analytics" path="/analytics" />
          <SidebarItem icon={Award} label="Achievements" path="/achievements" />

          {/* System Integrity Card moved inside scrollable area for small screens, but fixed at bottom on large */}
          <div className="cyber-glass p-5 rounded-3xl mt-8 hidden lg:block border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-ui font-black tracking-widest text-primary">SYSTEM INTEGRITY</span>
              <span className="text-[10px] font-black text-white">99.9%</span>
            </div>
            <Progress value={92} className="h-1.5 bg-white/5" indicatorClassName="bg-primary shadow-[0_0_10px_theme(colors.primary)]" />
          </div>
        </div>

        <div className="p-6 mt-auto border-t border-white/5 bg-black/20 flex-shrink-0">
          <SidebarItem icon={Settings} label="Settings" path="/settings" />
          <SidebarItem icon={LogOut} label="Logout" onClick={handleLogout} className="text-red-500/80 hover:text-red-400 hover:bg-red-500/10" />
        </div>
      </aside>

      {/* Main Simulation Area */}
      <main className="flex-1 ml-24 lg:ml-80 p-8 lg:p-12 h-screen overflow-y-auto relative z-10 custom-scrollbar">
        {/* Hyper Header */}
        <header className="flex items-center justify-between mb-12 gap-8">
          <div className="relative w-full max-w-2xl hidden md:block group">
            <Search className="absolute left-5 top-4 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors z-10" />
            <Input
              placeholder="QUERY THE MATRIX..."
              className="pl-14 pr-24 h-14 bg-white/[0.03] border-none rounded-2xl font-ui font-bold text-xs tracking-widest focus:bg-white/[0.05] transition-all relative"
            />
            <div className="absolute right-5 top-4 px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black text-muted-foreground tracking-widest uppercase z-10 pointer-events-none">CTRL + K</div>
          </div>

          <div className="flex items-center gap-6 ml-auto">
            <Button className="hidden lg:flex h-14 px-8 bg-primary text-black hover:scale-105 active:scale-95 transition-all rounded-2xl font-ui font-black text-xs tracking-widest shadow-primary/20 shadow-lg">
              <Plus className="mr-3 h-5 w-5 stroke-[4]" /> UPLOAD DATA
            </Button>

            <Button variant="ghost" size="icon" className="h-14 w-14 rounded-2xl bg-white/5 border border-white/10 text-muted-foreground hover:text-white relative">
              <Bell className="h-6 w-6" />
              <span className="absolute top-4 right-4 h-2.5 w-2.5 bg-primary rounded-full border-2 border-background shadow-[0_0_10px_theme(colors.primary)] animate-pulse"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-14 pl-2 pr-6 flex items-center gap-4 rounded-2xl hover:bg-white/5 transition-all group">
                  <div className="relative">
                    <Avatar className="h-11 w-11 border-2 border-primary/50 group-hover:border-primary transition-all duration-300">
                      <AvatarImage src={characterImage} />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-background shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-xs font-ui font-black leading-none tracking-widest text-white">X-CALIBER</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mt-1">RANK: TITAN</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-white transition-colors" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 bg-[#080a10] border-white/10 text-white p-3 rounded-[2rem] backdrop-blur-3xl shadow-2xl">
                <DropdownMenuLabel className="font-heading font-black px-4 py-4 text-sm tracking-widest">PLAYER MENU</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem className="rounded-2xl px-5 py-4 focus:bg-white/10 cursor-pointer font-bold transition-all">HARDWARE SYNC</DropdownMenuItem>
                <DropdownMenuItem className="rounded-2xl px-5 py-4 focus:bg-white/10 cursor-pointer font-bold transition-all">VAULT ACCESS</DropdownMenuItem>
                <DropdownMenuItem className="rounded-2xl px-5 py-4 focus:bg-white/10 cursor-pointer font-bold transition-all">SQUADRON</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/5 mx-2" />
                <DropdownMenuItem onClick={handleLogout} className="rounded-2xl px-5 py-4 text-red-400 focus:bg-red-500/10 focus:text-red-400 cursor-pointer font-bold transition-all">SHUTDOWN</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Workspace Manager */}
        <div className="mb-12 workspace-manager">
          <WorkspaceManager />
        </div>

        {/* Institution Worklist & Roadmaps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="institution-worklist">
            <InstitutionWorklist />
          </div>
          <div className="roadmaps-panel">
            <RoadmapsPanel />
          </div>
        </div>

        {/* Onboarding Tour */}
        <OnboardingTour />

        {/* Hyper Stats Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 lg:col-span-8 cyber-glass p-10 rounded-[3rem] relative overflow-hidden group border-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5" />
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-ui font-black text-primary tracking-widest">ACTIVE MISSION</div>
                  <span className="text-[10px] font-black text-muted-foreground tracking-widest uppercase">EST. COMPLETION: 02:14:55</span>
                </div>
                <h1 className="text-6xl font-heading font-black tracking-tighter leading-[1.1]">NEURAL <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#dfff70] to-accent">ARCHITECT</span></h1>
                <div className="flex gap-5">
                  <Button className="h-14 px-10 rounded-2xl bg-white text-black font-ui font-black text-xs tracking-widest hover:scale-105 transition-all">RESUME LINK</Button>
                  <Button variant="ghost" className="h-14 px-8 rounded-2xl border border-white/10 text-white font-ui font-black text-xs tracking-widest hover:bg-white/5 transition-all">SCAN INFO</Button>
                </div>
              </div>
              <div className="flex items-center gap-12 pr-4"> {/* Added padding to prevent cutoff */}
                <div className="text-center min-w-[80px]"> {/* Min width to ensure space */}
                  <p className="text-5xl font-heading font-black text-white">#04</p>
                  <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase mt-2">RANK</p>
                </div>
                <div className="w-px h-16 bg-white/10" />
                <div className="text-center min-w-[80px]">
                  <p className="text-5xl font-heading font-black text-primary">87%</p>
                  <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase mt-2">SYNC</p>
                </div>
              </div>
            </div>
            {/* Visual Flux Decor */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute -right-32 -top-32 h-96 w-96 border-[60px] border-white/[0.02] rounded-full pointer-events-none"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-4 cyber-glass p-10 rounded-[3rem] flex flex-col justify-between border-white/10 group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/15 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700" />
            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="h-16 w-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                <Flame className="fill-current" size={32} />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase">FIRE STREAK</p>
                <p className="text-4xl font-heading font-black text-white mt-1">24 DAYS</p>
              </div>
            </div>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between text-[10px] font-ui font-black tracking-widest text-muted-foreground uppercase">
                <span>DAILY ENERGY EXPENDITURE</span>
                <span className="text-secondary">75%</span>
              </div>
              <div className="h-4 bg-white/5 rounded-full overflow-hidden p-1">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-secondary to-accent rounded-full shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-12 lg:col-span-8 cyber-glass p-10 rounded-[3rem] border-white/10"
          >
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-2xl font-heading font-black tracking-widest">COGNITIVE FLUX</h3>
                <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase mt-1">Simulation data processing</p>
              </div>
              <div className="flex gap-3">
                {['24H', '7D', '30D'].map((p) => (
                  <button key={p} className={`px-5 py-2.5 rounded-2xl text-[10px] font-ui font-black tracking-widest transition-all ${p === '7D' ? 'bg-primary text-black shadow-lg shadow-primary/20' : 'bg-white/5 text-muted-foreground hover:bg-white/10'}`}>{p}</button>
                ))}
              </div>
            </div>

            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivity}>
                  <defs>
                    <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={1} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                    </linearGradient>
                  </defs>
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.03)', radius: 12 }}
                    contentStyle={{ backgroundColor: '#05070a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '16px' }}
                  />
                  <Bar dataKey="intensity" radius={[12, 12, 12, 12]} barSize={45}>
                    {weeklyActivity.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.intensity === 100 ? 'url(#barGlow)' : 'rgba(255,255,255,0.06)'}
                        className="transition-all duration-700 hover:brightness-150"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-12 lg:col-span-4 space-y-8"
          >
            {/* Mission Log */}
            <div className="cyber-glass p-10 rounded-[3rem] border-white/10">
              <h3 className="text-xl font-heading font-black tracking-widest mb-8">LOG: SEQUENCE 03</h3>
              <div className="space-y-5">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`group flex items-center gap-5 p-5 rounded-2xl transition-all cursor-pointer ${lesson.current ? 'bg-primary/10 border border-primary/20' : 'bg-white/[0.03] border border-transparent hover:border-white/10'}`}
                  >
                    <div className={`flex-shrink-0 h-12 w-12 rounded-2xl flex items-center justify-center transition-all ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white text-black' : 'bg-white/10 text-muted-foreground'}`}>
                      {lesson.completed ? <CheckCircle2 size={24} strokeWidth={3} /> : <PlayCircle size={24} strokeWidth={3} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-black truncate tracking-tight ${lesson.current ? 'text-primary' : 'text-white/80 group-hover:text-white'}`}>{lesson.title}</p>
                      <p className="text-[10px] font-ui font-black text-muted-foreground tracking-widest uppercase mt-1">{lesson.duration} • ID: {lesson.id * 1024}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-8 h-14 rounded-2xl bg-white/5 border border-white/10 text-white font-ui font-black text-[10px] tracking-[0.2em] uppercase hover:bg-white/10 transition-all">DECRYPT MATRIX</Button>
            </div>

            {/* AI Neural Core */}
            <div className="cyber-glass p-10 rounded-[3rem] border-white/10 bg-gradient-to-br from-primary/20 via-transparent to-transparent relative overflow-hidden group">
              <div className="relative z-10">
                <div className="h-14 w-14 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary mb-6 shadow-[0_0_20px_rgba(132,204,22,0.3)]">
                  <Cpu size={28} className="animate-pulse" />
                </div>
                <h3 className="text-2xl font-heading font-black tracking-widest mb-3">NEURAL CORE</h3>
                <p className="text-[11px] font-medium text-muted-foreground leading-relaxed mb-8 uppercase tracking-wider">Analyzing synaptic learning patterns. 99.8% precision achieved.</p>
                <Button className="w-full h-14 rounded-2xl bg-primary text-black font-ui font-black text-[10px] tracking-[0.2em] uppercase hover:scale-105 active:scale-95 transition-all shadow-primary/30 shadow-xl">INITIATE SYNC</Button>
              </div>
              <div className="absolute right-[-20%] bottom-[-20%] h-64 w-64 bg-primary blur-[100px] opacity-10 pointer-events-none group-hover:opacity-30 transition-all duration-1000" />
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, path, onClick, badge, className }: any) {
  const [location, setLocation] = useLocation();
  const active = path ? location === path : false;

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (path) {
      setLocation(path);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`w-full flex items-center gap-6 px-6 py-5 rounded-2xl transition-all duration-500 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary shadow-[inset_0_0_30px_rgba(132,204,22,0.05)]' : 'text-muted-foreground hover:text-white hover:bg-white/5'} ${className}`}
    >
      {active && (
        <motion.div
          layoutId="nav-active"
          className="absolute left-0 top-0 bottom-0 w-2 bg-primary shadow-[0_0_25px_theme(colors.primary)]"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <Icon size={24} className={`transition-all duration-500 ${active ? 'scale-110 drop-shadow-[0_0_12px_theme(colors.primary)]' : 'group-hover:scale-110 group-hover:text-white'}`} strokeWidth={active ? 3 : 2} />
      <span className="font-ui font-black text-[10px] uppercase tracking-[0.2em] hidden lg:block">{label}</span>
      {badge && (
        <span className="ml-auto hidden lg:flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-black text-[10px] font-black shadow-[0_0_15px_theme(colors.primary)]">
          {badge}
        </span>
      )}
    </button>
  );
}

