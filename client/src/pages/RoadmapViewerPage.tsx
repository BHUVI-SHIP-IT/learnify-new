import DashboardLayout from '@/components/layouts/DashboardLayout';
import SmartRoadmapViewer from '@/components/ai-tutor/SmartRoadmapViewer';

export default function RoadmapViewerPage() {
    return (
        <DashboardLayout>
            <div className="p-8 lg:p-12 h-screen overflow-y-auto custom-scrollbar">
                <div className="max-w-4xl mx-auto">
                    <SmartRoadmapViewer />
                </div>
            </div>
        </DashboardLayout>
    );
}
