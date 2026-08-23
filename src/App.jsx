import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// =========================================================
// LAYOUT
// =========================================================

import Landing from "./pages/Landing";
import MainLayout from "./layouts/MainLayout";

// =========================================================
// MAIN PAGES
// =========================================================
import ApiTest from "./ApiTest";
import Dashboard from "./pages/Dashboard";
import Vision from "./pages/Vision";
import Goals from "./pages/Goals";
import DailyPlanner from "./pages/DailyPlanner";
import Projects from "./pages/Projects";
import Learning from "./pages/Learning";
import Journal from "./pages/Journal";
import Relationships from "./pages/Relationships";

// =========================================================
// FINANCE
// =========================================================

import Finance from "./pages/Finance";

// =========================================================
// OTHER PAGES
// =========================================================

import Progress from "./pages/Progress";
import Reviews from "./pages/Reviews";
import Achievements from "./pages/Achievements";
import Settings from "./pages/Settings";

// =========================================================
// APP
// =========================================================

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =================================================
            LANDING
        ================================================= */}

        <Route
          path="/"
          element={<Landing />}
        />
<Route path="/api-test" element={<ApiTest />} />
        {/* =================================================
            MAIN APPLICATION
        ================================================= */}

        <Route element={<MainLayout />}>

          {/* =================================================
              DASHBOARD
          ================================================= */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          {/* =================================================
              VISION
          ================================================= */}

          <Route
            path="/vision"
            element={<Vision />}
          />

          {/* =================================================
              GOALS
          ================================================= */}

          <Route
            path="/goals"
            element={<Goals />}
          />

          {/* =================================================
              DAILY PLANNER
          ================================================= */}

          <Route
            path="/daily-planner"
            element={<DailyPlanner />}
          />

          {/* =================================================
              PROJECTS
          ================================================= */}

          <Route
            path="/projects"
            element={<Projects />}
          />

          {/* =================================================
              LEARNING
          ================================================= */}

          <Route
            path="/learning"
            element={<Learning />}
          />

          {/* =================================================
              JOURNAL
          ================================================= */}

          <Route
            path="/journal"
            element={<Journal />}
          />

          {/* =================================================
              RELATIONSHIPS
          ================================================= */}

          <Route
            path="/relationships"
            element={<Relationships />}
          />

          {/* =================================================
              FINANCE
          ================================================= */}

          <Route
            path="/finance"
            element={<Finance />}
          />

          {/* =================================================
              PROGRESS
          ================================================= */}

          <Route
            path="/progress"
            element={<Progress />}
          />

          {/* =================================================
              REVIEWS
          ================================================= */}

          <Route
            path="/reviews"
            element={<Reviews />}
          />

          {/* =================================================
              ACHIEVEMENTS
          ================================================= */}

          <Route
            path="/achievements"
            element={<Achievements />}
          />

          {/* =================================================
              SETTINGS
          ================================================= */}

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;