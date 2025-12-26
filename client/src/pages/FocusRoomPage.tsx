import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Settings, Volume2, Image, BarChart3, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { useFocusStore } from '@/stores/focusStore';

const environments = [
    {
        id: 'library',
        name: 'Library',
        image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1920&q=80'
    },
    {
        id: 'coffee',
        name: 'Coffee Shop',
        image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80'
    },
    {
        id: 'nature',
        name: 'Nature',
        image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80'
    },
    {
        id: 'space',
        name: 'Space',
        image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80'
    },
    {
        id: 'ocean',
        name: 'Ocean',
        image: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&q=80'
    },
];

const sounds = [
    { id: 'rain', name: 'Rain', icon: '🌧️' },
    { id: 'waves', name: 'Waves', icon: '🌊' },
    { id: 'forest', name: 'Forest', icon: '🌲' },
    { id: 'cafe', name: 'Cafe', icon: '☕' },
    { id: 'white-noise', name: 'White Noise', icon: '📻' },
];

export default function FocusRoomPage() {
    const {
        isRunning,
        isPaused,
        timeLeft,
        currentSession,
        sessionsCompleted,
        settings,
        selectedEnvironment,
        activeSounds,
        soundVolume,
        sessions,
        startTimer,
        pauseTimer,
        resumeTimer,
        resetTimer,
        updateSettings,
        setEnvironment,
        toggleSound,
        setSoundVolume,
        tick,
    } = useFocusStore();

    // Timer tick
    useEffect(() => {
        if (isRunning && !isPaused) {
            const interval = setInterval(() => {
                tick();
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [isRunning, isPaused, tick]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = ((settings.workDuration * 60 - timeLeft) / (settings.workDuration * 60)) * 100;

    const todaySessions = sessions.filter(s => {
        const today = new Date().toDateString();
        return new Date(s.completedAt).toDateString() === today;
    });

    const totalStudyTime = todaySessions
        .filter(s => s.type === 'work')
        .reduce((acc, s) => acc + s.duration, 0);

    return (
        <DashboardLayout>
            <div className="min-h-screen overflow-y-auto custom-scrollbar">
                {/* Background Environment */}
                <div
                    className="fixed inset-0 bg-cover bg-center transition-all duration-1000 -z-10"
                    style={{
                        backgroundImage: `url(${environments.find(e => e.id === selectedEnvironment)?.image})`,
                    }}
                >
                    {/* Dark overlay for better readability */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
                </div>

                <div className="p-8 lg:p-12 max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                            Focus <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Room</span>
                        </h1>
                        <p className="text-muted-foreground text-lg">Deep work sessions with Pomodoro technique</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Timer */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Pomodoro Timer */}
                            <div className="cyber-glass p-12 rounded-[3rem] border border-white/10 text-center">
                                <div className="mb-6">
                                    <span className="text-sm font-bold uppercase tracking-wider text-primary">
                                        {currentSession === 'work' ? '🎯 Work Session' : currentSession === 'break' ? '☕ Short Break' : '🌟 Long Break'}
                                    </span>
                                </div>

                                {/* Circular Progress */}
                                <div className="relative w-64 h-64 mx-auto mb-8">
                                    <svg className="transform -rotate-90 w-64 h-64">
                                        <circle
                                            cx="128"
                                            cy="128"
                                            r="120"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            fill="none"
                                            className="text-white/10"
                                        />
                                        <circle
                                            cx="128"
                                            cy="128"
                                            r="120"
                                            stroke="currentColor"
                                            strokeWidth="8"
                                            fill="none"
                                            strokeDasharray={`${2 * Math.PI * 120}`}
                                            strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
                                            className="text-primary transition-all duration-1000"
                                            strokeLinecap="round"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-6xl font-mono font-black">{formatTime(timeLeft)}</div>
                                            <div className="text-sm text-muted-foreground mt-2">
                                                Session {sessionsCompleted + 1}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="flex items-center justify-center gap-4">
                                    {!isRunning ? (
                                        <Button
                                            onClick={startTimer}
                                            className="h-14 px-8 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                                        >
                                            <Play size={20} className="mr-2" />
                                            Start
                                        </Button>
                                    ) : isPaused ? (
                                        <Button
                                            onClick={resumeTimer}
                                            className="h-14 px-8 rounded-2xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                                        >
                                            <Play size={20} className="mr-2" />
                                            Resume
                                        </Button>
                                    ) : (
                                        <Button
                                            onClick={pauseTimer}
                                            className="h-14 px-8 rounded-2xl bg-accent text-white hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                                        >
                                            <Pause size={20} className="mr-2" />
                                            Pause
                                        </Button>
                                    )}
                                    <Button
                                        onClick={resetTimer}
                                        variant="ghost"
                                        className="h-14 px-8 rounded-2xl hover:bg-white/10 font-bold uppercase tracking-wider"
                                    >
                                        <RotateCcw size={20} className="mr-2" />
                                        Reset
                                    </Button>
                                </div>
                            </div>

                            {/* Environment Selector */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Image size={20} className="text-primary" />
                                    <h3 className="font-heading font-bold text-lg">Environment</h3>
                                </div>
                                <div className="grid grid-cols-5 gap-3">
                                    {environments.map((env) => (
                                        <button
                                            key={env.id}
                                            onClick={() => setEnvironment(env.id)}
                                            className={`relative p-4 h-24 rounded-xl bg-cover bg-center border-2 transition-all overflow-hidden ${selectedEnvironment === env.id
                                                ? 'border-primary scale-105 ring-2 ring-primary/50'
                                                : 'border-white/10 hover:border-white/30'
                                                }`}
                                            style={{ backgroundImage: `url(${env.image})` }}
                                        >
                                            <div className="absolute inset-0 bg-black/40" />
                                            <div className="relative text-xs font-bold text-center text-white drop-shadow-lg">{env.name}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {/* Ambient Sounds */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Volume2 size={20} className="text-primary" />
                                    <h3 className="font-heading font-bold text-lg">Ambient Sounds</h3>
                                </div>
                                <div className="grid grid-cols-5 gap-3 mb-4">
                                    {sounds.map((sound) => (
                                        <button
                                            key={sound.id}
                                            onClick={() => toggleSound(sound.id)}
                                            className={`p-4 rounded-xl border-2 transition-all ${activeSounds.includes(sound.id)
                                                ? 'border-primary bg-primary/10'
                                                : 'border-white/10 bg-white/5 hover:border-white/30'
                                                }`}
                                        >
                                            <div className="text-2xl mb-1">{sound.icon}</div>
                                            <div className="text-xs font-bold">{sound.name}</div>
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4">
                                    <Volume2 size={16} className="text-muted-foreground" />
                                    <input
                                        type="range"
                                        min="0"
                                        max="100"
                                        value={soundVolume}
                                        onChange={(e) => setSoundVolume(parseInt(e.target.value))}
                                        className="flex-1 accent-primary"
                                    />
                                    <span className="text-sm font-mono font-bold w-12">{soundVolume}%</span>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar - Stats */}
                        <div className="space-y-6">
                            {/* Today's Stats */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-3 mb-6">
                                    <BarChart3 size={20} className="text-primary" />
                                    <h3 className="font-heading font-bold text-lg">Today's Stats</h3>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Study Time</div>
                                        <div className="text-3xl font-mono font-black text-primary">{totalStudyTime}m</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Sessions</div>
                                        <div className="text-3xl font-mono font-black">{todaySessions.filter(s => s.type === 'work').length}</div>
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground mb-1">Streak</div>
                                        <div className="text-3xl font-mono font-black text-accent">3 🔥</div>
                                    </div>
                                </div>
                            </div>

                            {/* Settings */}
                            <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-3 mb-4">
                                    <Settings size={20} className="text-primary" />
                                    <h3 className="font-heading font-bold text-lg">Timer Settings</h3>
                                </div>
                                <div className="space-y-4">
                                    {/* Work Duration */}
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-muted-foreground">Work Duration</span>
                                            <span className="font-mono font-bold text-primary">{settings.workDuration}m</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="5"
                                            max="60"
                                            step="5"
                                            value={settings.workDuration}
                                            onChange={(e) => updateSettings({ workDuration: parseInt(e.target.value) })}
                                            className="w-full accent-primary"
                                            disabled={isRunning}
                                        />
                                    </div>

                                    {/* Break Duration */}
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-muted-foreground">Break Duration</span>
                                            <span className="font-mono font-bold text-accent">{settings.breakDuration}m</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="1"
                                            max="15"
                                            step="1"
                                            value={settings.breakDuration}
                                            onChange={(e) => updateSettings({ breakDuration: parseInt(e.target.value) })}
                                            className="w-full accent-accent"
                                            disabled={isRunning}
                                        />
                                    </div>

                                    {/* Long Break Duration */}
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-muted-foreground">Long Break</span>
                                            <span className="font-mono font-bold text-blue-400">{settings.longBreakDuration}m</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="10"
                                            max="30"
                                            step="5"
                                            value={settings.longBreakDuration}
                                            onChange={(e) => updateSettings({ longBreakDuration: parseInt(e.target.value) })}
                                            className="w-full accent-blue-400"
                                            disabled={isRunning}
                                        />
                                    </div>

                                    {/* Sessions before long break */}
                                    <div>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm text-muted-foreground">Sessions Before Long Break</span>
                                            <span className="font-mono font-bold">{settings.sessionsBeforeLongBreak}</span>
                                        </div>
                                        <div className="flex gap-2">
                                            {[2, 3, 4, 5, 6].map((num) => (
                                                <button
                                                    key={num}
                                                    onClick={() => updateSettings({ sessionsBeforeLongBreak: num })}
                                                    disabled={isRunning}
                                                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${settings.sessionsBeforeLongBreak === num
                                                        ? 'bg-primary text-black'
                                                        : 'bg-white/5 text-muted-foreground hover:bg-white/10'
                                                        }`}
                                                >
                                                    {num}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {isRunning && (
                                        <p className="text-xs text-muted-foreground text-center mt-4">
                                            ⏸️ Stop timer to change settings
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
