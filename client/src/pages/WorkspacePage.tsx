import { useParams, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Code, FileText, Youtube, Terminal, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { useWorkspaceStore } from '@/stores/workspaceStore';
import { usePanelStore, PanelType } from '@/stores/panelStore';
import PanelContainer from '@/components/workspace/PanelContainer';
import CodeEditorPanel from '@/components/workspace/panels/CodeEditorPanel';
import NotesPanel from '@/components/workspace/panels/NotesPanel';
import YouTubePanel from '@/components/workspace/panels/YouTubePanel';
import TerminalPanel from '@/components/workspace/panels/TerminalPanel';
import WhiteboardPanel from '@/components/workspace/panels/WhiteboardPanel';
import PDFViewerPanel from '@/components/workspace/panels/PDFViewerPanel';
import { Responsive } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useState, useEffect } from 'react';

// Type for layout items
type LayoutItem = { i: string; x: number; y: number; w: number; h: number };

const panelComponents: Record<PanelType, React.ComponentType> = {
    'code-editor': CodeEditorPanel,
    'notes': NotesPanel,
    'youtube': YouTubePanel,
    'terminal': TerminalPanel,
    'whiteboard': WhiteboardPanel,
    'pdf': PDFViewerPanel,
    'ai-tutor': () => <div className="p-4 text-center text-muted-foreground">AI Tutor panel coming soon...</div>,
    'docs': () => <div className="p-4 text-center text-muted-foreground">Documentation panel coming soon...</div>,
};

const panelTypes = [
    { id: 'code-editor' as PanelType, name: 'Code Editor', icon: Code },
    { id: 'notes' as PanelType, name: 'Notes', icon: FileText },
    { id: 'whiteboard' as PanelType, name: 'Whiteboard', icon: LayoutGrid },
    { id: 'youtube' as PanelType, name: 'YouTube', icon: Youtube },
    { id: 'pdf' as PanelType, name: 'PDF Viewer', icon: ArrowLeft },
    { id: 'terminal' as PanelType, name: 'Terminal', icon: Terminal },
];

export default function WorkspacePage() {
    const { id } = useParams<{ id: string }>();
    const [, setLocation] = useLocation();
    const { workspaces } = useWorkspaceStore();
    const { getPanels, addPanel, removePanel, updateLayout } = usePanelStore();
    const [containerWidth, setContainerWidth] = useState(1200);

    // Track container width for responsive grid
    useEffect(() => {
        const updateWidth = () => {
            const container = document.querySelector('.grid-container');
            if (container) {
                setContainerWidth(container.clientWidth);
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    const workspace = workspaces.find(w => w.id === id);
    const panels = getPanels(id || '');

    if (!workspace) {
        return (
            <DashboardLayout>
                <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                    <div className="max-w-7xl mx-auto text-center py-20">
                        <h1 className="text-4xl font-heading font-black mb-4">Workspace Not Found</h1>
                        <p className="text-muted-foreground mb-8">This workspace doesn't exist or has been deleted.</p>
                        <Button onClick={() => setLocation('/dashboard')} className="bg-primary text-black">
                            <ArrowLeft size={20} className="mr-2" />
                            Back to Dashboard
                        </Button>
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    const handleAddPanel = (type: PanelType) => {
        if (id) {
            addPanel(id, type);
        }
    };

    const handleRemovePanel = (panelId: string) => {
        if (id) {
            removePanel(id, panelId);
        }
    };

    const handleLayoutChange = (layout: any) => {
        if (id && Array.isArray(layout)) {
            // Map layout to store format
            const storeLayout = layout.map((l: any) => ({
                i: l.i,
                x: l.x,
                y: l.y,
                w: l.w,
                h: l.h
            }));
            updateLayout(id, storeLayout);
        }
    };

    const layouts = {
        lg: panels.map(p => ({ i: p.id, x: p.x, y: p.y, w: p.w, h: p.h })),
    };

    return (
        <DashboardLayout>
            <div className="h-screen flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/40">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            onClick={() => setLocation('/dashboard')}
                            className="h-12 w-12 rounded-xl hover:bg-white/10"
                        >
                            <ArrowLeft size={24} />
                        </Button>
                        <div>
                            <h1 className="text-3xl font-heading font-black tracking-tight">
                                {workspace.name}
                            </h1>
                            <p className="text-muted-foreground capitalize text-sm">
                                {workspace.type.replace('-', ' ')} Workspace • {panels.length} panels
                            </p>
                        </div>
                    </div>

                    {/* Add Panel Dropdown */}
                    <div className="flex items-center gap-2">
                        {panelTypes.map((type) => (
                            <Button
                                key={type.id}
                                onClick={() => handleAddPanel(type.id)}
                                variant="ghost"
                                className="h-10 px-4 rounded-xl hover:bg-white/10 font-bold uppercase tracking-wider text-xs"
                            >
                                <type.icon size={16} className="mr-2" />
                                {type.name}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* Grid Layout */}
                <div className="flex-1 overflow-auto custom-scrollbar p-6">
                    {panels.length === 0 ? (
                        <div className="h-full flex items-center justify-center">
                            <div className="text-center max-w-md">
                                <motion.div
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6"
                                >
                                    <LayoutGrid size={40} className="text-white" />
                                </motion.div>

                                <h2 className="text-3xl font-heading font-black mb-4">
                                    Add Your First Panel
                                </h2>
                                <p className="text-muted-foreground text-lg mb-8">
                                    Click on a panel type above to add it to your workspace
                                </p>

                                <div className="grid grid-cols-2 gap-3">
                                    {panelTypes.map((type) => (
                                        <button
                                            key={type.id}
                                            onClick={() => handleAddPanel(type.id)}
                                            className="p-4 rounded-xl bg-white/5 border-2 border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all"
                                        >
                                            <type.icon size={24} className="mx-auto mb-2 text-primary" />
                                            <div className="text-sm font-bold">{type.name}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="grid-container">
                            <Responsive
                                className="layout"
                                layouts={layouts}
                                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                                cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                                rowHeight={100}
                                width={containerWidth}
                                onLayoutChange={handleLayoutChange}
                            >
                                {panels.map((panel) => {
                                    const PanelComponent = panelComponents[panel.type];

                                    return (
                                        <div key={panel.id}>
                                            <PanelContainer
                                                id={panel.id}
                                                title={panel.title}
                                                onClose={() => handleRemovePanel(panel.id)}
                                            >
                                                <PanelComponent />
                                            </PanelContainer>
                                        </div>
                                    );
                                })}
                            </Responsive>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
