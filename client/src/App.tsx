import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import AITutorPage from "@/pages/AITutorPage";
import CommunityPage from "@/pages/CommunityPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import AchievementsPage from "@/pages/AchievementsPage";
import SettingsPage from "@/pages/SettingsPage";
import WorkspacePage from "@/pages/WorkspacePage";
import ContentGeneratorPage from "@/pages/ContentGeneratorPage";
import RoadmapViewerPage from "@/pages/RoadmapViewerPage";
import ClassroomPage from "@/pages/ClassroomPage";
import StudyGroupsPage from "@/pages/StudyGroupsPage";
import FocusRoomPage from "@/pages/FocusRoomPage";
import StudyPlannerPage from "@/pages/StudyPlannerPage";
import TaskManagerPage from "@/pages/TaskManagerPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/workspace/:id" component={WorkspacePage} />
      <Route path="/ai-tutor" component={AITutorPage} />
      <Route path="/content-generator" component={ContentGeneratorPage} />
      <Route path="/roadmap-viewer" component={RoadmapViewerPage} />
      <Route path="/classroom" component={ClassroomPage} />
      <Route path="/study-groups" component={StudyGroupsPage} />
      <Route path="/focus-room" component={FocusRoomPage} />
      <Route path="/study-planner" component={StudyPlannerPage} />
      <Route path="/task-manager" component={TaskManagerPage} />
      <Route path="/community" component={CommunityPage} />
      <Route path="/analytics" component={AnalyticsPage} />
      <Route path="/achievements" component={AchievementsPage} />
      <Route path="/settings" component={SettingsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
