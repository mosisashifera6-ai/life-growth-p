import {
  NavLink,
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./MainLayout.css";

import {
  useLanguage,
} from "../context/LanguageContext";


const PAGE_KEYS = {
  "/dashboard": "dashboard",
  "/vision": "vision",
  "/goals": "goals",
  "/daily-planner": "dailyPlanner",
  "/projects": "projects",
  "/learning": "learning",
  "/journal": "journal",
  "/relationships": "relationships",
  "/finance": "finance",
  "/progress": "progress",
  "/reviews": "reviews",
  "/achievements": "achievements",
  "/settings": "settings",
};


function MainLayout() {

  const {
    t,
    language,
  } = useLanguage();


  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false);


  const [quoteIndex, setQuoteIndex] =
    useState(0);


  const location = useLocation();


  /* =====================================================
     CURRENT PAGE
     ===================================================== */

  const currentPage = useMemo(() => {

    const pageKey =
      PAGE_KEYS[location.pathname];

    if (!pageKey) {
      return t("common.home");
    }

    return t(
      `pages.${pageKey}`
    );

  }, [
    location.pathname,
    language,
    t,
  ]);


  /* =====================================================
     TRANSLATED QUOTES
     ===================================================== */

  const quotes =
    t("header.quotes");


  /* =====================================================
     RANDOM QUOTE
     ===================================================== */

  const changeQuote = () => {

    if (!Array.isArray(quotes)) {
      return;
    }

    if (quotes.length <= 1) {
      return;
    }

    let nextIndex =
      Math.floor(
        Math.random() *
          quotes.length
      );

    if (nextIndex === quoteIndex) {

      nextIndex =
        (nextIndex + 1) %
        quotes.length;

    }

    setQuoteIndex(nextIndex);
  };


  /* =====================================================
     RESET QUOTE WHEN LANGUAGE CHANGES
     ===================================================== */

  useEffect(() => {
    setQuoteIndex(0);
  }, [language]);


  /* =====================================================
     CLOSE SIDEBAR AFTER ROUTE CHANGE
     ===================================================== */

  useEffect(() => {

    setIsSidebarOpen(false);

  }, [
    location.pathname,
  ]);


  /* =====================================================
     NAV CLASS
     ===================================================== */

  const getNavClass = ({
    isActive,
  }) =>
    isActive
      ? "nav-link active"
      : "nav-link";


  /* =====================================================
     CLOSE SIDEBAR
     ===================================================== */

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };


  const currentQuote =
    Array.isArray(quotes)
      ? quotes[quoteIndex]
      : null;


  return (
    <div className="app-layout">


      {/* =================================================
          MOBILE MENU
          ================================================= */}

      <button
        className="mobile-menu-button"
        onClick={() =>
          setIsSidebarOpen(true)
        }
        aria-label={t(
          "sidebar.openMenu"
        )}
        type="button"
      >

        <span />
        <span />
        <span />

      </button>


      {/* =================================================
          MOBILE OVERLAY
          ================================================= */}

      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}


      {/* =================================================
          SIDEBAR
          ================================================= */}

      <aside
        className={`sidebar ${
          isSidebarOpen
            ? "sidebar-open"
            : ""
        }`}
      >


        {/* =================================================
            LOGO
            ================================================= */}

        <div className="logo">

          <div className="logo-icon">
            L
          </div>


          <div className="logo-text">

            <h2>
              {t("sidebar.brand")}
            </h2>

            <span>
              {t(
                "sidebar.subtitle"
              )}
            </span>

          </div>


          <button
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label={t(
              "sidebar.closeMenu"
            )}
            type="button"
          >
            ×
          </button>

        </div>


        {/* =================================================
            NAVIGATION
            ================================================= */}

        <nav className="sidebar-nav">


          {/* PLAN */}

          <p className="nav-title">
            {t(
              "sidebar.sections.plan"
            )}
          </p>


          <NavLink
            to="/vision"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ◈
            </span>

            <span>
              {t(
                "sidebar.vision"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/goals"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ◎
            </span>

            <span>
              {t(
                "sidebar.goals"
              )}
            </span>

          </NavLink>


          {/* DO */}

          <p className="nav-title">
            {t(
              "sidebar.sections.do"
            )}
          </p>


          <NavLink
            to="/dashboard"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ⌂
            </span>

            <span>
              {t(
                "sidebar.dashboard"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/daily-planner"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ▣
            </span>

            <span>
              {t(
                "sidebar.dailyPlanner"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/projects"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ▤
            </span>

            <span>
              {t(
                "sidebar.projects"
              )}
            </span>

          </NavLink>


          {/* GROW */}

          <p className="nav-title">
            {t(
              "sidebar.sections.grow"
            )}
          </p>


          <NavLink
            to="/learning"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              📚
            </span>

            <span>
              {t(
                "sidebar.learning"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/journal"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ✎
            </span>

            <span>
              {t(
                "sidebar.journal"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/relationships"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ♡
            </span>

            <span>
              {t(
                "sidebar.relationships"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/finance"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ◉
            </span>

            <span>
              {t(
                "sidebar.finance"
              )}
            </span>

          </NavLink>


          {/* REVIEW */}

          <p className="nav-title">
            {t(
              "sidebar.sections.review"
            )}
          </p>


          <NavLink
            to="/progress"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ↗
            </span>

            <span>
              {t(
                "sidebar.progress"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/reviews"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ▤
            </span>

            <span>
              {t(
                "sidebar.reviews"
              )}
            </span>

          </NavLink>


          <NavLink
            to="/achievements"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ★
            </span>

            <span>
              {t(
                "sidebar.achievements"
              )}
            </span>

          </NavLink>

        </nav>


        {/* =================================================
            SETTINGS
            ================================================= */}

        <div className="sidebar-settings">

          <NavLink
            to="/settings"
            end
            className={getNavClass}
          >

            <span className="nav-icon">
              ⚙
            </span>

            <span>
              {t(
                "sidebar.settings"
              )}
            </span>

          </NavLink>

        </div>

      </aside>


      {/* =================================================
          MAIN CONTENT
          ================================================= */}

      <main className="main-content">


        {/* =================================================
            TOP HEADER
            ================================================= */}

        <header className="top-header">


          <div className="header-page-info">

            <div className="header-system-label">

              <span className="status-pulse" />

              {t(
                "header.systemLabel"
              )}

            </div>


            <div className="header-page-row">

              <h1>
                {currentPage}
              </h1>

              <span className="header-divider" />

              <span className="header-mode">
                {t(
                  "header.buildYourLife"
                )}
              </span>

            </div>

          </div>


          {/* =================================================
              MOTIVATION ORBIT
              ================================================= */}

          <div className="motivation-orbit">

            <div className="orbit-ring orbit-ring-one" />

            <div className="orbit-ring orbit-ring-two" />


            <div className="motivation-core">

              <div className="core-glow" />

              <span className="core-symbol">
                ✦
              </span>

            </div>

          </div>


          {/* =================================================
              MOTIVATION
              ================================================= */}

          <div className="motivation-content">

            <div className="motivation-label">

              <span>
                {t(
                  "header.dailyDirection"
                )}
              </span>


              <button
                type="button"
                className="quote-refresh"
                onClick={changeQuote}
                title={t(
                  "header.newMotivation"
                )}
                aria-label={t(
                  "header.newMotivation"
                )}
              >
                ↻
              </button>

            </div>


            {currentQuote && (
              <>

                <p className="motivation-quote">

                  “{currentQuote.quote}”

                </p>


                <span className="motivation-author">

                  — {currentQuote.author}

                </span>

              </>
            )}

          </div>


          {/* =================================================
              PROFILE
              ================================================= */}

          <button
            type="button"
            className="profile"
            title={t(
              "header.profile"
            )}
            aria-label={t(
              "header.profile"
            )}
          >

            <span>
              👤
            </span>

          </button>

        </header>


        {/* =================================================
            PAGE
            ================================================= */}

        <section className="page-content">

          <Outlet />

        </section>

      </main>

    </div>
  );
}


export default MainLayout;