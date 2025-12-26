import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ClusterId = 'learning' | 'gaming' | 'social' | 'analytics' | 'settings';

interface NavigationState {
    // Current active cluster
    activeCluster: ClusterId | null;

    // Cluster screen visibility
    showClusterScreen: boolean;

    // Breadcrumbs for navigation
    breadcrumbs: Array<{ label: string; path: string }>;

    // Sidebar state
    sidebarCollapsed: boolean;

    // Actions
    setActiveCluster: (cluster: ClusterId | null) => void;
    setShowClusterScreen: (show: boolean) => void;
    setBreadcrumbs: (breadcrumbs: Array<{ label: string; path: string }>) => void;
    toggleSidebar: () => void;
    setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useNavigationStore = create<NavigationState>()(
    persist(
        (set): NavigationState => ({
            activeCluster: null,
            showClusterScreen: false,
            breadcrumbs: [],
            sidebarCollapsed: false,

            setActiveCluster: (cluster: ClusterId | null) => set({ activeCluster: cluster }),
            setShowClusterScreen: (show: boolean) => set({ showClusterScreen: show }),
            setBreadcrumbs: (breadcrumbs: Array<{ label: string; path: string }>) => set({ breadcrumbs }),
            toggleSidebar: () => set((state: NavigationState) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
            setSidebarCollapsed: (collapsed: boolean) => set({ sidebarCollapsed: collapsed }),
        }),
        {
            name: 'navigation-storage',
        }
    )
);
