import DashboardLayout from '@/components/layouts/DashboardLayout';

export default function SettingsPage() {
    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-5xl font-heading font-black tracking-tighter mb-4">
                        SETTINGS
                    </h1>
                    <p className="text-muted-foreground text-lg mb-8">Customize your Learnify experience</p>

                    <div className="cyber-glass p-10 rounded-[3rem] border-white/10">
                        <p className="text-white/60 text-center py-20">Settings panel coming soon...</p>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
