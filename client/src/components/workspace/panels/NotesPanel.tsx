import { useState } from 'react';
import { Bold, Italic, List, Download, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotesPanel() {
    const [content, setContent] = useState('# My Notes\n\nStart writing your notes here...\n\n## Features\n- Markdown support\n- Auto-save\n- Export options');
    const [lastSaved, setLastSaved] = useState<Date>(new Date());

    const handleSave = () => {
        setLastSaved(new Date());
        // TODO: Implement actual save to backend
    };

    const handleExport = () => {
        const blob = new Blob([content], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'notes.md';
        a.click();
    };

    return (
        <div className="h-full flex flex-col">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 p-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                        title="Bold"
                    >
                        <Bold size={16} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                        title="Italic"
                    >
                        <Italic size={16} />
                    </Button>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                        title="List"
                    >
                        <List size={16} />
                    </Button>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                        Saved {lastSaved.toLocaleTimeString()}
                    </span>
                    <Button
                        onClick={handleSave}
                        size="sm"
                        className="h-9 px-4 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 font-bold uppercase tracking-wider"
                    >
                        <Save size={14} className="mr-2" />
                        Save
                    </Button>
                    <Button
                        onClick={handleExport}
                        variant="ghost"
                        size="sm"
                        className="h-9 w-9 rounded-lg hover:bg-white/10"
                    >
                        <Download size={16} />
                    </Button>
                </div>
            </div>

            {/* Editor */}
            <div className="flex-1 p-4 react-grid-ignore">
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full h-full bg-transparent border-none outline-none resize-none text-white font-mono text-sm leading-relaxed"
                    placeholder="Start writing your notes..."
                />
            </div>
        </div>
    );
}
