import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FocusSession {
    id: string;
    type: 'work' | 'break';
    duration: number; // in minutes
    completedAt: string;
}

interface FocusSettings {
    workDuration: number; // in minutes
    breakDuration: number;
    longBreakDuration: number;
    sessionsBeforeLongBreak: number;
    autoStartBreaks: boolean;
    autoStartWork: boolean;
}

interface FocusState {
    // Timer state
    isRunning: boolean;
    isPaused: boolean;
    timeLeft: number; // in seconds
    currentSession: 'work' | 'break' | 'longBreak';
    sessionsCompleted: number;

    // Settings
    settings: FocusSettings;

    // Environment
    selectedEnvironment: string;

    // Sounds
    activeSounds: string[];
    soundVolume: number;

    // Session history
    sessions: FocusSession[];

    // Actions
    startTimer: () => void;
    pauseTimer: () => void;
    resumeTimer: () => void;
    resetTimer: () => void;
    completeSession: () => void;
    updateSettings: (settings: Partial<FocusSettings>) => void;
    setEnvironment: (env: string) => void;
    toggleSound: (sound: string) => void;
    setSoundVolume: (volume: number) => void;
    tick: () => void;
}

const defaultSettings: FocusSettings = {
    workDuration: 25,
    breakDuration: 5,
    longBreakDuration: 15,
    sessionsBeforeLongBreak: 4,
    autoStartBreaks: false,
    autoStartWork: false,
};

export const useFocusStore = create<FocusState>()(
    persist(
        (set, get) => ({
            isRunning: false,
            isPaused: false,
            timeLeft: 25 * 60, // 25 minutes in seconds
            currentSession: 'work',
            sessionsCompleted: 0,
            settings: defaultSettings,
            selectedEnvironment: 'library',
            activeSounds: [],
            soundVolume: 50,
            sessions: [],

            startTimer: () => {
                const { settings, currentSession } = get();
                const duration = currentSession === 'work'
                    ? settings.workDuration
                    : currentSession === 'break'
                        ? settings.breakDuration
                        : settings.longBreakDuration;

                set({
                    isRunning: true,
                    isPaused: false,
                    timeLeft: duration * 60,
                });
            },

            pauseTimer: () => set({ isPaused: true }),

            resumeTimer: () => set({ isPaused: false }),

            resetTimer: () => {
                const { settings, currentSession } = get();
                const duration = currentSession === 'work'
                    ? settings.workDuration
                    : currentSession === 'break'
                        ? settings.breakDuration
                        : settings.longBreakDuration;

                set({
                    isRunning: false,
                    isPaused: false,
                    timeLeft: duration * 60,
                });
            },

            completeSession: () => {
                const { currentSession, sessionsCompleted, settings, sessions } = get();

                // Add to history
                const newSession: FocusSession = {
                    id: Date.now().toString(),
                    type: currentSession === 'work' ? 'work' : 'break',
                    duration: currentSession === 'work' ? settings.workDuration : settings.breakDuration,
                    completedAt: new Date().toISOString(),
                };

                const newSessionsCompleted = currentSession === 'work' ? sessionsCompleted + 1 : sessionsCompleted;

                // Determine next session
                let nextSession: 'work' | 'break' | 'longBreak' = 'work';
                if (currentSession === 'work') {
                    nextSession = newSessionsCompleted % settings.sessionsBeforeLongBreak === 0
                        ? 'longBreak'
                        : 'break';
                }

                const nextDuration = nextSession === 'work'
                    ? settings.workDuration
                    : nextSession === 'break'
                        ? settings.breakDuration
                        : settings.longBreakDuration;

                set({
                    currentSession: nextSession,
                    sessionsCompleted: newSessionsCompleted,
                    timeLeft: nextDuration * 60,
                    isRunning: false,
                    sessions: [...sessions, newSession],
                });
            },

            updateSettings: (newSettings) => {
                set((state) => ({
                    settings: { ...state.settings, ...newSettings },
                }));
            },

            setEnvironment: (env) => set({ selectedEnvironment: env }),

            toggleSound: (sound) => {
                set((state) => ({
                    activeSounds: state.activeSounds.includes(sound)
                        ? state.activeSounds.filter((s) => s !== sound)
                        : [...state.activeSounds, sound],
                }));
            },

            setSoundVolume: (volume) => set({ soundVolume: volume }),

            tick: () => {
                const { timeLeft, isRunning, isPaused } = get();
                if (isRunning && !isPaused && timeLeft > 0) {
                    set({ timeLeft: timeLeft - 1 });
                } else if (timeLeft === 0 && isRunning) {
                    get().completeSession();
                }
            },
        }),
        {
            name: 'focus-storage',
        }
    )
);
