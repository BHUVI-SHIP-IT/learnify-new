import { useRef, useState, useEffect } from 'react';
import { Eraser, Trash2, Download, Pencil, Undo, Redo, Square, Circle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WhiteboardPanel() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState(false);
    const [color, setColor] = useState('#ffffff');
    const [lineWidth, setLineWidth] = useState(2);
    const [tool, setTool] = useState<'pen' | 'eraser'>('pen');

    // Initialize canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set initial canvas size
        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (parent) {
                canvas.width = parent.clientWidth;
                canvas.height = parent.clientHeight;

                // Restore context settings after resize
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.strokeStyle = color;
                ctx.lineWidth = lineWidth;
            }
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        return () => window.removeEventListener('resize', resizeCanvas);
    }, []);

    // Update context when settings change
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.strokeStyle = tool === 'eraser' ? '#000000' : color;
        ctx.lineWidth = lineWidth;
        // For eraser, we might arguably want 'destination-out' but painting black on black bg is easier for simple dark mode
        // Actually, if bg is transparent/glass, eraser should probably use destination-out or clear.
        // Let's assume black background for the whiteboard content area for contrast.
    }, [color, lineWidth, tool]);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        setIsDrawing(true);
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const rect = canvas.getBoundingClientRect();
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.closePath();
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const downloadCanvas = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'whiteboard.png';
        link.href = url;
        link.click();
    };

    return (
        <div className="h-full flex flex-col bg-black/90">
            {/* Toolbar */}
            <div className="flex items-center justify-between p-3 bg-white/5 border-b border-white/10">
                <div className="flex items-center gap-2">
                    {/* Tools */}
                    <div className="flex items-center gap-1 bg-white/5 rounded-lg p-1">
                        <Button
                            onClick={() => { setTool('pen'); setColor('#ffffff'); }}
                            variant="ghost"
                            size="sm"
                            className={`h-8 w-8 rounded-md ${tool === 'pen' ? 'bg-primary/20 text-primary' : 'hover:bg-white/10'}`}
                            title="Pen"
                        >
                            <Pencil size={18} />
                        </Button>
                        <Button
                            onClick={() => setTool('eraser')}
                            variant="ghost"
                            size="sm"
                            className={`h-8 w-8 rounded-md ${tool === 'eraser' ? 'bg-primary/20 text-primary' : 'hover:bg-white/10'}`}
                            title="Eraser"
                        >
                            <Eraser size={18} />
                        </Button>
                    </div>

                    <div className="w-px h-6 bg-white/10 mx-1" />

                    {/* Colors */}
                    <div className="flex items-center gap-1">
                        {['#ffffff', '#ef4444', '#22c55e', '#3b82f6', '#eab308'].map((c) => (
                            <button
                                key={c}
                                onClick={() => { setColor(c); setTool('pen'); }}
                                className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${color === c && tool === 'pen' ? 'border-primary scale-110' : 'border-transparent'
                                    }`}
                                style={{ backgroundColor: c }}
                            />
                        ))}
                    </div>

                    <div className="w-px h-6 bg-white/10 mx-1" />

                    {/* Stroke Width */}
                    <input
                        type="range"
                        min="1"
                        max="20"
                        value={lineWidth}
                        onChange={(e) => setLineWidth(parseInt(e.target.value))}
                        className="w-20 accent-primary"
                        title="Stroke Width"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        onClick={clearCanvas}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 rounded-lg hover:bg-white/10 hover:text-red-400"
                        title="Clear Canvas"
                    >
                        <Trash2 size={18} />
                    </Button>
                    <Button
                        onClick={downloadCanvas}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 rounded-lg hover:bg-white/10"
                        title="Download"
                    >
                        <Download size={18} />
                    </Button>
                </div>
            </div>

            {/* Canvas Area */}
            <div className="flex-1 relative overflow-hidden cursor-crosshair react-grid-ignore">
                <canvas
                    ref={canvasRef}
                    onMouseDown={(e) => {
                        e.stopPropagation();
                        startDrawing(e);
                    }}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    className="block touch-none"
                />
            </div>
        </div>
    );
}
