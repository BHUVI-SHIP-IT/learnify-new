import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Lightbulb } from 'lucide-react';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import ConversationHistory from '@/components/ai-tutor/ConversationHistory';
import ChatMessage from '@/components/ai-tutor/ChatMessage';
import ChatInput from '@/components/ai-tutor/ChatInput';
import InstructorModeToggle from '@/components/ai-tutor/InstructorModeToggle';
import ReasoningDrawer from '@/components/ai-tutor/ReasoningDrawer';
import { useAITutorStore } from '@/stores/aiTutorStore';
import { simulateStreamingResponse, generateConversationTitle } from '@/lib/mockAI';

export default function AITutorPage() {
    const {
        conversations,
        activeConversationId,
        createConversation,
        addMessage,
        updateMessage,
        setStreaming,
        isStreaming,
        getActiveConversation,
        updateConversationTitle,
    } = useAITutorStore();

    const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const activeConversation = getActiveConversation();

    // Create initial conversation if none exists
    useEffect(() => {
        if (conversations.length === 0) {
            createConversation('New Conversation');
        }
    }, []);

    // Scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [activeConversation?.messages]);

    const handleSendMessage = async (content: string, files?: File[]) => {
        if (!activeConversationId) {
            const newConvId = createConversation();
            // Add user message to new conversation
            addMessage(newConvId, {
                role: 'user',
                content,
                attachments: files?.map(f => f.name),
            });

            // Update title based on first message
            const title = generateConversationTitle(content);
            updateConversationTitle(newConvId, title);

            // Generate AI response
            await generateAIResponse(newConvId, content);
        } else {
            // Add user message
            addMessage(activeConversationId, {
                role: 'user',
                content,
                attachments: files?.map(f => f.name),
            });

            // Update title if this is the first message
            if (activeConversation?.messages.length === 0) {
                const title = generateConversationTitle(content);
                updateConversationTitle(activeConversationId, title);
            }

            // Generate AI response
            await generateAIResponse(activeConversationId, content);
        }
    };

    const generateAIResponse = async (conversationId: string, userMessage: string) => {
        setStreaming(true);

        // Add empty AI message
        addMessage(conversationId, {
            role: 'assistant',
            content: '',
        });

        // Wait a tick for the store to update, then get the fresh conversation
        await new Promise(resolve => setTimeout(resolve, 0));

        const conv = getActiveConversation();
        const lastMessage = conv?.messages[conv.messages.length - 1];
        if (!lastMessage) {
            setStreaming(false);
            return;
        }

        setStreamingMessageId(lastMessage.id);

        // Stream the response
        let fullResponse = '';
        try {
            for await (const chunk of simulateStreamingResponse(userMessage)) {
                fullResponse += chunk;
                updateMessage(conversationId, lastMessage.id, fullResponse);
            }
        } catch (error) {
            console.error('Error streaming response:', error);
        } finally {
            setStreaming(false);
            setStreamingMessageId(null);
        }
    };

    const handleRegenerate = async () => {
        if (!activeConversation || activeConversation.messages.length < 2) return;

        const lastUserMessage = [...activeConversation.messages]
            .reverse()
            .find(m => m.role === 'user');

        if (lastUserMessage && activeConversationId) {
            // Remove last AI message
            const updatedMessages = activeConversation.messages.slice(0, -1);
            // This would require a new store method, for now just regenerate
            await generateAIResponse(activeConversationId, lastUserMessage.content);
        }
    };

    return (
        <DashboardLayout>
            <div className="min-h-screen flex overflow-hidden">
                {/* Conversation History Sidebar */}
                <div className="w-80 flex-shrink-0">
                    <ConversationHistory />
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="p-6 border-b border-white/10 bg-black/40">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                <Brain size={24} className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-heading font-black tracking-tight">
                                    AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">TUTOR</span>
                                </h1>
                                <p className="text-sm text-muted-foreground">Powered by Gemini Pro</p>
                            </div>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
                        {!activeConversation || activeConversation.messages.length === 0 ? (
                            <div className="h-full flex items-center justify-center">
                                <div className="text-center max-w-md">
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="h-20 w-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-6"
                                    >
                                        <Lightbulb size={40} className="text-white" />
                                    </motion.div>
                                    <h2 className="text-3xl font-heading font-black mb-4">
                                        Start Learning
                                    </h2>
                                    <p className="text-muted-foreground mb-6">
                                        Ask me anything! I can help you with programming, math, science, or any topic you want to learn.
                                    </p>
                                    <div className="flex flex-wrap gap-2 justify-center">
                                        {['Explain React Hooks', 'Python basics', 'JavaScript arrays', 'Machine Learning'].map((suggestion) => (
                                            <button
                                                key={suggestion}
                                                onClick={() => handleSendMessage(suggestion)}
                                                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all text-sm"
                                            >
                                                {suggestion}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="max-w-4xl mx-auto">
                                {activeConversation.messages.map((message) => (
                                    <ChatMessage
                                        key={message.id}
                                        message={message}
                                        onRegenerate={
                                            message.role === 'assistant' &&
                                                message.id === activeConversation.messages[activeConversation.messages.length - 1]?.id
                                                ? handleRegenerate
                                                : undefined
                                        }
                                    />
                                ))}
                                {isStreaming && streamingMessageId && (
                                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                                        <motion.div
                                            animate={{ opacity: [0.5, 1, 0.5] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        >
                                            ▮
                                        </motion.div>
                                        <span>AI is thinking...</span>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        )}
                    </div>

                    {/* Input Area */}
                    <div className="p-6 border-t border-white/10 bg-black/40">
                        <div className="max-w-4xl mx-auto">
                            <ChatInput
                                onSend={handleSendMessage}
                                disabled={isStreaming}
                                placeholder={isStreaming ? 'AI is responding...' : 'Ask me anything...'}
                            />
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Instructor Mode */}
                <div className="w-80 flex-shrink-0 p-6 border-l border-white/10 bg-black/40 overflow-y-auto custom-scrollbar">
                    <InstructorModeToggle />
                </div>
            </div>
        </DashboardLayout>
    );
}
