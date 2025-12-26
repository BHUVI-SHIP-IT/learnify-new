import { useState, useRef, KeyboardEvent } from 'react';
import { Send, Paperclip, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface ChatInputProps {
    onSend: (message: string, files?: File[]) => void;
    disabled?: boolean;
    placeholder?: string;
}

export default function ChatInput({ onSend, disabled = false, placeholder = "Ask me anything..." }: ChatInputProps) {
    const [message, setMessage] = useState('');
    const [files, setFiles] = useState<File[]>([]);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSend = () => {
        if (message.trim() || files.length > 0) {
            onSend(message.trim(), files);
            setMessage('');
            setFiles([]);
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto';
            }
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setMessage(e.target.value);

        // Auto-resize textarea
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles(Array.from(e.target.files));
        }
    };

    const removeFile = (index: number) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    const tokenCount = message.length; // Simplified token count
    const maxTokens = 4000;

    return (
        <div className="cyber-glass border border-white/10 rounded-[2rem] p-4">
            {/* File Attachments */}
            {files.length > 0 && (
                <div className="flex gap-2 mb-3 flex-wrap">
                    {files.map((file, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10"
                        >
                            <Paperclip size={14} className="text-primary" />
                            <span className="text-xs text-white">{file.name}</span>
                            <button
                                onClick={() => removeFile(index)}
                                className="text-muted-foreground hover:text-red-400 transition-colors"
                            >
                                ×
                            </button>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Input Area */}
            <div className="flex items-end gap-3">
                {/* Action Buttons */}
                <div className="flex gap-2 pb-2">
                    <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={handleFileSelect}
                        accept=".pdf,.png,.jpg,.jpeg,.webp,.js,.py,.java,.txt"
                    />

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-10 w-10 rounded-xl hover:bg-white/10"
                        disabled={disabled}
                    >
                        <Paperclip size={20} className="text-muted-foreground" />
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-xl hover:bg-white/10"
                        disabled={disabled}
                    >
                        <Mic size={20} className="text-muted-foreground" />
                    </Button>
                </div>

                {/* Textarea */}
                <div className="flex-1 relative">
                    <textarea
                        ref={textareaRef}
                        value={message}
                        onChange={handleTextareaChange}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        disabled={disabled}
                        className="w-full bg-transparent border-none outline-none resize-none text-white placeholder:text-muted-foreground min-h-[40px] max-h-[200px] py-2"
                        rows={1}
                    />

                    {/* Token Counter */}
                    <div className="absolute bottom-0 right-0 text-xs text-muted-foreground">
                        {tokenCount}/{maxTokens}
                    </div>
                </div>

                {/* Send Button */}
                <Button
                    onClick={handleSend}
                    disabled={disabled || (!message.trim() && files.length === 0)}
                    className="h-12 w-12 rounded-xl bg-primary text-black hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                >
                    <Send size={20} />
                </Button>
            </div>

            {/* Hint */}
            <div className="mt-3 text-xs text-muted-foreground text-center">
                Press <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10">Ctrl</kbd> + <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10">Enter</kbd> to send
            </div>
        </div>
    );
}
