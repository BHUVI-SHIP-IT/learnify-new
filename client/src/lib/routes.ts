// Route constants and helpers for Learnify application

export const ROUTES = {
    // Public routes
    HOME: '/',
    LOGIN: '/',
    SIGNUP: '/signup',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',

    // Dashboard
    DASHBOARD: '/dashboard',

    // Learning
    AI_TUTOR: '/ai-tutor',
    ROADMAPS: '/roadmaps',
    COURSES: '/courses',

    // Workspace
    WORKSPACE: '/workspace/:id',
    WORKSPACES: '/workspaces',

    // Study Tools
    FOCUS_ROOM: '/focus-room',
    STUDY_PLANNER: '/planner',
    TASK_MANAGER: '/tasks',

    // Gamification
    LEADERBOARD: '/leaderboard',
    GAME_HUB: '/games',
    ACHIEVEMENTS: '/achievements',

    // Accessibility
    SIGN_LANGUAGE: '/sign-language',
    ACCESSIBILITY: '/accessibility',

    // Community
    COMMUNITY: '/community',
    FORUMS: '/community/forums',
    POSTS: '/community/posts',
    GROUPS: '/community/groups',

    // Analytics
    ANALYTICS: '/analytics',
    ACTIVITY_LOG: '/analytics/activity',

    // Specialized Modules
    KNOWLEDGE_ORBIT: '/knowledge-orbit',
    STUDY_VR: '/study-vr',
    MATH_HUB: '/math-hub',

    // Opportunities
    OPPORTUNITIES: '/opportunities',
    SCHOLARSHIPS: '/opportunities/scholarships',
    INTERNSHIPS: '/opportunities/internships',

    // Wellness
    WELLNESS: '/wellness',

    // Settings
    PROFILE: '/profile',
    SETTINGS: '/settings',
    SECURITY: '/settings/security',

    // Error pages
    NOT_FOUND: '/404',
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = typeof ROUTES[RouteKey];

// Helper to generate workspace route
export const getWorkspaceRoute = (id: string) => `/workspace/${id}`;

// Helper to check if route is protected (requires authentication)
export const isProtectedRoute = (path: string): boolean => {
    const publicRoutes: string[] = [
        ROUTES.HOME,
        ROUTES.LOGIN,
        ROUTES.SIGNUP,
        ROUTES.FORGOT_PASSWORD,
        ROUTES.RESET_PASSWORD,
    ];

    return !publicRoutes.includes(path);
};

// Navigation clusters for feature organization
export const NAVIGATION_CLUSTERS = {
    LEARNING: {
        id: 'learning',
        name: 'Learning',
        icon: '🎓',
        routes: [
            ROUTES.AI_TUTOR,
            ROUTES.ROADMAPS,
            ROUTES.COURSES,
        ],
    },
    GAMING: {
        id: 'gaming',
        name: 'Gaming',
        icon: '🎮',
        routes: [
            ROUTES.GAME_HUB,
            ROUTES.LEADERBOARD,
            ROUTES.ACHIEVEMENTS,
        ],
    },
    SOCIAL: {
        id: 'social',
        name: 'Social',
        icon: '🤝',
        routes: [
            ROUTES.COMMUNITY,
            ROUTES.FORUMS,
            ROUTES.GROUPS,
        ],
    },
    ANALYTICS: {
        id: 'analytics',
        name: 'Analytics',
        icon: '📊',
        routes: [
            ROUTES.ANALYTICS,
            ROUTES.ACTIVITY_LOG,
        ],
    },
    SETTINGS: {
        id: 'settings',
        name: 'Settings',
        icon: '⚙️',
        routes: [
            ROUTES.PROFILE,
            ROUTES.SETTINGS,
            ROUTES.ACCESSIBILITY,
        ],
    },
} as const;
