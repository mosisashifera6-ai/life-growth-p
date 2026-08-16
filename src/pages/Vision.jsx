import { useEffect, useMemo, useState } from "react";
import "./Vision.css";

const STORAGE_KEY = "lifeGrowth_vision";

const DEFAULT_VALUES = [
  "Faith",
  "Family",
  "Health",
  "Learning",
  "Discipline",
  "Integrity",
  "Growth",
  "Freedom",
  "Courage",
  "Service",
];

const DEFAULT_VISION = {
  lifeVision: "",
  mission: "",
  oneYear: "",
  threeYear: "",
  fiveYear: "",
  futureSelf: "",
  coreValues: [],
};

const VISION_SECTIONS = [
  {
    id: "lifeVision",
    number: "01",
    title: "Life Vision",
    subtitle: "Begin with the destination.",
    question:
      "If your life develops exceptionally well, what does it look like?",
    placeholder:
      "Describe the life you genuinely want to create. Think about your character, career, relationships, health, finances, faith, contribution, and daily lifestyle.",
    maxLength: 1000,
  },
  {
    id: "mission",
    number: "02",
    title: "Personal Mission",
    subtitle: "Define your reason.",
    question:
      "What kind of person do you want to be, and what do you want your life to contribute?",
    placeholder:
      "My mission is to become..., to serve..., to build..., and to use my abilities to...",
    maxLength: 700,
  },
  {
    id: "oneYear",
    number: "03A",
    title: "One-Year Direction",
    subtitle: "Make the vision actionable.",
    question:
      "What meaningful results would you like to achieve within the next year?",
    placeholder:
      "By this time next year, I want to have...",
    maxLength: 700,
  },
  {
    id: "threeYear",
    number: "03B",
    title: "Three-Year Direction",
    subtitle: "Think beyond today.",
    question:
      "What should your life, character, skills, relationships, and career look like in three years?",
    placeholder:
      "Three years from now, I want my life to look like...",
    maxLength: 700,
  },
  {
    id: "fiveYear",
    number: "03C",
    title: "Five-Year Direction",
    subtitle: "Design the larger picture.",
    question:
      "What future are you intentionally building?",
    placeholder:
      "Five years from now, I want to have become...",
    maxLength: 700,
  },
  {
    id: "futureSelf",
    number: "04",
    title: "Future Self",
    subtitle: "Identity before achievement.",
    question:
      "Who are you becoming?",
    placeholder:
      "Describe your future self. How does this person think, work, communicate, handle difficulty, manage time, treat people, and make decisions?",
    maxLength: 900,
  },
];

function loadVision() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return DEFAULT_VISION;
    }

    const parsed = JSON.parse(saved);

    return {
      ...DEFAULT_VISION,
      ...parsed,
      coreValues: Array.isArray(parsed.coreValues)
        ? parsed.coreValues
        : [],
    };
  } catch (error) {
    console.error("Failed to load vision:", error);

    return DEFAULT_VISION;
  }
}

function Vision() {
  const [vision, setVision] = useState(loadVision);
  const [saved, setSaved] = useState(false);
  const [newValue, setNewValue] = useState("");
  const [activeSection, setActiveSection] =
    useState("lifeVision");

  /* =====================================================
     AUTO SAVE
     ===================================================== */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(vision)
      );

      setSaved(true);

      const timer = setTimeout(() => {
        setSaved(false);
      }, 1200);

      return () => clearTimeout(timer);
    } catch (error) {
      console.error("Failed to save vision:", error);
    }
  }, [vision]);

  /* =====================================================
     UPDATE FIELD
     ===================================================== */

  const updateField = (field, value) => {
    setVision((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =====================================================
     TOGGLE VALUE
     ===================================================== */

  const toggleValue = (value) => {
    setVision((current) => {
      const exists = current.coreValues.includes(value);

      return {
        ...current,
        coreValues: exists
          ? current.coreValues.filter(
              (item) => item !== value
            )
          : [...current.coreValues, value],
      };
    });
  };

  /* =====================================================
     ADD CUSTOM VALUE
     ===================================================== */

  const addCustomValue = () => {
    const value = newValue.trim();

    if (!value) return;

    const alreadyExists =
      vision.coreValues.some(
        (item) =>
          item.toLowerCase() === value.toLowerCase()
      );

    if (alreadyExists) {
      setNewValue("");
      return;
    }

    setVision((current) => ({
      ...current,
      coreValues: [
        ...current.coreValues,
        value,
      ],
    }));

    setNewValue("");
  };

  /* =====================================================
     REMOVE VALUE
     ===================================================== */

  const removeValue = (value) => {
    setVision((current) => ({
      ...current,
      coreValues:
        current.coreValues.filter(
          (item) => item !== value
        ),
    }));
  };

  /* =====================================================
     CLEAR VISION
     ===================================================== */

  const clearVision = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear your entire vision?"
    );

    if (!confirmed) return;

    setVision({
      ...DEFAULT_VISION,
      coreValues: [],
    });
  };

  /* =====================================================
     COMPLETION
     ===================================================== */

  const textFields = [
    vision.lifeVision,
    vision.mission,
    vision.oneYear,
    vision.threeYear,
    vision.fiveYear,
    vision.futureSelf,
  ];

  const completedFields = textFields.filter(
    (field) =>
      typeof field === "string" &&
      field.trim().length > 0
  ).length;

  /*
   * Values are included as part of the overall
   * vision system.
   */
  const valuesCompleted =
    vision.coreValues.length > 0;

  const totalSections = 7;

  const completedSections =
    completedFields +
    (valuesCompleted ? 1 : 0);

  const visionProgress = Math.round(
    (completedSections / totalSections) * 100
  );

  /* =====================================================
     NEXT SECTION
     ===================================================== */

  const nextSection = useMemo(() => {
    const firstIncomplete =
      VISION_SECTIONS.find(
        (section) =>
          !vision[section.id]?.trim()
      );

    if (firstIncomplete) {
      return firstIncomplete;
    }

    if (!valuesCompleted) {
      return {
        id: "core-values",
        title: "Core Values",
      };
    }

    return null;
  }, [vision, valuesCompleted]);

  /* =====================================================
     SCROLL TO SECTION
     ===================================================== */

  const scrollToSection = (id) => {
    setActiveSection(id);

    const element =
      document.getElementById(
        `vision-${id}`
      );

    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* =====================================================
     UI
     ===================================================== */

  return (
    <div className="page vision-page">

      {/* =================================================
          HERO
          ================================================= */}

      <section className="vision-hero">

        <div className="vision-hero-content">

          <div className="vision-kicker">
            <span className="vision-kicker-dot" />
            PLAN YOUR LIFE
          </div>

          <h1>
            Design the life
            <span> you want to live.</span>
          </h1>

          <p>
            Your vision is the foundation of your
            Life Growth system. Define where you
            want to go, who you want to become,
            and what principles will guide you.
          </p>

          <div className="vision-hero-meta">

            <div className="vision-save-status">
              <span className="save-dot" />

              {saved
                ? "Vision saved"
                : "Auto-save enabled"}
            </div>

            <div className="vision-completion">
              {visionProgress}% complete
            </div>

          </div>

        </div>

        <div className="vision-hero-orb">
          <div className="vision-orb-inner">
            <span>{visionProgress}%</span>
            <small>VISION</small>
          </div>
        </div>

      </section>


      {/* =================================================
          PROGRESS
          ================================================= */}

      <section className="dashboard-card vision-progress-card">

        <div className="vision-progress-top">

          <div>

            <p className="eyebrow">
              YOUR DIRECTION
            </p>

            <h2>
              Vision Progress
            </h2>

            <p className="vision-progress-description">
              A clear direction turns random effort
              into intentional progress.
            </p>

          </div>

          <div className="vision-progress-number">
            {visionProgress}%
          </div>

        </div>

        <div className="vision-progress-track">

          <div
            className="vision-progress-fill"
            style={{
              width: `${visionProgress}%`,
            }}
          />

        </div>

        <div className="vision-progress-footer">

          <span>
            {completedSections}/{totalSections} areas defined
          </span>

          {nextSection ? (
            <button
              type="button"
              onClick={() =>
                scrollToSection(nextSection.id)
              }
            >
              Continue →
            </button>
          ) : (
            <span className="vision-complete-text">
              ✓ Vision complete
            </span>
          )}

        </div>

      </section>


      {/* =================================================
          QUICK NAVIGATION
          ================================================= */}

      <section className="vision-navigation">

        {VISION_SECTIONS.map((section) => {

          const complete =
            vision[section.id]?.trim().length > 0;

          return (
            <button
              type="button"
              key={section.id}
              className={
                activeSection === section.id
                  ? "active"
                  : ""
              }
              onClick={() =>
                scrollToSection(section.id)
              }
            >

              <span className="vision-nav-number">
                {section.number}
              </span>

              <span>
                {section.title}
              </span>

              {complete && (
                <span className="vision-nav-check">
                  ✓
                </span>
              )}

            </button>
          );
        })}

        <button
          type="button"
          className={
            activeSection === "core-values"
              ? "active"
              : ""
          }
          onClick={() =>
            scrollToSection("core-values")
          }
        >

          <span className="vision-nav-number">
            05
          </span>

          <span>
            Core Values
          </span>

          {valuesCompleted && (
            <span className="vision-nav-check">
              ✓
            </span>
          )}

        </button>

      </section>


      {/* =================================================
          VISION BUILDER
          ================================================= */}

      <div className="vision-builder">

        {/* =================================================
            TEXT SECTIONS
            ================================================= */}

        {VISION_SECTIONS.map((section) => (

          <section
            key={section.id}
            id={`vision-${section.id}`}
            className="dashboard-card vision-builder-card"
          >

            <div className="vision-section-heading">

              <div className="vision-section-number">
                {section.number}
              </div>

              <div>

                <p className="eyebrow">
                  {section.subtitle}
                </p>

                <h2>
                  {section.title}
                </h2>

              </div>

            </div>


            <div className="vision-question">

              <span>
                THINK DEEPLY
              </span>

              <h3>
                {section.question}
              </h3>

            </div>


            <textarea
              value={vision[section.id]}
              onChange={(event) =>
                updateField(
                  section.id,
                  event.target.value
                )
              }
              placeholder={section.placeholder}
              maxLength={section.maxLength}
              rows={
                section.id === "lifeVision"
                  ? 8
                  : 6
              }
            />


            <div className="vision-field-footer">

              <span>
                Write honestly. This is for you.
              </span>

              <strong>
                {vision[section.id].length}/
                {section.maxLength}
              </strong>

            </div>

          </section>

        ))}


        {/* =================================================
            CORE VALUES
            ================================================= */}

        <section
          id="vision-core-values"
          className="dashboard-card vision-builder-card"
        >

          <div className="vision-section-heading">

            <div className="vision-section-number">
              05
            </div>

            <div>

              <p className="eyebrow">
                PRINCIPLES
              </p>

              <h2>
                Core Values
              </h2>

            </div>

          </div>


          <div className="vision-question">

            <span>
              YOUR INNER COMPASS
            </span>

            <h3>
              What principles should guide
              your decisions?
            </h3>

            <p>
              Your values help you decide what
              deserves your time, attention,
              energy, and commitment.
            </p>

          </div>


          <div className="values-grid">

            {DEFAULT_VALUES.map((value) => {

              const selected =
                vision.coreValues.includes(value);

              return (
                <button
                  type="button"
                  key={value}
                  className={`value-chip ${
                    selected ? "selected" : ""
                  }`}
                  onClick={() =>
                    toggleValue(value)
                  }
                >

                  <span className="value-chip-icon">
                    {selected ? "✓" : "+"}
                  </span>

                  {value}

                </button>
              );
            })}

          </div>


          {/* CUSTOM VALUE */}

          <div className="custom-value-form">

            <input
              type="text"
              value={newValue}
              maxLength={40}
              onChange={(event) =>
                setNewValue(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addCustomValue();
                }
              }}
              placeholder="Add your own value..."
            />

            <button
              type="button"
              className="secondary-button"
              onClick={addCustomValue}
            >
              + Add Value
            </button>

          </div>


          {/* SELECTED VALUES */}

          {vision.coreValues.length > 0 && (

            <div className="selected-values">

              <div className="selected-values-header">

                <div>

                  <p className="eyebrow">
                    SELECTED
                  </p>

                  <h3>
                    Your Values
                  </h3>

                </div>

                <span>
                  {vision.coreValues.length}
                </span>

              </div>


              <div className="selected-values-list">

                {vision.coreValues.map(
                  (value) => (

                    <div
                      className="selected-value"
                      key={value}
                    >

                      <span>
                        {value}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          removeValue(value)
                        }
                        aria-label={`Remove ${value}`}
                      >
                        ×
                      </button>

                    </div>

                  )
                )}

              </div>

            </div>

          )}

        </section>


        {/* =================================================
            VISION SUMMARY
            ================================================= */}

        <section className="dashboard-card vision-summary-card">

          <div className="vision-summary-header">

            <div>

              <p className="eyebrow">
                YOUR DIRECTION
              </p>

              <h2>
                Vision Summary
              </h2>

            </div>

            <div className="summary-status">
              {visionProgress === 100
                ? "✓ Complete"
                : `${visionProgress}% defined`}
            </div>

          </div>


          <div className="vision-summary-grid">

            <SummaryItem
              label="Life Vision"
              value={vision.lifeVision}
            />

            <SummaryItem
              label="Mission"
              value={vision.mission}
            />

            <SummaryItem
              label="Future Self"
              value={vision.futureSelf}
            />

            <SummaryItem
              label="Core Values"
              value={
                vision.coreValues.length > 0
                  ? vision.coreValues.join(" • ")
                  : ""
              }
            />

          </div>

        </section>


        {/* =================================================
            ACTIONS
            ================================================= */}

        <div className="vision-actions">

          <div>

            <p className="eyebrow">
              RESET
            </p>

            <p>
              Start over only if your direction
              has genuinely changed.
            </p>

          </div>

          <button
            type="button"
            className="danger-button"
            onClick={clearVision}
          >
            Clear Vision
          </button>

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   SUMMARY ITEM
   ========================================================= */

function SummaryItem({
  label,
  value,
}) {
  return (
    <div className="vision-summary-item">

      <span>
        {label}
      </span>

      {value ? (
        <p>
          {value}
        </p>
      ) : (
        <p className="summary-empty">
          Not defined yet.
        </p>
      )}

    </div>
  );
}

export default Vision;