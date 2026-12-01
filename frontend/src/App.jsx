import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import AdminLayout from "./layouts/AdminLayout";
import Home from "./pages/home";
import { isEnabled } from "./config/features";
import { isSignedIn } from "./lib/auth";
import Skeleton from "./components/ui/skeleton";

// Each page is its own chunk, loaded when the route is first visited.
const Login = lazy(() => import("./pages/auth/Login"));
const Register = lazy(() => import("./pages/auth/Register"));
const RoadmapsList = lazy(() => import("./pages/roadmap"));
const RoadmapDetail = lazy(() => import("./pages/roadmap/detail"));
const CodingDetail = lazy(() => import("./pages/coding/detail"));
const DashboardPage = lazy(() => import("./pages/dashboard/DashboardPage"));
const ProjectsPage = lazy(() => import("./pages/projects"));
const TeamsPage = lazy(() => import("./pages/teams"));
const TeamDetailPage = lazy(() => import("./pages/teams/detail"));
const MentorshipPage = lazy(() => import("./pages/mentorship"));
const QuestionsPage = lazy(() => import("./pages/questions"));
const LeaderboardPage = lazy(() => import("./pages/leaderboard"));
const DiscussionsPage = lazy(() => import("./pages/discussions"));
const DiscussionDetailPage = lazy(() => import("./pages/discussions/detail"));
const ResourcesPage = lazy(() => import("./pages/resources"));
const NewsPage = lazy(() => import("./pages/news"));
const ProfilePage = lazy(() => import("./pages/profile"));
const SettingsPage = lazy(() => import("./pages/settings"));
const AdminDashboardPage = lazy(() => import("./pages/admin/DashboardPage"));
const AdminUsersPage = lazy(() => import("./pages/admin/UsersPage"));
const AdminRoadmapsPage = lazy(() => import("./pages/admin/RoadmapsPage"));
const AdminCodingPage = lazy(() => import("./pages/admin/CodingPage"));
const AdminResourcesPage = lazy(() => import("./pages/admin/ResourcesPage"));
const AdminQuestionsPage = lazy(() => import("./pages/admin/QuestionsPage"));
const AdminLibraryPage = lazy(() => import("./pages/admin/LibraryPage"));
const AdminEventsPage = lazy(() => import("./pages/admin/EventsPage"));
const AdminProjectsPage = lazy(() => import("./pages/admin/ProjectsPage"));
const AdminMentorshipPage = lazy(() => import("./pages/admin/MentorshipPage"));
const AdminSettingsPage = lazy(() => import("./pages/admin/SettingsPage"));

const PageFallback = () => (
  <div className="mx-auto max-w-5xl space-y-5 p-8" aria-busy="true" aria-label="Loading page"><Skeleton className="h-40" /><Skeleton className="h-64" /></div>
);
// Signed-in visitors skip the login / register screens.
const guestOnly = (element) => (isSignedIn() ? <Navigate to="/dashboard" replace /> : element);

// A route for a switched-off feature redirects instead of rendering.
const gate = (feature, element, to = "/dashboard") => (isEnabled(feature) ? element : <Navigate to={to} replace />);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={guestOnly(<Login />)} />
        <Route path="/register" element={guestOnly(<Register />)} />

        {/* Signed-in shell: header + sidebar wrap every child route */}
        <Route element={<AppLayout />}>
          <Route path="/roadmaps" element={<RoadmapsList />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/roadmaps/:slug" element={<RoadmapDetail />} />
          <Route path="/coding" element={<Navigate to="/coding/two-sum" replace />} />
          <Route path="/coding/:slug" element={<CodingDetail />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/teams" element={gate("teams", <TeamsPage />)} />
          <Route path="/teams/:id" element={gate("teams", <TeamDetailPage />)} />
          <Route path="/mentorship" element={<MentorshipPage />} />
          <Route path="/questions" element={gate("questions", <QuestionsPage />)} />
          <Route path="/discussions" element={<DiscussionsPage />} />
          <Route path="/discussions/:id" element={<DiscussionDetailPage />} />
          <Route path="/resources" element={gate("resources", <ResourcesPage />)} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Admin panel: own shell (admin header + sidebar) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="roadmaps" element={<AdminRoadmapsPage />} />
          <Route path="coding" element={<AdminCodingPage />} />
          <Route path="resources" element={gate("resources", <AdminResourcesPage />, "/admin")} />
          <Route path="questions" element={gate("questions", <AdminQuestionsPage />, "/admin")} />
          <Route path="projects" element={gate("teams", <AdminProjectsPage />, "/admin")} />
          <Route path="library" element={<AdminLibraryPage />} />
          <Route path="events" element={<AdminEventsPage />} />
          <Route path="mentorship" element={<AdminMentorshipPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
