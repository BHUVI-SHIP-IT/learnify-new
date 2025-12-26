import { motion } from 'framer-motion';
import { Copy, RefreshCw, ThumbsUp, ThumbsDown, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Message } from '@/stores/aiTutorStore';
import { useState } from 'react';

interface ChatMessageProps {
    message: Message;
    onRegenerate?: () => void;
}

export default function ChatMessage({ message, onRegenerate }: ChatMessageProps) {
    const [copied, setCopied] = useState(false);
    const [reaction, setReaction] = useState<'up' | 'down' | null>(null);

    const isUser = message.role === 'user';

    const handleCopy = () => {
        navigator.clipboard.writeText(message.content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleReaction = (type: 'up' | 'down') => {
        setReaction(reaction === type ? null : type);
    };

    const formatTime = (date: Date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 mb-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
        >
            {/* Avatar */}
            <div className={`flex-shrink-0 h-10 w-10 rounded-xl flex items-center justify-center ${isUser
                    ? 'bg-gradient-to-br from-primary to-accent'
                    : 'bg-gradient-to-br from-purple-500 to-pink-500 animate-pulse-slow'
                }`}>
                {isUser ? (
                    <User size={20} className="text-white" />
                ) : (
                    <Sparkles size={20} className="text-white" />
                )}
            </div>

            {/* Message Content */}
            <div className={`flex-1 max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`cyber-glass p-5 rounded-2xl border ${isUser
                        ? 'border-primary/20 bg-primary/5'
                        : 'border-white/10'
                    }`}>
                    {/* Message Text */}
                    <div className="prose prose-invert max-w-none">
                        <p className="text-white leading-relaxed whitespace-pre-wrap">{message.content}</p>
                    </div>

                    {/* Code blocks would be rendered here with syntax highlighting */}
                    {/* For now, simple text rendering */}
                </div>

                {/* Metadata & Actions */}
                <div className={`flex items-center gap-3 mt-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className="text-xs text-muted-foreground">
                        {formatTime(message.timestamp)}
                    </span>

                    {!isUser && (
                        <div className="flex items-center gap-2">
                            {/* Copy Button */}
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleCopy}
                                className="h-7 px-2 rounded-lg hover:bg-white/10"
                            >
                                <Copy size={14} className="mr-1" />
                                <span className="text-xs">{copied ? 'Copied!' : 'Copy'}</span>
                            </Button>

                            {/* Regenerate Button */}
                            {onRegenerate && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={onRegenerate}
                                    className="h-7 px-2 rounded-lg hover:bg-white/10"
                                >
                                    <RefreshCw size={14} className="mr-1" />
                                    <span className="text-xs">Regenerate</span>
                                </Button>
                            )}

                            {/* Reactions */}
                            <div className="flex gap-1">
                                <button
                                    onClick={() => handleReaction('up')}
                                    className={`h-7 w-7 rounded-lg flex items-center justify-center transition-all ${reaction === 'up'
                                            ? 'bg-green-500/20 text-green-400'
                                            : 'hover:bg-white/10 text-muted-foreground'
                                        }`}
                                >
                                    <ThumbsUp size={14} />
                                </button>
                                <button
                                    onClick={() => handleReaction('down')}
                                    className={`h-7 w-7 rounded-lg flex items-center justify-center transition-all ${reaction === 'down'
                                            ? 'bg-red-500/20 text-red-400'
                                            : 'hover:bg-white/10 text-muted-foreground'
                                        }`}
                                >
                                    <ThumbsDown size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
