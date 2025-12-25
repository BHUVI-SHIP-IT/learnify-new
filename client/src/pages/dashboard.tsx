import { useState } from "react";
import { Link, useLocation } from "wouter";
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
  MoreHorizontal,
  PlayCircle,
  Clock,
  CheckCircle2,
  Trophy,
  Flame,
  Target,
  Plus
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
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import bgImage from "@assets/generated_images/dark_nebula_space_background_with_subtle_particles.png";

// Mock Data
const weeklyActivity = [
  { day: 'Mon', hours: 2.5, intensity: 30 },
  { day: 'Tue', hours: 4.0, intensity: 60 },
  { day: 'Wed', hours: 3.5, intensity: 45 },
  { day: 'Thu', hours: 6.0, intensity: 100 }, // Peak
  { day: 'Fri', hours: 1.5, intensity: 20 },
  { day: 'Sat', hours: 5.0, intensity: 80 },
  { day: 'Sun', hours: 2.0, intensity: 25 },
];

const lessons = [
  { id: 1, title: "Introduction to React Hooks", duration: "14:20", completed: true, current: false },
  { id: 2, title: "Advanced State Management", duration: "28:45", completed: true, current: false },
  { id: 3, title: "Context API & Performance", duration: "41:10", completed: false, current: true },
  { id: 4, title: "Custom Hooks Patterns", duration: "32:05", completed: false, current: false },
];

const CircularProgress = ({ value, size = 48, strokeWidth = 4, className }: any) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          className="text-muted/40"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-primary transition-all duration-1000 ease-out"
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
      <span className="absolute text-xs font-bold text-white">{value}%</span>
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
    <div className="min-h-screen w-full flex bg-background text-foreground font-sans overflow-hidden">
       {/* Background Image Layer (Subtle) */}
       <div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Sidebar */}
      <aside className="w-20 lg:w-64 h-screen border-r border-white/5 bg-black/40 backdrop-blur-md flex flex-col fixed left-0 top-0 z-50 transition-all duration-300">
        <div className="p-6 flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-black font-bold text-xl font-heading">L</div>
          <span className="font-heading font-bold text-xl tracking-tight hidden lg:block">LEARNIFY</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <SidebarItem icon={BookOpen} label="Lessons" badge="12" active={activeTab === "lessons"} onClick={() => setActiveTab("lessons")} />
          <SidebarItem icon={BarChart2} label="Analytics" active={activeTab === "analytics"} onClick={() => setActiveTab("analytics")} />
          <SidebarItem icon={Users} label="Community" active={activeTab === "community"} onClick={() => setActiveTab("community")} />
          <SidebarItem icon={Calendar} label="Events" active={activeTab === "events"} onClick={() => setActiveTab("events")} />
        </nav>

        <div className="p-4 mt-auto space-y-2">
          <SidebarItem icon={Settings} label="Settings" onClick={() => {}} />
          <SidebarItem icon={LogOut} label="Log out" onClick={handleLogout} className="text-red-400 hover:text-red-300 hover:bg-red-900/10" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 lg:ml-64 p-4 lg:p-8 h-screen overflow-y-auto relative z-10 scroll-smooth">
        {/* Top Header */}
        <header className="flex items-center justify-between mb-8 gap-4">
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search for courses, skills, or mentors..." 
              className="pl-10 bg-white/5 border-white/10 rounded-full focus:bg-white/10 transition-all"
            />
          </div>

          <div className="flex items-center gap-4 ml-auto">
            <Button className="hidden md:flex bg-primary text-black hover:bg-primary/90 rounded-full font-medium">
              <Plus className="mr-2 h-4 w-4" /> Publish Course
            </Button>
            
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-background"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="pl-2 pr-4 py-2 h-auto flex items-center gap-3 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10">
                  <Avatar className="h-8 w-8 border border-white/20">
                    <AvatarImage src="https://github.com/shadcn.png" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden md:block">
                    <p className="text-sm font-medium leading-none">Leslie Alexander</p>
                    <p className="text-xs text-muted-foreground">Pro Learner</p>
                  </div>
                  <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-[#1a1f2e] border-white/10 text-white">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem className="focus:bg-white/10">Profile</DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-white/10">Billing</DropdownMenuItem>
                <DropdownMenuItem className="focus:bg-white/10">Team</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-white/10" />
                <DropdownMenuItem onClick={handleLogout} className="text-red-400 focus:bg-red-900/20">Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <h1 className="text-3xl font-heading font-bold mb-6">Dashboard</h1>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Global Ranking Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="col-span-12 md:col-span-4 glass-card p-6 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <h3 className="text-sm font-medium text-muted-foreground mb-4 relative z-10">Global Ranking</h3>
            <div className="flex items-end gap-3 mb-2 relative z-10">
              <span className="text-5xl font-heading font-bold text-secondary">#15</span>
              <span className="text-sm text-muted-foreground mb-2">of 23k learners</span>
            </div>
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium relative z-10">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-current"></div>
              Up by 4 places
            </div>
          </motion.div>

          {/* Weekly Streak Card */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="col-span-12 md:col-span-4 glass-card p-6 rounded-2xl relative overflow-hidden group"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
             <div className="flex justify-between items-start mb-2 relative z-10">
               <h3 className="text-sm font-medium text-muted-foreground">Weekly Streak</h3>
               <span className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded-full">Longest: 53</span>
             </div>
             <div className="flex items-end gap-3 mb-4 relative z-10">
              <span className="text-5xl font-heading font-bold text-white">24</span>
              <span className="text-sm text-muted-foreground mb-2">Days</span>
            </div>
            {/* Mini Heatmap Visualization */}
            <div className="flex justify-between items-end h-10 gap-1 relative z-10">
              {weeklyActivity.map((d, i) => (
                <div key={i} className="flex flex-col items-center gap-1 w-full">
                  <div 
                    className={`w-full rounded-sm transition-all duration-500 ${d.day === 'Thu' ? 'bg-primary shadow-[0_0_10px_theme(colors.primary)]' : 'bg-white/10'}`}
                    style={{ height: `${d.intensity}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">{d.day.charAt(0)}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Course Progress Card */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="col-span-12 md:col-span-4 glass-card p-6 rounded-2xl relative overflow-hidden"
          >
             <h3 className="text-sm font-medium text-muted-foreground mb-1">Course</h3>
             <div className="text-lg font-bold mb-4">Front-End Development</div>
             
             <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-heading font-bold text-primary">16.5</span>
                <span className="text-sm text-muted-foreground mb-1">Hours</span>
             </div>

             <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>Junior</span>
                <span className="text-white font-medium">Middle</span>
                <span>Senior</span>
             </div>
             <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary/50 to-primary w-[65%] rounded-full relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_theme(colors.primary)]"></div>
                </div>
             </div>
          </motion.div>

          {/* Task Analysis / Heatmap */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="col-span-12 md:col-span-8 glass-card p-6 rounded-2xl"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Task Analysis</h3>
              <select className="bg-transparent text-sm text-muted-foreground border-none outline-none cursor-pointer hover:text-white">
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyActivity}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0.2}/>
                    </linearGradient>
                  </defs>
                  <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    contentStyle={{ backgroundColor: '#0a0e17', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  />
                  <Bar dataKey="intensity" radius={[4, 4, 0, 0]}>
                    {weeklyActivity.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.day === 'Thu' ? 'url(#barGradient)' : 'rgba(255,255,255,0.1)'} 
                        className="transition-all duration-300 hover:opacity-80"
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Active Learning Panel (Right Side) */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="col-span-12 md:col-span-4 glass-card p-0 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="p-6 bg-white/5 border-b border-white/5">
              <div className="flex justify-between items-center mb-2">
                <div className="bg-secondary/20 text-secondary text-xs px-2 py-1 rounded-full font-medium">Stage 3</div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-bold leading-tight">Learning Lighting Techniques</h3>
              <div className="mt-4 flex items-center gap-2">
                <CircularProgress value={61} size={48} />
                <div className="text-xs text-muted-foreground">
                  <p className="text-white font-medium">In Progress</p>
                  <p>3/5 Lessons completed</p>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-2 flex-1 overflow-y-auto">
              {lessons.map((lesson) => (
                <div 
                  key={lesson.id}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all ${lesson.current ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5'}`}
                >
                  <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${lesson.completed ? 'bg-primary/20 text-primary' : lesson.current ? 'bg-white/20 text-white' : 'bg-white/5 text-muted-foreground'}`}>
                     {lesson.completed ? <CheckCircle2 size={16} /> : <PlayCircle size={16} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${lesson.current ? 'text-white' : 'text-muted-foreground'}`}>{lesson.title}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{lesson.duration}</span>
                </div>
              ))}
            </div>
          </motion.div>

           {/* AI Promo Card */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.6 }}
             className="col-span-12 md:col-span-6 glass-card p-6 rounded-2xl bg-gradient-to-r from-secondary/20 to-transparent relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="inline-block bg-black/30 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-xs font-medium text-secondary mb-3">
                  AI ASSISTANT
                </div>
                <h3 className="text-xl font-bold mb-2">Stuck on a concept?</h3>
                <p className="text-sm text-muted-foreground max-w-xs">Use our AI mentor to break down complex topics into simple explanations.</p>
              </div>
              <Button className="w-fit mt-4 bg-white text-black hover:bg-gray-200 rounded-full">
                Try AI Tutor
              </Button>
            </div>
            <div className="absolute right-0 bottom-0 h-32 w-32 bg-secondary blur-[80px] opacity-40"></div>
          </motion.div>

          {/* Goal Tracker */}
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.7 }}
             className="col-span-12 md:col-span-6 glass-card p-6 rounded-2xl"
          >
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold">Main Goal</h3>
               <span className="text-2xl font-heading font-bold text-primary">87%</span>
             </div>
             
             <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Frontend Architecture</span>
                    <span className="text-white">High</span>
                  </div>
                  <Progress value={87} className="h-2 bg-white/10" indicatorClassName="bg-gradient-to-r from-secondary to-primary" />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">UI/UX Principles</span>
                    <span className="text-white">Med</span>
                  </div>
                  <Progress value={64} className="h-2 bg-white/10" indicatorClassName="bg-secondary/70" />
                </div>
             </div>

             <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/5">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=64&h=64&q=80" />
                  <AvatarFallback>DR</AvatarFallback>
                </Avatar>
                <div>
                   <p className="text-sm font-medium text-white">Darlene Robertson</p>
                   <p className="text-xs text-muted-foreground">Assigned Mentor</p>
                </div>
                <Button variant="outline" size="sm" className="ml-auto rounded-full text-xs h-8 border-white/10 bg-transparent hover:bg-white/5">
                   Message
                </Button>
             </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active, onClick, badge, className }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-white hover:bg-white/5'} ${className}`}
    >
      {active && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-[0_0_10px_theme(colors.primary)]"></div>}
      <Icon size={20} className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
      <span className="font-medium hidden lg:block">{label}</span>
      {badge && (
        <span className="ml-auto hidden lg:flex h-5 w-5 items-center justify-center rounded-full bg-primary text-black text-[10px] font-bold">
          {badge}
        </span>
      )}
    </button>
  );
}
