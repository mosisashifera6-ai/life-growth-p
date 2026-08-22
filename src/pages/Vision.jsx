import { useEffect, useMemo, useState } from "react";
import "./Vision.css";
import { useLanguage } from "../context/LanguageContext";

const STORAGE_KEY = "lifeGrowth_vision";

/* =========================================================
   DEFAULT VISION DATA
   ========================================================= */

const DEFAULT_VISION = {
  lifeVision: "",
  mission: "",
  oneYear: "",
  threeYear: "",
  fiveYear: "",
  futureSelf: "",
  coreValues: [],
};

/* =========================================================
   DEFAULT CORE VALUES
   ========================================================= */

const DEFAULT_VALUES = [
  {
    key: "Faith",
    translation: "vision.values.faith",
    fallback: "Faith",
  },
  {
    key: "Family",
    translation: "vision.values.family",
    fallback: "Family",
  },
  {
    key: "Health",
    translation: "vision.values.health",
    fallback: "Health",
  },
  {
    key: "Learning",
    translation: "vision.values.learning",
    fallback: "Learning",
  },
  {
    key: "Discipline",
    translation: "vision.values.discipline",
    fallback: "Discipline",
  },
  {
    key: "Integrity",
    translation: "vision.values.integrity",
    fallback: "Integrity",
  },
  {
    key: "Growth",
    translation: "vision.values.growth",
    fallback: "Growth",
  },
  {
    key: "Freedom",
    translation: "vision.values.freedom",
    fallback: "Freedom",
  },
  {
    key: "Courage",
    translation: "vision.values.courage",
    fallback: "Courage",
  },
  {
    key: "Service",
    translation: "vision.values.service",
    fallback: "Service",
  },
];

/* =========================================================
   LOAD VISION FROM LOCAL STORAGE
   ========================================================= */

function loadVision() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return {
        ...DEFAULT_VISION,
        coreValues: [],
      };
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

    return {
      ...DEFAULT_VISION,
      coreValues: [],
    };
  }
}

/* =========================================================
   SAFE TRANSLATION
   ========================================================= */

function safeTranslate(t, key, fallback) {
  const translated = t(key);

  if (
    !translated ||
    translated === key ||
    translated.startsWith("vision.")
  ) {
    return fallback;
  }

  return translated;
}

/* =========================================================
   VISION COMPONENT
   ========================================================= */

function Vision() {
  const { t } = useLanguage();

  const [vision, setVision] = useState(loadVision);
  const [saved, setSaved] = useState(false);
  const [newValue, setNewValue] = useState("");
  const [activeSection, setActiveSection] =
    useState("lifeVision");

  /* =======================================================
     TRANSLATED SECTIONS
     ======================================================= */

  const visionSections = useMemo(
    () => [
      {
        id: "lifeVision",
        number: "01",
        title: safeTranslate(
          t,
          "vision.sections.lifeVision.title",
          "Life Vision"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.lifeVision.subtitle",
          "YOUR DIRECTION"
        ),
        question: safeTranslate(
          t,
          "vision.sections.lifeVision.question",
          "What kind of life do you want to build?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.lifeVision.placeholder",
          "Describe the life you want to create..."
        ),
        maxLength: 1000,
      },

      {
        id: "mission",
        number: "02",
        title: safeTranslate(
          t,
          "vision.sections.mission.title",
          "Mission"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.mission.subtitle",
          "YOUR PURPOSE"
        ),
        question: safeTranslate(
          t,
          "vision.sections.mission.question",
          "What is your purpose and what do you want to contribute?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.mission.placeholder",
          "Write your personal mission..."
        ),
        maxLength: 700,
      },

      {
        id: "oneYear",
        number: "03A",
        title: safeTranslate(
          t,
          "vision.sections.oneYear.title",
          "1-Year Vision"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.oneYear.subtitle",
          "ONE YEAR FROM NOW"
        ),
        question: safeTranslate(
          t,
          "vision.sections.oneYear.question",
          "Where do you want to be one year from now?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.oneYear.placeholder",
          "Describe your one-year vision..."
        ),
        maxLength: 700,
      },

      {
        id: "threeYear",
        number: "03B",
        title: safeTranslate(
          t,
          "vision.sections.threeYear.title",
          "3-Year Vision"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.threeYear.subtitle",
          "THREE YEARS FROM NOW"
        ),
        question: safeTranslate(
          t,
          "vision.sections.threeYear.question",
          "What do you want your life to look like in three years?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.threeYear.placeholder",
          "Describe your three-year vision..."
        ),
        maxLength: 700,
      },

      {
        id: "fiveYear",
        number: "03C",
        title: safeTranslate(
          t,
          "vision.sections.fiveYear.title",
          "5-Year Vision"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.fiveYear.subtitle",
          "FIVE YEARS FROM NOW"
        ),
        question: safeTranslate(
          t,
          "vision.sections.fiveYear.question",
          "What do you want to achieve within five years?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.fiveYear.placeholder",
          "Describe your five-year vision..."
        ),
        maxLength: 700,
      },

      {
        id: "futureSelf",
        number: "04",
        title: safeTranslate(
          t,
          "vision.sections.futureSelf.title",
          "Future Self"
        ),
        subtitle: safeTranslate(
          t,
          "vision.sections.futureSelf.subtitle",
          "THE PERSON YOU BECOME"
        ),
        question: safeTranslate(
          t,
          "vision.sections.futureSelf.question",
          "Who do you want to become?"
        ),
        placeholder: safeTranslate(
          t,
          "vision.sections.futureSelf.placeholder",
          "Describe your future self..."
        ),
        maxLength: 900,
      },
    ],
    [t]
  );

  /* =======================================================
     TRANSLATED CORE VALUES
     ======================================================= */

  const translatedValues = useMemo(
    () =>
      DEFAULT_VALUES.map((item) => ({
        key: item.key,
        label: safeTranslate(
          t,
          item.translation,
          item.fallback
        ),
      })),
    [t]
  );

  /* =======================================================
     AUTO SAVE
     ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(vision)
      );

      setSaved(true);

      const timer = window.setTimeout(() => {
        setSaved(false);
      }, 1200);

      return () => {
        window.clearTimeout(timer);
      };
    } catch (error) {
      console.error(
        "Failed to save vision:",
        error
      );
    }
  }, [vision]);

  /* =======================================================
     UPDATE FIELD
     ======================================================= */

  const updateField = (field, value) => {
    setVision((current) => ({
      ...current,
      [field]: value,
    }));
  };

  /* =======================================================
     TOGGLE CORE VALUE
     ======================================================= */

  const toggleValue = (value) => {
    setVision((current) => {
      const exists =
        current.coreValues.includes(value);

      return {
        ...current,
        coreValues: exists
          ? current.coreValues.filter(
              (item) => item !== value
            )
          : [
              ...current.coreValues,
              value,
            ],
      };
    });
  };

  /* =======================================================
     ADD CUSTOM VALUE
     ======================================================= */

  const addCustomValue = () => {
    const value = newValue.trim();

    if (!value) return;

    const alreadyExists =
      vision.coreValues.some(
        (item) =>
          item.toLowerCase() ===
          value.toLowerCase()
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

  /* =======================================================
     REMOVE VALUE
     ======================================================= */

  const removeValue = (value) => {
    setVision((current) => ({
      ...current,
      coreValues:
        current.coreValues.filter(
          (item) => item !== value
        ),
    }));
  };

  /* =======================================================
     CLEAR VISION
     ======================================================= */

  const clearVision = () => {
    const confirmed = window.confirm(
      safeTranslate(
        t,
        "vision.actions.clearConfirm",
        "Are you sure you want to clear your entire vision?"
      )
    );

    if (!confirmed) return;

    setVision({
      ...DEFAULT_VISION,
      coreValues: [],
    });

    setNewValue("");
    setActiveSection("lifeVision");
  };

  /* =======================================================
     PROGRESS
     ======================================================= */

  const textFields = [
    vision.lifeVision,
    vision.mission,
    vision.oneYear,
    vision.threeYear,
    vision.fiveYear,
    vision.futureSelf,
  ];

  const completedFields =
    textFields.filter(
      (field) =>
        typeof field === "string" &&
        field.trim().length > 0
    ).length;

  const valuesCompleted =
    vision.coreValues.length > 0;

  const totalSections = 7;

  const completedSections =
    completedFields +
    (valuesCompleted ? 1 : 0);

  const visionProgress = Math.round(
    (completedSections /
      totalSections) *
      100
  );

  /* =======================================================
     NEXT SECTION
     ======================================================= */

  const nextSection = useMemo(() => {
    const firstIncomplete =
      visionSections.find(
        (section) =>
          !vision[section.id] ||
          !vision[section.id].trim()
      );

    if (firstIncomplete) {
      return firstIncomplete;
    }

    if (!valuesCompleted) {
      return {
        id: "core-values",
        title: safeTranslate(
          t,
          "vision.coreValues.title",
          "Core Values"
        ),
      };
    }

    return null;
  }, [
    vision,
    visionSections,
    valuesCompleted,
    t,
  ]);

  /* =======================================================
     SCROLL TO SECTION
     ======================================================= */

  const scrollToSection = (id) => {
    setActiveSection(id);

    window.requestAnimationFrame(() => {
      const element =
        document.getElementById(
          `vision-${id}`
        );

      if (!element) return;

      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="page vision-page">

      {/* =================================================
          HERO
          ================================================= */}

      <section className="vision-hero">

        <div className="vision-hero-content">

          <div className="vision-kicker">

            <span className="vision-kicker-dot" />

            {safeTranslate(
              t,
              "vision.hero.kicker",
              "YOUR LIFE DIRECTION"
            )}

          </div>

          <h1>
            {safeTranslate(
              t,
              "vision.hero.title",
              "Build Your"
            )}

            <span>
              {" "}
              {safeTranslate(
                t,
                "vision.hero.titleHighlight",
                "Vision"
              )}
            </span>
          </h1>

          <p>
            {safeTranslate(
              t,
              "vision.hero.description",
              "Define the life you want to build and turn your vision into a clear direction."
            )}
          </p>

          <div className="vision-hero-meta">

            <div className="vision-save-status">

              <span className="save-dot" />

              {saved
                ? safeTranslate(
                    t,
                    "vision.hero.saved",
                    "Saved"
                  )
                : safeTranslate(
                    t,
                    "vision.hero.autoSave",
                    "Auto-saved"
                  )}

            </div>

            <div className="vision-completion">

              {visionProgress}%

              {" "}

              {safeTranslate(
                t,
                "vision.hero.complete",
                "complete"
              )}

            </div>

          </div>

        </div>

        <div className="vision-hero-orb">

          <div className="vision-orb-inner">

            <span>
              {visionProgress}%
            </span>

            <small>
              {safeTranslate(
                t,
                "vision.hero.vision",
                "VISION"
              )}
            </small>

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

              {safeTranslate(
                t,
                "vision.progress.eyebrow",
                "VISION PROGRESS"
              )}

            </p>

            <h2>

              {safeTranslate(
                t,
                "vision.progress.title",
                "Define Your Direction"
              )}

            </h2>

            <p className="vision-progress-description">

              {safeTranslate(
                t,
                "vision.progress.description",
                "Complete each area to create a clear picture of the life you want."
              )}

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

            {completedSections}/
            {totalSections}{" "}

            {safeTranslate(
              t,
              "vision.progress.areasDefined",
              "areas defined"
            )}

          </span>

          {nextSection ? (

            <button
              type="button"
              onClick={() =>
                scrollToSection(
                  nextSection.id
                )
              }
            >

              {safeTranslate(
                t,
                "vision.progress.continue",
                "Continue"
              )}

              {" →"}

            </button>

          ) : (

            <span className="vision-complete-text">

              ✓{" "}

              {safeTranslate(
                t,
                "vision.progress.complete",
                "Vision complete"
              )}

            </span>

          )}

        </div>

      </section>

      {/* =================================================
          QUICK NAVIGATION
          ================================================= */}

      <section className="vision-navigation">

        {visionSections.map(
          (section) => {

            const complete =
              typeof vision[
                section.id
              ] === "string" &&
              vision[
                section.id
              ].trim().length > 0;

            return (

              <button
                type="button"
                key={section.id}
                className={
                  activeSection ===
                  section.id
                    ? "active"
                    : ""
                }
                onClick={() =>
                  scrollToSection(
                    section.id
                  )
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
          }
        )}

        <button
          type="button"
          className={
            activeSection ===
            "core-values"
              ? "active"
              : ""
          }
          onClick={() =>
            scrollToSection(
              "core-values"
            )
          }
        >

          <span className="vision-nav-number">
            05
          </span>

          <span>
            {safeTranslate(
              t,
              "vision.coreValues.title",
              "Core Values"
            )}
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

        {visionSections.map(
          (section) => (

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

                  {safeTranslate(
                    t,
                    "vision.thinkDeeply",
                    "THINK DEEPLY"
                  )}

                </span>

                <h3>
                  {section.question}
                </h3>

              </div>

              <textarea
                value={
                  vision[
                    section.id
                  ] || ""
                }
                onChange={(event) =>
                  updateField(
                    section.id,
                    event.target.value
                  )
                }
                placeholder={
                  section.placeholder
                }
                maxLength={
                  section.maxLength
                }
                rows={
                  section.id ===
                  "lifeVision"
                    ? 8
                    : 6
                }
              />

              <div className="vision-field-footer">

                <span>

                  {safeTranslate(
                    t,
                    "vision.fieldFooter",
                    "Write honestly and clearly."
                  )}

                </span>

                <strong>

                  {
                    (
                      vision[
                        section.id
                      ] || ""
                    ).length
                  }

                  /
                  {section.maxLength}

                </strong>

              </div>

            </section>

          )
        )}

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

                {safeTranslate(
                  t,
                  "vision.coreValues.eyebrow",
                  "YOUR PRINCIPLES"
                )}

              </p>

              <h2>

                {safeTranslate(
                  t,
                  "vision.coreValues.title",
                  "Core Values"
                )}

              </h2>

            </div>

          </div>

          <div className="vision-question">

            <span>

              {safeTranslate(
                t,
                "vision.coreValues.compass",
                "YOUR COMPASS"
              )}

            </span>

            <h3>

              {safeTranslate(
                t,
                "vision.coreValues.question",
                "What values should guide your life?"
              )}

            </h3>

            <p>

              {safeTranslate(
                t,
                "vision.coreValues.description",
                "Choose the principles that matter most to you."
              )}

            </p>

          </div>

          <div className="values-grid">

            {translatedValues.map(
              (value) => {

                const selected =
                  vision.coreValues.includes(
                    value.key
                  );

                return (

                  <button
                    type="button"
                    key={value.key}
                    className={`value-chip ${
                      selected
                        ? "selected"
                        : ""
                    }`}
                    onClick={() =>
                      toggleValue(
                        value.key
                      )
                    }
                  >

                    <span className="value-chip-icon">

                      {selected
                        ? "✓"
                        : "+"}

                    </span>

                    {value.label}

                  </button>

                );
              }
            )}

          </div>

          {/* =================================================
              CUSTOM VALUE
              ================================================= */}

          <div className="custom-value-form">

            <input
              type="text"
              value={newValue}
              maxLength={40}
              onChange={(event) =>
                setNewValue(
                  event.target.value
                )
              }
              onKeyDown={(event) => {

                if (
                  event.key ===
                  "Enter"
                ) {
                  event.preventDefault();
                  addCustomValue();
                }

              }}
              placeholder={safeTranslate(
                t,
                "vision.coreValues.customPlaceholder",
                "Add your own value..."
              )}
            />

            <button
              type="button"
              className="secondary-button"
              onClick={
                addCustomValue
              }
            >

              +{" "}

              {safeTranslate(
                t,
                "vision.coreValues.addValue",
                "Add Value"
              )}

            </button>

          </div>

          {/* =================================================
              SELECTED VALUES
              ================================================= */}

          {vision.coreValues.length >
            0 && (

            <div className="selected-values">

              <div className="selected-values-header">

                <div>

                  <p className="eyebrow">

                    {safeTranslate(
                      t,
                      "vision.coreValues.selected",
                      "SELECTED"
                    )}

                  </p>

                  <h3>

                    {safeTranslate(
                      t,
                      "vision.coreValues.yourValues",
                      "Your Values"
                    )}

                  </h3>

                </div>

                <span>
                  {
                    vision.coreValues
                      .length
                  }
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

                        {getValueLabel(
                          value,
                          translatedValues
                        )}

                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          removeValue(
                            value
                          )
                        }
                        aria-label={`${safeTranslate(
                          t,
                          "vision.coreValues.remove",
                          "Remove"
                        )} ${value}`}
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

                {safeTranslate(
                  t,
                  "vision.summary.eyebrow",
                  "YOUR VISION"
                )}

              </p>

              <h2>

                {safeTranslate(
                  t,
                  "vision.summary.title",
                  "Vision Summary"
                )}

              </h2>

            </div>

            <div className="summary-status">

              {visionProgress === 100
                ? `✓ ${safeTranslate(
                    t,
                    "vision.summary.complete",
                    "Complete"
                  )}`
                : `${visionProgress}% ${safeTranslate(
                    t,
                    "vision.summary.defined",
                    "defined"
                  )}`}

            </div>

          </div>

          <div className="vision-summary-grid">

            <SummaryItem
              label={safeTranslate(
                t,
                "vision.summary.lifeVision",
                "Life Vision"
              )}
              value={
                vision.lifeVision
              }
              emptyText={safeTranslate(
                t,
                "vision.summary.notDefined",
                "Not defined yet"
              )}
            />

            <SummaryItem
              label={safeTranslate(
                t,
                "vision.summary.mission",
                "Mission"
              )}
              value={
                vision.mission
              }
              emptyText={safeTranslate(
                t,
                "vision.summary.notDefined",
                "Not defined yet"
              )}
            />

            <SummaryItem
              label={safeTranslate(
                t,
                "vision.summary.futureSelf",
                "Future Self"
              )}
              value={
                vision.futureSelf
              }
              emptyText={safeTranslate(
                t,
                "vision.summary.notDefined",
                "Not defined yet"
              )}
            />

            <SummaryItem
              label={safeTranslate(
                t,
                "vision.summary.coreValues",
                "Core Values"
              )}
              value={
                vision.coreValues.length >
                0
                  ? vision.coreValues
                      .map(
                        (value) =>
                          getValueLabel(
                            value,
                            translatedValues
                          )
                      )
                      .join(" • ")
                  : ""
              }
              emptyText={safeTranslate(
                t,
                "vision.summary.notDefined",
                "Not defined yet"
              )}
            />

          </div>

        </section>

        {/* =================================================
            RESET
            ================================================= */}

        <div className="vision-actions">

          <div>

            <p className="eyebrow">

              {safeTranslate(
                t,
                "vision.reset.eyebrow",
                "RESET VISION"
              )}

            </p>

            <p>

              {safeTranslate(
                t,
                "vision.reset.description",
                "Clear your current vision and start again."
              )}

            </p>

          </div>

          <button
            type="button"
            className="danger-button"
            onClick={
              clearVision
            }
          >

            {safeTranslate(
              t,
              "vision.reset.button",
              "Clear Vision"
            )}

          </button>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   GET VALUE LABEL
   ========================================================= */

function getValueLabel(
  value,
  translatedValues
) {
  const found =
    translatedValues.find(
      (item) =>
        item.key === value
    );

  return found
    ? found.label
    : value;
}

/* =========================================================
   SUMMARY ITEM
   ========================================================= */

function SummaryItem({
  label,
  value,
  emptyText,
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
          {emptyText}
        </p>

      )}

    </div>
  );
}

export default Vision;