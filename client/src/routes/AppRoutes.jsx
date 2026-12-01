import { Routes, Route } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Landing from "../pages/public/Landing.jsx";
import ComingSoon from "../pages/public/ComingSoon.jsx";
import NotFound from "../pages/public/NotFound.jsx";
import SystemCheck from "../pages/public/SystemCheck.jsx";
import DashboardPreview from "../pages/user/DashboardPreview.jsx";
import { flatNavItems } from "../utils/navigation.js";

// Pages that are not built yet. Each shows a clear "planned" notice.
const publicPlaceholders = [
  {
    path: "about",
    title: "About OmniBuddy",
    description: "Our story and mission page is on the way.",
    phase: "After Phase 2",
  },
  {
    path: "features",
    title: "Features",
    description: "A detailed tour of every OmniBuddy feature is on the way.",
    phase: "After Phase 2",
  },
  {
    path: "pricing",
    title: "Pricing",
    description: "Plans will be displayed here. Real payments are not planned initially.",
    phase: "After Phase 2",
  },
  {
    path: "login",
    title: "Log in",
    description: "Secure login is built in Phase 3.",
    phase: "Phase 3",
  },
  {
    path: "register",
    title: "Create your account",
    description: "Registration is built in Phase 3.",
    phase: "Phase 3",
  },
  {
    path: "forgot-password",
    title: "Forgot password",
    description: "Password recovery is built in Phase 3.",
    phase: "Phase 3",
  },
  {
    path: "reset-password",
    title: "Reset password",
    description: "Password reset is built in Phase 3.",
    phase: "Phase 3",
  },
];

const dashboardPlaceholders = flatNavItems.filter((item) => item.to !== "/dashboard");

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public website: navbar + footer */}
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        {publicPlaceholders.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={
              <ComingSoon
                title={page.title}
                description={page.description}
                phase={page.phase}
              />
            }
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* User dashboard: sidebar + topbar (login protection comes in Phase 3) */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPreview />} />
        {dashboardPlaceholders.map((item) => (
          <Route
            key={item.to}
            path={item.to.replace("/dashboard/", "")}
            element={
              <ComingSoon
                title={item.label}
                description={item.description}
                phase={item.phase}
                backTo="/dashboard"
                backLabel="Back to dashboard"
              />
            }
          />
        ))}
      </Route>

      {/* Phase 1 system check, kept for testing */}
      <Route path="/system-check" element={<SystemCheck />} />
    </Routes>
  );
}