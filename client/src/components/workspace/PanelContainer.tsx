import { motion } from 'framer-motion';
import { X, GripVertical } from 'lucide-react';
import { ReactNode } from 'react';

interface PanelContainerProps {
    id: string;
    title: string;
    onClose: () => void;
    children: ReactNode;
    className?: string;
}

export default function PanelContainer({ id, title, onClose, children, className = '' }: PanelContainerProps) {
    return (
        <div className={`h-full flex flex-col cyber-glass rounded-2xl border border-white/10 overflow-hidden ${className}`}>
            {/* Panel Header */}
            <div className="panel-drag-handle flex items-center justify-between px-4 py-3 bg-gradient-to-r from-white/5 to-transparent border-b border-white/10 cursor-move">
                <div className="flex items-center gap-2">
                    <GripVertical size={16} className="text-muted-foreground" />
                    <h3 className="font-heading font-bold text-sm uppercase tracking-wider">{title}</h3>
                </div>

                <button
                    onClick={onClose}
                    className="h-7 w-7 rounded-lg hover:bg-red-500/20 flex items-center justify-center transition-all group"
                >
                    <X size={16} className="text-muted-foreground group-hover:text-red-400" />
                </button>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-auto custom-scrollbar">
                {children}
            </div>
        </div>
    );
}
