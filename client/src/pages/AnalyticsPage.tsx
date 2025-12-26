import DashboardLayout from '@/components/layouts/DashboardLayout';

export default function AnalyticsPage() {
    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                        ANALYTICS <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">DASHBOARD</span>
                    </h1>
                    <p className="text-muted-foreground text-lg mb-8">Track your learning performance and insights</p>

                    <div className="cyber-glass p-10 rounded-[3rem] border-white/10">
                        <p className="text-white/60 text-center py-20">Analytics dashboard coming soon...</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
