import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type PanelType = 'ai-tutor' | 'code-editor' | 'notes' | 'whiteboard' | 'youtube' | 'pdf' | 'terminal' | 'docs';

export interface Panel {
    id: string;
    type: PanelType;
    title: string;
    x: number;
    y: number;
    w: number;
    h: number;
    content?: any;
}

interface PanelState {
    panels: Record<string, Panel[]>; // workspace ID -> panels

    // Actions
    addPanel: (workspaceId: string, type: PanelType) => void;
    removePanel: (workspaceId: string, panelId: string) => void;
    updatePanel: (workspaceId: string, panelId: string, updates: Partial<Panel>) => void;
    updateLayout: (workspaceId: string, layouts: Array<{ i: string; x: number; y: number; w: number; h: number }>) => void;
    getPanels: (workspaceId: string) => Panel[];
    clearPanels: (workspaceId: string) => void;
}

const panelDefaults: Record<PanelType, { title: string; w: number; h: number }> = {
    'ai-tutor': { title: 'AI Tutor', w: 6, h: 4 },
    'code-editor': { title: 'Code Editor', w: 6, h: 6 },
    'notes': { title: 'Notes', w: 4, h: 4 },
    'whiteboard': { title: 'Whiteboard', w: 6, h: 4 },
    'youtube': { title: 'YouTube', w: 6, h: 4 },
    'pdf': { title: 'PDF Viewer', w: 6, h: 6 },
    'terminal': { title: 'Terminal', w: 6, h: 3 },
    'docs': { title: 'Documentation', w: 4, h: 4 },
};

export const usePanelStore = create<PanelState>()(
    persist(
        (set, get): PanelState => ({
            panels: {},

            addPanel: (workspaceId: string, type: PanelType) => {
                const workspacePanels = get().panels[workspaceId] || [];
                const defaults = panelDefaults[type];

                // Calculate position for new panel
                const maxY = workspacePanels.reduce((max, p) => Math.max(max, p.y + p.h), 0);

                const newPanel: Panel = {
                    id: `panel-${Date.now()}`,
                    type,
                    title: defaults.title,
                    x: 0,
                    y: maxY,
                    w: defaults.w,
                    h: defaults.h,
                    content: {},
                };

                set((state) => ({
                    panels: {
                        ...state.panels,
                        [workspaceId]: [...workspacePanels, newPanel],
                    },
                }));
            },

            removePanel: (workspaceId: string, panelId: string) => {
                const workspacePanels = get().panels[workspaceId] || [];

                set((state) => ({
                    panels: {
                        ...state.panels,
                        [workspaceId]: workspacePanels.filter(p => p.id !== panelId),
                    },
                }));
            },

            updatePanel: (workspaceId: string, panelId: string, updates: Partial<Panel>) => {
                const workspacePanels = get().panels[workspaceId] || [];

                set((state) => ({
                    panels: {
                        ...state.panels,
                        [workspaceId]: workspacePanels.map(p =>
                            p.id === panelId ? { ...p, ...updates } : p
                        ),
                    },
                }));
            },

            updateLayout: (workspaceId: string, layouts: Array<{ i: string; x: number; y: number; w: number; h: number }>) => {
                const workspacePanels = get().panels[workspaceId] || [];

                set((state) => ({
                    panels: {
                        ...state.panels,
                        [workspaceId]: workspacePanels.map(panel => {
                            const layout = layouts.find(l => l.i === panel.id);
                            if (layout) {
                                return {
                                    ...panel,
                                    x: layout.x,
                                    y: layout.y,
                                    w: layout.w,
                                    h: layout.h,
                                };
                            }
                            return panel;
                        }),
                    },
                }));
            },

            getPanels: (workspaceId: string) => {
                return get().panels[workspaceId] || [];
            },

            clearPanels: (workspaceId: string) => {
                set((state) => ({
                    panels: {
                        ...state.panels,
                        [workspaceId]: [],
                    },
                }));
            },
        }),
        {
            name: 'panel-storage',
        }
    )
);
