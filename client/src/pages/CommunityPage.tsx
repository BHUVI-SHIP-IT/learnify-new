import DashboardLayout from '@/components/layouts/DashboardLayout';

export default function CommunityPage() {
    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                        COMMUNITY <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">HUB</span>
                    </h1>
                    <p className="text-muted-foreground text-lg mb-8">Connect, collaborate, and learn together</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="cyber-glass p-8 rounded-[2rem] border-white/10">
                            <h3 className="text-2xl font-heading font-black mb-2">Forums</h3>
                            <p className="text-white/60">Coming soon...</p>
                        </div>
                        <div className="cyber-glass p-8 rounded-[2rem] border-white/10">
                            <h3 className="text-2xl font-heading font-black mb-2">Posts</h3>
                            <p className="text-white/60">Coming soon...</p>
                        </div>
                        <div className="cyber-glass p-8 rounded-[2rem] border-white/10">
                            <h3 className="text-2xl font-heading font-black mb-2">Groups</h3>
                            <p className="text-white/60">Coming soon...</p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
