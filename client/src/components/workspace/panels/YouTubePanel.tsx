import { useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function YouTubePanel() {
    const [videoUrl, setVideoUrl] = useState('');
    const [videoId, setVideoId] = useState('dQw4w9WgXcQ'); // Default video
    const [notes, setNotes] = useState<Array<{ time: string; note: string }>>([]);
    const [currentNote, setCurrentNote] = useState('');

    const extractVideoId = (url: string) => {
        const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/);
        return match ? match[1] : url;
    };

    const handleLoadVideo = () => {
        if (videoUrl) {
            const id = extractVideoId(videoUrl);
            setVideoId(id);
        }
    };

    const handleAddNote = () => {
        if (currentNote.trim()) {
            const time = new Date().toLocaleTimeString();
            setNotes([...notes, { time, note: currentNote }]);
            setCurrentNote('');
        }
    };

    return (
        <div className="h-full flex flex-col">
            {/* URL Input */}
            <div className="p-3 bg-white/5 border-b border-white/10">
                <div className="flex gap-2">
                    <Input
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="Paste YouTube URL..."
                        className="flex-1 h-10 bg-white/5 border-white/10"
                        onKeyDown={(e) => e.key === 'Enter' && handleLoadVideo()}
                    />
                    <Button
                        onClick={handleLoadVideo}
                        className="h-10 px-4 rounded-lg bg-primary text-black font-bold uppercase tracking-wider"
                    >
                        Load
                    </Button>
                </div>
            </div>

            {/* Video Player */}
            <div className="relative bg-black react-grid-ignore" style={{ paddingBottom: '56.25%' }}>
                <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                />
            </div>

            {/* Notes Section */}
            <div className="flex-1 flex flex-col p-3 bg-white/5 border-t border-white/10">
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2">Timestamp Notes</h4>

                <div className="flex gap-2 mb-3">
                    <Input
                        value={currentNote}
                        onChange={(e) => setCurrentNote(e.target.value)}
                        placeholder="Add a note..."
                        className="flex-1 h-9 bg-white/5 border-white/10 text-sm"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                    />
                    <Button
                        onClick={handleAddNote}
                        size="sm"
                        className="h-9 px-4 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 font-bold uppercase tracking-wider"
                    >
                        Add
                    </Button>
                </div>

                <div className="flex-1 overflow-auto custom-scrollbar space-y-2">
                    {notes.length === 0 ? (
                        <p className="text-xs text-muted-foreground text-center py-4">No notes yet</p>
                    ) : (
                        notes.map((note, index) => (
                            <div key={index} className="p-2 rounded-lg bg-white/5 border border-white/10">
                                <div className="text-xs text-primary font-bold mb-1">{note.time}</div>
                                <div className="text-sm text-white">{note.note}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
