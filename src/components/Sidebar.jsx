import { NavLink } from "react-router-dom";
import { useState } from "react";

import "./Sidebar.css";

import { useLanguage } from "../context/LanguageContext";


function Sidebar() {

  const [isOpen, setIsOpen] =
    useState(false);

  const {
    t,
  } = useLanguage();


  const closeSidebar = () => {
    setIsOpen(false);
  };


  return (
    <>

      {/* ==================================================
          MOBILE MENU BUTTON
          ================================================== */}

      <button
        className="mobile-menu-btn"
        onClick={() =>
          setIsOpen(true)
        }
        aria-label={t(
          "sidebar.openMenu"
        )}
        type="button"
      >
        ☰
      </button>


      {/* ==================================================
          MOBILE OVERLAY
          ================================================== */}

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}


      {/* ==================================================
          SIDEBAR
          ================================================== */}

      <aside
        className={`sidebar ${
          isOpen
            ? "sidebar-open"
            : ""
        }`}
      >


        {/* ==================================================
            HEADER
            ================================================== */}

        <div className="sidebar-header">

          <div>

            <div className="sidebar-logo">
              {t("sidebar.brand")}
            </div>

            <div className="sidebar-subtitle">
              {t("sidebar.subtitle")}
            </div>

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


        {/* ==================================================
            NAVIGATION
            ================================================== */}

        <nav className="sidebar-nav">


          {/* ==================================================
              PLAN
              ================================================== */}

          <div className="nav-section">

            <div className="nav-section-title">
              {t(
                "sidebar.sections.plan"
              )}
            </div>


            <NavLink
              to="/vision"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ◈
              </span>

              <span>
                {t("sidebar.vision")}
              </span>

            </NavLink>


            <NavLink
              to="/goals"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ◎
              </span>

              <span>
                {t("sidebar.goals")}
              </span>

            </NavLink>

          </div>


          {/* ==================================================
              DO
              ================================================== */}

          <div className="nav-section">

            <div className="nav-section-title">
              {t(
                "sidebar.sections.do"
              )}
            </div>


            <NavLink
              to="/dashboard"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ⌂
              </span>

              <span>
                {t("sidebar.dashboard")}
              </span>

            </NavLink>


            <NavLink
              to="/daily-planner"
              end
              onClick={closeSidebar}
              className="nav-item"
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
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ▤
              </span>

              <span>
                {t("sidebar.projects")}
              </span>

            </NavLink>

          </div>


          {/* ==================================================
              GROW
              ================================================== */}

          <div className="nav-section">

            <div className="nav-section-title">
              {t(
                "sidebar.sections.grow"
              )}
            </div>


            <NavLink
              to="/learning"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                📚
              </span>

              <span>
                {t("sidebar.learning")}
              </span>

            </NavLink>


            <NavLink
              to="/journal"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ✎
              </span>

              <span>
                {t("sidebar.journal")}
              </span>

            </NavLink>


            <NavLink
              to="/relationships"
              end
              onClick={closeSidebar}
              className="nav-item"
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
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ◉
              </span>

              <span>
                {t("sidebar.finance")}
              </span>

            </NavLink>

          </div>


          {/* ==================================================
              REVIEW
              ================================================== */}

          <div className="nav-section">

            <div className="nav-section-title">
              {t(
                "sidebar.sections.review"
              )}
            </div>


            <NavLink
              to="/progress"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ↗
              </span>

              <span>
                {t("sidebar.progress")}
              </span>

            </NavLink>


            <NavLink
              to="/reviews"
              end
              onClick={closeSidebar}
              className="nav-item"
            >

              <span className="nav-icon">
                ▤
              </span>

              <span>
                {t("sidebar.reviews")}
              </span>

            </NavLink>


            <NavLink
              to="/achievements"
              end
              onClick={closeSidebar}
              className="nav-item"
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

          </div>


          {/* ==================================================
              SYSTEM
              ================================================== */}

          <div className="nav-section">

            <div className="nav-section-title">
              {t(
                "sidebar.sections.system"
              )}
            </div>


            <NavLink
              to="/settings"
              end
              onClick={closeSidebar}
              className="nav-item"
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

        </nav>

      </aside>

    </>
  );
}


export default Sidebar;