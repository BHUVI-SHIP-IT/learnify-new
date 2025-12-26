import { motion } from 'framer-motion';
import { Plus, Search, Trash2, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAITutorStore } from '@/stores/aiTutorStore';
import { useState } from 'react';

export default function ConversationHistory() {
    const [searchQuery, setSearchQuery] = useState('');
    const {
        conversations,
        activeConversationId,
        createConversation,
        deleteConversation,
        setActiveConversation,
    } = useAITutorStore();

    const filteredConversations = conversations.filter(conv =>
        conv.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleNewChat = () => {
        createConversation();
    };

    const handleDelete = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        if (confirm('Delete this conversation?')) {
            deleteConversation(id);
        }
    };

    const formatDate = (date: Date) => {
        const now = new Date();
        const conversationDate = new Date(date);
        const diffMs = now.getTime() - conversationDate.getTime();
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffHours < 1) return 'Just now';
        if (diffHours < 24) return `${diffHours} hours ago`;
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return conversationDate.toLocaleDateString();
    };

    return (
        <div className="h-full flex flex-col bg-black/40 border-r border-white/10">
            {/* Header */}
            <div className="p-6 border-b border-white/10">
                <Button
                    onClick={handleNewChat}
                    className="w-full h-12 rounded-xl bg-primary text-black hover:scale-105 active:scale-95 transition-all font-bold uppercase tracking-wider"
                >
                    <Plus size={20} className="mr-2" />
                    New Chat
                </Button>
            </div>

            {/* Search */}
            <div className="p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search conversations..."
                        className="pl-10 bg-white/5 border-white/10 h-10 rounded-xl"
                    />
                </div>
            </div>

            {/* Conversations List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-4">
                {filteredConversations.length === 0 ? (
                    <div className="text-center py-12">
                        <MessageSquare size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                        <p className="text-muted-foreground text-sm">
                            {searchQuery ? 'No conversations found' : 'No conversations yet'}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {filteredConversations.map((conv, index) => {
                            const isActive = conv.id === activeConversationId;
                            const preview = conv.messages[0]?.content.slice(0, 60) || 'New conversation';

                            return (
                                <motion.button
                                    key={conv.id}
                                    onClick={() => setActiveConversation(conv.id)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`w-full text-left p-4 rounded-xl transition-all group relative ${isActive
                                            ? 'bg-primary/10 border-2 border-primary shadow-[0_0_20px_rgba(132,204,22,0.2)]'
                                            : 'bg-white/5 border-2 border-transparent hover:border-white/20 hover:bg-white/10'
                                        }`}
                                >
                                    {/* Active Indicator */}
                                    {isActive && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-xl" />
                                    )}

                                    <div className="flex items-start justify-between gap-2 mb-2">
                                        <h4 className={`font-bold text-sm line-clamp-1 ${isActive ? 'text-primary' : 'text-white'
                                            }`}>
                                            {conv.title}
                                        </h4>

                                        <button
                                            onClick={(e) => handleDelete(e, conv.id)}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <Trash2 size={14} className="text-red-400 hover:text-red-300" />
                                        </button>
                                    </div>

                                    <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                                        {preview}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground">
                                            {formatDate(conv.updatedAt)}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {conv.messages.length} messages
                                        </span>
                                    </div>
                                </motion.button>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
