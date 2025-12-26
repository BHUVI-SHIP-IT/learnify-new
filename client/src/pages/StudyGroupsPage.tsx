import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, MessageCircle, Video, Calendar, Settings, UserPlus, Search, Crown, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import DashboardLayout from '@/components/layouts/DashboardLayout';

interface StudyGroup {
    id: string;
    name: string;
    description: string;
    subject: string;
    members: number;
    maxMembers: number;
    avatar?: string;
    isOwner: boolean;
    lastActivity: string;
    upcomingSession?: {
        title: string;
        date: string;
    };
}

interface GroupMember {
    id: string;
    name: string;
    avatar?: string;
    role: 'owner' | 'admin' | 'member';
    joinedDate: string;
    contributions: number;
}

const mockGroups: StudyGroup[] = [
    {
        id: '1',
        name: 'Advanced Calculus Study Group',
        description: 'Preparing for final exams together',
        subject: 'Mathematics',
        members: 8,
        maxMembers: 15,
        isOwner: true,
        lastActivity: '2 hours ago',
        upcomingSession: {
            title: 'Integration Techniques Review',
            date: '2025-12-26T18:00:00',
        },
    },
    {
        id: '2',
        name: 'React Developers Circle',
        description: 'Learning React and building projects',
        subject: 'Computer Science',
        members: 12,
        maxMembers: 20,
        isOwner: false,
        lastActivity: '1 day ago',
    },
    {
        id: '3',
        name: 'Physics Problem Solvers',
        description: 'Tackling challenging physics problems',
        subject: 'Physics',
        members: 6,
        maxMembers: 10,
        isOwner: false,
        lastActivity: '3 hours ago',
        upcomingSession: {
            title: 'Quantum Mechanics Discussion',
            date: '2025-12-27T16:00:00',
        },
    },
];

const mockMembers: GroupMember[] = [
    { id: '1', name: 'You', role: 'owner', joinedDate: '2025-11-01', contributions: 45 },
    { id: '2', name: 'Alice Johnson', role: 'admin', joinedDate: '2025-11-05', contributions: 38 },
    { id: '3', name: 'Bob Smith', role: 'member', joinedDate: '2025-11-10', contributions: 22 },
    { id: '4', name: 'Carol White', role: 'member', joinedDate: '2025-11-15', contributions: 31 },
    { id: '5', name: 'David Brown', role: 'member', joinedDate: '2025-11-20', contributions: 18 },
];

export default function StudyGroupsPage() {
    const [selectedGroup, setSelectedGroup] = useState<StudyGroup | null>(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const getRoleIcon = (role: GroupMember['role']) => {
        switch (role) {
            case 'owner':
                return <Crown size={14} className="text-yellow-400" />;
            case 'admin':
                return <Shield size={14} className="text-blue-400" />;
            default:
                return null;
        }
    };

    const getRoleColor = (role: GroupMember['role']) => {
        switch (role) {
            case 'owner':
                return 'text-yellow-400';
            case 'admin':
                return 'text-blue-400';
            default:
                return 'text-muted-foreground';
        }
    };

    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-hidden flex flex-col">
                <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                                Study <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Groups</span>
                            </h1>
                            <p className="text-muted-foreground text-lg">Collaborate and learn together</p>
                        </div>

                        <Button
                            onClick={() => setShowCreateModal(true)}
                            className="h-14 px-8 rounded-2xl bg-gradient-to-r from-primary to-accent text-black font-bold uppercase tracking-wider"
                        >
                            <Plus size={20} className="mr-2" />
                            Create Group
                        </Button>
                    </div>

                    {/* Search */}
                    <div className="mb-6">
                        <div className="relative">
                            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search study groups..."
                                className="h-14 pl-12 bg-white/5 border-white/10 rounded-2xl"
                            />
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
                        {/* Groups List */}
                        <div className="lg:col-span-1 overflow-y-auto custom-scrollbar space-y-4">
                            {mockGroups.map((group) => (
                                <motion.div
                                    key={group.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    onClick={() => setSelectedGroup(group)}
                                    className={`cyber-glass p-5 rounded-2xl border-2 cursor-pointer transition-all ${selectedGroup?.id === group.id
                                            ? 'border-primary bg-primary/10'
                                            : 'border-white/10 hover:border-white/20'
                                        }`}
                                >
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                                            <Users size={24} className="text-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-heading font-bold text-lg mb-1 truncate">
                                                {group.name}
                                            </h3>
                                            <p className="text-xs text-muted-foreground truncate">
                                                {group.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-xs">
                                        <span className="text-primary font-bold">{group.subject}</span>
                                        <span className="text-muted-foreground">
                                            {group.members}/{group.maxMembers} members
                                        </span>
                                    </div>

                                    {group.upcomingSession && (
                                        <div className="mt-3 pt-3 border-t border-white/10">
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Calendar size={12} />
                                                <span className="truncate">{group.upcomingSession.title}</span>
                                            </div>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Group Details */}
                        <div className="lg:col-span-2 overflow-y-auto custom-scrollbar">
                            {selectedGroup ? (
                                <div className="space-y-6">
                                    {/* Group Info */}
                                    <div className="cyber-glass p-8 rounded-2xl border border-white/10">
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex items-start gap-4">
                                                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                                                    <Users size={32} className="text-white" />
                                                </div>
                                                <div>
                                                    <h2 className="text-3xl font-heading font-black mb-2">
                                                        {selectedGroup.name}
                                                    </h2>
                                                    <p className="text-muted-foreground">{selectedGroup.description}</p>
                                                    <div className="flex items-center gap-4 mt-3 text-sm">
                                                        <span className="text-primary font-bold">{selectedGroup.subject}</span>
                                                        <span className="text-muted-foreground">
                                                            {selectedGroup.members}/{selectedGroup.maxMembers} members
                                                        </span>
                                                        <span className="text-muted-foreground">
                                                            Active {selectedGroup.lastActivity}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {selectedGroup.isOwner && (
                                                <Button variant="ghost" size="sm" className="h-10 w-10 rounded-xl hover:bg-white/10">
                                                    <Settings size={20} />
                                                </Button>
                                            )}
                                        </div>

                                        {/* Quick Actions */}
                                        <div className="grid grid-cols-3 gap-3">
                                            <Button className="h-12 rounded-xl bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider text-xs">
                                                <MessageCircle size={16} className="mr-2" />
                                                Chat
                                            </Button>
                                            <Button className="h-12 rounded-xl bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider text-xs">
                                                <Video size={16} className="mr-2" />
                                                Video Call
                                            </Button>
                                            <Button className="h-12 rounded-xl bg-white/5 hover:bg-white/10 font-bold uppercase tracking-wider text-xs">
                                                <Calendar size={16} className="mr-2" />
                                                Schedule
                                            </Button>
                                        </div>
                                    </div>

                                    {/* Upcoming Session */}
                                    {selectedGroup.upcomingSession && (
                                        <div className="cyber-glass p-6 rounded-2xl border-2 border-primary/30 bg-primary/5">
                                            <div className="flex items-center gap-3 mb-3">
                                                <Calendar size={20} className="text-primary" />
                                                <h3 className="font-heading font-bold text-lg">Upcoming Session</h3>
                                            </div>
                                            <p className="text-xl font-bold mb-2">{selectedGroup.upcomingSession.title}</p>
                                            <p className="text-muted-foreground">
                                                {new Date(selectedGroup.upcomingSession.date).toLocaleString()}
                                            </p>
                                            <Button className="mt-4 h-10 px-6 rounded-xl bg-primary text-black font-bold uppercase tracking-wider">
                                                Join Session
                                            </Button>
                                        </div>
                                    )}

                                    {/* Members */}
                                    <div className="cyber-glass p-6 rounded-2xl border border-white/10">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="font-heading font-bold text-xl">
                                                Members ({mockMembers.length})
                                            </h3>
                                            {selectedGroup.isOwner && (
                                                <Button size="sm" className="h-9 px-4 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 font-bold uppercase tracking-wider text-xs">
                                                    <UserPlus size={16} className="mr-2" />
                                                    Invite
                                                </Button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            {mockMembers.map((member) => (
                                                <div
                                                    key={member.id}
                                                    className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <Avatar className="h-10 w-10">
                                                            <AvatarImage src={member.avatar} />
                                                            <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-bold">
                                                                {member.name.charAt(0)}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-bold">{member.name}</span>
                                                                {getRoleIcon(member.role)}
                                                            </div>
                                                            <span className={`text-xs ${getRoleColor(member.role)}`}>
                                                                {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="text-right">
                                                        <div className="text-sm font-bold text-primary">
                                                            {member.contributions} contributions
                                                        </div>
                                                        <div className="text-xs text-muted-foreground">
                                                            Joined {new Date(member.joinedDate).toLocaleDateString()}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center">
                                    <div className="text-center">
                                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6">
                                            <Users size={40} className="text-white" />
                                        </div>
                                        <h3 className="text-2xl font-heading font-black mb-2">Select a Study Group</h3>
                                        <p className="text-muted-foreground">
                                            Choose a group from the list to view details and interact with members
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
