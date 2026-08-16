import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Landing from "./pages/Landing";

/* PLAN */
import Vision from "./pages/Vision";
import Goals from "./pages/Goals";

/* DO */
import Dashboard from "./pages/Dashboard";
import DailyPlanner from "./pages/DailyPlanner";
import Projects from "./pages/Projects";

/* GROW */
import Learning from "./pages/Learning";
import Journal from "./pages/Journal";
import Relationships from "./pages/Relationships";
import Finance from "./pages/Finance";

/* FINANCE */
import Transactions from "./pages/Transactions";
import Budget from "./pages/Budget";
import SavingsGoals from "./pages/SavingsGoals";

/* REVIEW */
import Progress from "./pages/Progress";
import Reviews from "./pages/Reviews";
import Achievements from "./pages/Achievements";

/* SETTINGS */
import Settings from "./pages/Settings";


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


        {/* =================================================
            APPLICATION
            ================================================= */}

        <Route element={<MainLayout />}>

          {/* PLAN */}

          <Route
            path="/vision"
            element={<Vision />}
          />

          <Route
            path="/goals"
            element={<Goals />}
          />


          {/* DO */}

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/daily-planner"
            element={<DailyPlanner />}
          />

          <Route
            path="/projects"
            element={<Projects />}
          />


          {/* GROW */}

          <Route
            path="/learning"
            element={<Learning />}
          />

          <Route
            path="/journal"
            element={<Journal />}
          />

          <Route
            path="/relationships"
            element={<Relationships />}
          />

          <Route
            path="/finance"
            element={<Finance />}
          />


          {/* FINANCE */}

          <Route
            path="/finance/transactions"
            element={<Transactions />}
          />

          <Route
            path="/finance/budget"
            element={<Budget />}
          />

          <Route
            path="/finance/savings-goals"
            element={<SavingsGoals />}
          />


          {/* REVIEW */}

          <Route
            path="/progress"
            element={<Progress />}
          />

          <Route
            path="/reviews"
            element={<Reviews />}
          />

          <Route
            path="/achievements"
            element={<Achievements />}
          />


          {/* SETTINGS */}

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Route>


        {/* =================================================
            UNKNOWN ROUTES
            ================================================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}


export default App;