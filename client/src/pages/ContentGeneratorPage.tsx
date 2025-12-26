import DashboardLayout from '@/components/layouts/DashboardLayout';
import AdaptiveContentGenerator from '@/components/ai-tutor/AdaptiveContentGenerator';

export default function ContentGeneratorPage() {
    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto">
                    <AdaptiveContentGenerator />
                </div>
            </div>
        </DashboardLayout>
    );
}
