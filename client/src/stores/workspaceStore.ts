import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type WorkspaceType = 'frontend' | 'backend' | 'ml' | 'data-science' | 'cybersecurity' | 'school';

export interface Panel {
    id: string;
    type: 'ai-tutor' | 'code-editor' | 'notes' | 'docs' | 'whiteboard' | 'youtube' | 'pdf' | 'terminal';
    title: string;
    content?: any;
}

export interface Workspace {
    id: string;
    name: string;
    type: WorkspaceType;
    createdAt: Date;
    panels: Panel[];
}

interface WorkspaceState {
    workspaces: Workspace[];
    activeWorkspaceId: string | null;

    // Actions
    addWorkspace: (workspace: Omit<Workspace, 'id' | 'createdAt'>) => void;
    removeWorkspace: (id: string) => void;
    setActiveWorkspace: (id: string) => void;
    updateWorkspace: (id: string, updates: Partial<Workspace>) => void;
    getActiveWorkspace: () => Workspace | null;
}

export const useWorkspaceStore = create<WorkspaceState>()(
    persist(
        (set, get): WorkspaceState => ({
            workspaces: [],
            activeWorkspaceId: null,

            addWorkspace: (workspace: Omit<Workspace, 'id' | 'createdAt'>) => {
                const newWorkspace: Workspace = {
                    ...workspace,
                    id: `workspace-${Date.now()}`,
                    createdAt: new Date(),
                };

                set((state: WorkspaceState) => ({
                    workspaces: [...state.workspaces, newWorkspace],
                    activeWorkspaceId: newWorkspace.id,
                }));
            },

            removeWorkspace: (id: string) => {
                set((state: WorkspaceState) => {
                    const newWorkspaces = state.workspaces.filter(w => w.id !== id);
                    const newActiveId = state.activeWorkspaceId === id
                        ? (newWorkspaces[0]?.id || null)
                        : state.activeWorkspaceId;

                    return {
                        workspaces: newWorkspaces,
                        activeWorkspaceId: newActiveId,
                    };
                });
            },

            setActiveWorkspace: (id: string) => {
                set({ activeWorkspaceId: id });
            },

            updateWorkspace: (id: string, updates: Partial<Workspace>) => {
                set((state: WorkspaceState) => ({
                    workspaces: state.workspaces.map(w =>
                        w.id === id ? { ...w, ...updates } : w
                    ),
                }));
            },

            getActiveWorkspace: () => {
                const state = get();
                return state.workspaces.find(w => w.id === state.activeWorkspaceId) || null;
            },
        }),
        {
            name: 'workspace-storage',
        }
    )
);
