import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    reasoning?: string[];
    attachments?: string[]; // File URLs
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
}

interface AITutorState {
    conversations: Conversation[];
    activeConversationId: string | null;
    isStreaming: boolean;
    instructorMode: boolean;
    showReasoning: boolean;

    // Actions
    createConversation: (title?: string) => string;
    deleteConversation: (id: string) => void;
    setActiveConversation: (id: string) => void;
    addMessage: (conversationId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
    updateMessage: (conversationId: string, messageId: string, content: string) => void;
    toggleInstructorMode: () => void;
    toggleReasoning: () => void;
    setStreaming: (isStreaming: boolean) => void;
    getActiveConversation: () => Conversation | null;
    updateConversationTitle: (id: string, title: string) => void;
}

export const useAITutorStore = create<AITutorState>()(
    persist(
        (set, get): AITutorState => ({
            conversations: [],
            activeConversationId: null,
            isStreaming: false,
            instructorMode: false,
            showReasoning: false,

            createConversation: (title = 'New Conversation') => {
                const newConversation: Conversation = {
                    id: `conv-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    title,
                    messages: [],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };

                set((state: AITutorState) => ({
                    conversations: [newConversation, ...state.conversations],
                    activeConversationId: newConversation.id,
                }));

                return newConversation.id;
            },

            deleteConversation: (id: string) => {
                set((state: AITutorState) => {
                    const newConversations = state.conversations.filter(c => c.id !== id);
                    const newActiveId = state.activeConversationId === id
                        ? (newConversations[0]?.id || null)
                        : state.activeConversationId;

                    return {
                        conversations: newConversations,
                        activeConversationId: newActiveId,
                    };
                });
            },

            setActiveConversation: (id: string) => {
                set({ activeConversationId: id });
            },

            addMessage: (conversationId: string, message: Omit<Message, 'id' | 'timestamp'>) => {
                const newMessage: Message = {
                    ...message,
                    id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    timestamp: new Date(),
                };

                set((state: AITutorState) => ({
                    conversations: state.conversations.map(conv =>
                        conv.id === conversationId
                            ? {
                                ...conv,
                                messages: [...conv.messages, newMessage],
                                updatedAt: new Date(),
                            }
                            : conv
                    ),
                }));
            },

            updateMessage: (conversationId: string, messageId: string, content: string) => {
                set((state: AITutorState) => ({
                    conversations: state.conversations.map(conv =>
                        conv.id === conversationId
                            ? {
                                ...conv,
                                messages: conv.messages.map(msg =>
                                    msg.id === messageId ? { ...msg, content } : msg
                                ),
                            }
                            : conv
                    ),
                }));
            },

            toggleInstructorMode: () => {
                set((state: AITutorState) => ({ instructorMode: !state.instructorMode }));
            },

            toggleReasoning: () => {
                set((state: AITutorState) => ({ showReasoning: !state.showReasoning }));
            },

            setStreaming: (isStreaming: boolean) => {
                set({ isStreaming });
            },

            getActiveConversation: () => {
                const state = get();
                return state.conversations.find(c => c.id === state.activeConversationId) || null;
            },

            updateConversationTitle: (id: string, title: string) => {
                set((state: AITutorState) => ({
                    conversations: state.conversations.map(conv =>
                        conv.id === id ? { ...conv, title } : conv
                    ),
                }));
            },
        }),
        {
            name: 'ai-tutor-storage',
        }
    )
);
