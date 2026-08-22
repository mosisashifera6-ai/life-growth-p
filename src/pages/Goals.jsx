import { useMemo, useState } from "react";
import "./Goals.css";
import { useGoals } from "../hooks/useGoals";
import { useLanguage } from "../context/LanguageContext";

/* =========================================================
   CONSTANTS
   ========================================================= */

const CATEGORIES = [
  "Personal",
  "Career",
  "Education",
  "Health",
  "Finance",
  "Relationships",
];

const DEFAULT_CATEGORY = "Personal";

const MAX_TITLE_LENGTH = 150;
const MAX_DESCRIPTION_LENGTH = 1000;
const MAX_MILESTONE_LENGTH = 180;

/* =========================================================
   GOALS PAGE TRANSLATIONS
   ========================================================= */

const GOALS_TRANSLATIONS = {
  en: {
    heroKicker: "LONG-TERM DIRECTION",
    heroTitle1: "Turn your vision",
    heroTitle2: "into progress.",
    heroDescription:
      "Define meaningful goals, break them into milestones, and build the future one deliberate step at a time.",

    totalGoals: "TOTAL GOALS",
    totalGoalsDescription: "Goals you're building",

    active: "ACTIVE",
    activeDescription: "Currently in progress",

    completed: "COMPLETED",
    completedDescription: "Goals achieved",

    averageProgress: "AVERAGE PROGRESS",
    averageProgressDescription: "Across all goals",

    editGoal: "EDIT GOAL",
    newGoal: "NEW GOAL",

    refineGoal: "Refine your goal",
    createMeaningfulGoal: "Create a meaningful goal",

    refineDescription:
      "Make it specific enough to guide your daily actions.",

    createDescription:
      "Make it specific enough to guide your daily actions.",

    cancelEditing: "Cancel editing",

    goalTitle: "Goal title",
    goalTitlePlaceholder:
      "e.g. Become a professional software engineer",

    whyMatter: "Why does this matter?",
    descriptionPlaceholder:
      "Describe why this goal matters and what achieving it will change.",

    area: "Area",
    targetDate: "Target date",

    saveChanges: "Save Changes",
    createGoal: "+ Create Goal",
    cancel: "Cancel",

    yourDirection: "YOUR DIRECTION",
    goals: "Goals",
    goalsDescription:
      "The outcomes you're intentionally working toward.",

    goal: "goal",
    goalsPlural: "goals",

    emptyTitle: "Your future starts here.",
    emptyDescription:
      "Create your first meaningful goal and turn your vision into something you can act on.",

    edit: "Edit goal",
    delete: "Delete goal",

    completedStatus: "Completed",
    activeStatus: "Active",

    currentProgress: "CURRENT PROGRESS",
    adjustProgress: "Adjust progress manually",

    milestones: "Milestones",
    breakItDown: "BREAK IT DOWN",
    milestonesCompleted: "milestones completed",

    addMilestonesEmpty:
      "Add milestones to make this goal actionable.",

    addMilestonePlaceholder: "Add a milestone...",
    add: "+ Add",

    untitledGoal: "Untitled Goal",
    untitledMilestone: "Untitled milestone",

    markMilestoneIncomplete:
      "Mark milestone incomplete",

    completeMilestone: "Complete milestone",

    deleteMilestone: "Delete milestone",

    reopenGoal: "↻ Reopen Goal",
    markComplete: "✓ Mark Complete",

    confirmDelete:
      "Are you sure you want to permanently delete this goal?",

    categories: {
      Personal: "Personal",
      Career: "Career",
      Education: "Education",
      Health: "Health",
      Finance: "Finance",
      Relationships: "Relationships",
    },
  },

  om: {
    heroKicker: "QAJEE LCHA YEROO DHEERAA",
    heroTitle1: "Mul'ata kee",
    heroTitle2: "gara adeemsaatti jijjiiri.",
    heroDescription:
      "Kaayyoo hiika qabu kaa'i, gara milestooneetti qoodi, fuuldura kee tarkaanfii itti yaadame tokko tokkoon ijaari.",

    totalGoals: "KAAYYOO HUNDA",
    totalGoalsDescription: "Kaayyoo ati ijaaraa jirtu",

    active: "HOJII IRRA",
    activeDescription: "Amma adeemsa irra jiru",

    completed: "XUMURAME",
    completedDescription: "Kaayyoo galmaan ga'ame",

    averageProgress: "ADEEMSA GIDDU-GALEESSAA",
    averageProgressDescription: "Kaayyoo hunda irratti",

    editGoal: "KAAYYOO GULAALI",
    newGoal: "KAAYYOO HAARAA",

    refineGoal: "Kaayyoo kee fooyyeessi",
    createMeaningfulGoal: "Kaayyoo hiika qabu uumi",

    refineDescription:
      "Hojii guyyaa guyyaa kee qajeelchuuf ifaafi murtaa'aa godhi.",

    createDescription:
      "Hojii guyyaa guyyaa kee qajeelchuuf ifaafi murtaa'aa godhi.",

    cancelEditing: "Gulaaluu dhiisi",

    goalTitle: "Mata-duree kaayyoo",
    goalTitlePlaceholder:
      "fakkeenyaaf: Injiinarii software ogummaa qabu ta'uu",

    whyMatter: "Maaliif kun barbaachisaa dha?",
    descriptionPlaceholder:
      "Kaayyoon kun maaliif akka barbaachisaa ta'eefi yoo galmaan ga'am maal akka jijjiiru ibsi.",

    area: "Kutaa",
    targetDate: "Guyyaa galmaa",

    saveChanges: "Jijjiirama Olkaa'i",
    createGoal: "+ Kaayyoo Uumi",
    cancel: "Haqi",

    yourDirection: "QAJEE LCHA KEE",
    goals: "Kaayyoo",
    goalsDescription:
      "Bu'aawwan ati kaayyoodhaan irratti hojjechaa jirtu.",

    goal: "kaayyoo",
    goalsPlural: "kaayyoo",

    emptyTitle: "Fuuldurri kee as irraa jalqaba.",
    emptyDescription:
      "Kaayyoo hiika qabu isa jalqabaa uumi; mul'ata kee gara waan irratti hojjechuu dandeessutti jijjiiri.",

    edit: "Kaayyoo gulaali",
    delete: "Kaayyoo haqi",

    completedStatus: "Xumurame",
    activeStatus: "Hojii irra",

    currentProgress: "ADEEMSA AMMAA",
    adjustProgress: "Adeemsa harkaan sirreessi",

    milestones: "Milestoonee",
    breakItDown: "GARA KUTAATTI QOQI",
    milestonesCompleted: "milestoonee xumurame",

    addMilestonesEmpty:
      "Kaayyoo kana hojii irra oolchuuf milestoonee dabali.",

    addMilestonePlaceholder: "Milestoonee dabali...",
    add: "+ Dabali",

    untitledGoal: "Kaayyoo Mata-duree Hin Qabne",
    untitledMilestone: "Milestoonee mata-duree hin qabne",

    markMilestoneIncomplete:
      "Milestoonee akka hin xumuramne mallatteessi",

    completeMilestone:
      "Milestoonee xumuri",

    deleteMilestone:
      "Milestoonee haqi",

    reopenGoal: "↻ Kaayyoo Irra Deebi'i",
    markComplete: "✓ Xumurame Jedhi",

    confirmDelete:
      "Dhugumaan kaayyoo kana guutummaatti haquu barbaaddaa?",

    categories: {
      Personal: "Dhuunfaa",
      Career: "Hojii",
      Education: "Barnoota",
      Health: "Fayyaa",
      Finance: "Maallaqa",
      Relationships: "Hariiroo",
    },
  },

  am: {
    heroKicker: "የረጅም ጊዜ አቅጣጫ",
    heroTitle1: "ራዕይህን",
    heroTitle2: "ወደ እድገት ቀይር።",
    heroDescription:
      "ትርጉም ያላቸውን ግቦች ግለጽ፣ ወደ ደረጃዎች ከፋፍላቸው እና ወደፊትህን በተሰላ እርምጃ ገንባ።",

    totalGoals: "ጠቅላላ ግቦች",
    totalGoalsDescription: "እየገነባሃቸው ያሉ ግቦች",

    active: "ንቁ",
    activeDescription: "በአሁኑ ጊዜ በሂደት ላይ",

    completed: "ተጠናቋል",
    completedDescription: "የተሳኩ ግቦች",

    averageProgress: "አማካይ እድገት",
    averageProgressDescription: "በሁሉም ግቦች",

    editGoal: "ግብ አርትዕ",
    newGoal: "አዲስ ግብ",

    refineGoal: "ግብህን አሻሽል",
    createMeaningfulGoal: "ትርጉም ያለው ግብ ፍጠር",

    refineDescription:
      "የዕለት ተግባራትህን እንዲመራ በቂ ግልጽ አድርገው።",

    createDescription:
      "የዕለት ተግባራትህን እንዲመራ በቂ ግልጽ አድርገው።",

    cancelEditing: "አርትዖትን ሰርዝ",

    goalTitle: "የግብ ርዕስ",
    goalTitlePlaceholder:
      "ለምሳሌ፦ ፕሮፌሽናል ሶፍትዌር ኢንጂነር መሆን",

    whyMatter: "ይህ ለምን አስፈላጊ ነው?",
    descriptionPlaceholder:
      "ይህ ግብ ለምን አስፈላጊ እንደሆነ እና ሲሳካ ምን እንደሚቀይር ግለጽ።",

    area: "ዘርፍ",
    targetDate: "የታለመበት ቀን",

    saveChanges: "ለውጦችን አስቀምጥ",
    createGoal: "+ ግብ ፍጠር",
    cancel: "ሰርዝ",

    yourDirection: "የእርስዎ አቅጣጫ",
    goals: "ግቦች",
    goalsDescription:
      "በዓላማ ላይ እየሰራህባቸው ያሉ ውጤቶች።",

    goal: "ግብ",
    goalsPlural: "ግቦች",

    emptyTitle: "የወደፊትህ እዚህ ይጀምራል።",
    emptyDescription:
      "የመጀመሪያ ትርጉም ያለውን ግብህን ፍጠር እና ራዕይህን ወደ ተግባር ቀይር።",

    edit: "ግብ አርትዕ",
    delete: "ግብ ሰርዝ",

    completedStatus: "ተጠናቋል",
    activeStatus: "ንቁ",

    currentProgress: "የአሁኑ እድገት",
    adjustProgress: "እድገትን በእጅ አስተካክል",

    milestones: "የግብ ደረጃዎች",
    breakItDown: "ወደ ደረጃዎች ከፋፍለው",
    milestonesCompleted: "ደረጃዎች ተጠናቀዋል",

    addMilestonesEmpty:
      "ይህን ግብ ተግባራዊ ለማድረግ ደረጃዎችን ጨምር።",

    addMilestonePlaceholder: "የግብ ደረጃ ጨምር...",
    add: "+ ጨምር",

    untitledGoal: "ርዕስ የሌለው ግብ",
    untitledMilestone: "ርዕስ የሌለው ደረጃ",

    markMilestoneIncomplete:
      "ደረጃውን እንዳልተጠናቀቀ ምልክት አድርግ",

    completeMilestone:
      "ደረጃውን አጠናቅ",

    deleteMilestone:
      "ደረጃውን ሰርዝ",

    reopenGoal: "↻ ግብን እንደገና ክፈት",
    markComplete: "✓ እንደተጠናቀቀ ምልክት አድርግ",

    confirmDelete:
      "ይህን ግብ ለዘላለም መሰረዝ እንደምትፈልግ እርግጠኛ ነህ?",

    categories: {
      Personal: "የግል",
      Career: "ሙያ",
      Education: "ትምህርት",
      Health: "ጤና",
      Finance: "ፋይናንስ",
      Relationships: "ግንኙነቶች",
    },
  },
};

/* =========================================================
   SAFE HELPERS
   ========================================================= */

function safeString(value, fallback = "") {
  if (typeof value === "string") {
    return value;
  }

  if (value === null || value === undefined) {
    return fallback;
  }

  return String(value);
}

function clampProgress(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) {
    return 0;
  }

  return Math.min(
    100,
    Math.max(0, Math.round(number))
  );
}

function normalizeCategory(category) {
  return CATEGORIES.includes(category)
    ? category
    : DEFAULT_CATEGORY;
}

function normalizeMilestones(milestones) {
  if (!Array.isArray(milestones)) {
    return [];
  }

  return milestones.filter(
    (milestone) =>
      milestone &&
      typeof milestone === "object"
  );
}

function getGoalId(goal) {
  return goal?.id ?? null;
}

function isGoalCompleted(goal) {
  return (
    safeString(goal?.status).toLowerCase() ===
      "completed" ||
    clampProgress(goal?.progress) >= 100
  );
}

/* =========================================================
   GOALS
   ========================================================= */

function Goals() {
  const {
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    completeGoal,
    reopenGoal,
    addMilestone,
    toggleMilestone,
    deleteMilestone,
  } = useGoals();

  /* =======================================================
     LANGUAGE
     ======================================================= */

  const { language } = useLanguage();

  const text =
    GOALS_TRANSLATIONS[language] ||
    GOALS_TRANSLATIONS.en;

  /* =======================================================
     SAFE GOALS
     ======================================================= */

  const safeGoals = useMemo(() => {
    if (!Array.isArray(goals)) {
      return [];
    }

    return goals.filter(
      (goal) =>
        goal &&
        typeof goal === "object"
    );
  }, [goals]);

  /* =======================================================
     FORM STATE
     ======================================================= */

  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState(DEFAULT_CATEGORY);

  const [deadline, setDeadline] =
    useState("");

  const [editingGoalId, setEditingGoalId] =
    useState(null);

  const [milestoneInputs, setMilestoneInputs] =
    useState({});

  /* =======================================================
     STATISTICS
     ======================================================= */

  const stats = useMemo(() => {
    const total = safeGoals.length;

    const completed = safeGoals.filter(
      (goal) => isGoalCompleted(goal)
    ).length;

    const active = Math.max(
      0,
      total - completed
    );

    const progressTotal =
      safeGoals.reduce(
        (sum, goal) =>
          sum + getGoalProgress(goal),
        0
      );

    const average =
      total > 0
        ? Math.round(
            progressTotal / total
          )
        : 0;

    return {
      total,
      active,
      completed,
      average:
        clampProgress(average),
    };
  }, [safeGoals]);

  /* =======================================================
     CLEAR FORM
     ======================================================= */

  const clearForm = () => {
    setTitle("");
    setDescription("");
    setCategory(DEFAULT_CATEGORY);
    setDeadline("");
  };

  /* =======================================================
     CANCEL EDIT
     ======================================================= */

  const cancelEdit = () => {
    setEditingGoalId(null);
    clearForm();
  };

  /* =======================================================
     SUBMIT
     ======================================================= */

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle =
      safeString(title).trim();

    if (!cleanTitle) {
      return;
    }

    const cleanDescription =
      safeString(description).trim();

    const cleanCategory =
      normalizeCategory(category);

    const cleanDeadline =
      safeString(deadline).trim();

    const data = {
      title: cleanTitle.slice(
        0,
        MAX_TITLE_LENGTH
      ),

      description:
        cleanDescription.slice(
          0,
          MAX_DESCRIPTION_LENGTH
        ),

      category: cleanCategory,

      deadline: cleanDeadline,
    };

    if (editingGoalId !== null) {
      updateGoal(
        editingGoalId,
        data
      );

      cancelEdit();

      return;
    }

    addGoal(data);

    clearForm();
  };

  /* =======================================================
     EDIT
     ======================================================= */

  const handleEditGoal = (goal) => {
    if (!goal) {
      return;
    }

    const goalId =
      getGoalId(goal);

    if (
      goalId === null ||
      goalId === undefined
    ) {
      return;
    }

    setEditingGoalId(goalId);

    setTitle(
      safeString(goal.title)
    );

    setDescription(
      safeString(goal.description)
    );

    setCategory(
      normalizeCategory(
        goal.category
      )
    );

    setDeadline(
      safeString(goal.deadline)
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     DELETE
     ======================================================= */

  const handleDeleteGoal = (
    goalId
  ) => {
    if (
      goalId === null ||
      goalId === undefined
    ) {
      return;
    }

    const confirmed =
      window.confirm(
        text.confirmDelete
      );

    if (!confirmed) {
      return;
    }

    deleteGoal(goalId);

    if (
      editingGoalId === goalId
    ) {
      cancelEdit();
    }

    setMilestoneInputs(
      (current) => {
        const next = {
          ...current,
        };

        delete next[goalId];

        return next;
      }
    );
  };

  /* =======================================================
     GOAL PROGRESS
     ======================================================= */

  function getGoalProgress(goal) {
    const milestones =
      normalizeMilestones(
        goal?.milestones
      );

    if (milestones.length > 0) {
      const completedMilestones =
        milestones.filter(
          (milestone) =>
            milestone?.completed ===
            true
        ).length;

      return clampProgress(
        Math.round(
          (completedMilestones /
            milestones.length) *
            100
        )
      );
    }

    return clampProgress(
      goal?.progress
    );
  }

  /* =======================================================
     MANUAL PROGRESS
     ======================================================= */

  const handleProgressChange = (
    goalId,
    value
  ) => {
    if (
      goalId === null ||
      goalId === undefined
    ) {
      return;
    }

    const progress =
      clampProgress(value);

    updateGoal(
      goalId,
      {
        progress,
      }
    );
  };

  /* =======================================================
     MILESTONE INPUT
     ======================================================= */

  const handleMilestoneInputChange = (
    goalId,
    value
  ) => {
    setMilestoneInputs(
      (current) => ({
        ...current,

        [goalId]:
          safeString(value).slice(
            0,
            MAX_MILESTONE_LENGTH
          ),
      })
    );
  };

  /* =======================================================
     ADD MILESTONE
     ======================================================= */

  const handleAddMilestone = (
    goalId
  ) => {
    if (
      goalId === null ||
      goalId === undefined
    ) {
      return;
    }

    const value =
      safeString(
        milestoneInputs[goalId]
      ).trim();

    if (!value) {
      return;
    }

    addMilestone(
      goalId,
      value.slice(
        0,
        MAX_MILESTONE_LENGTH
      )
    );

    setMilestoneInputs(
      (current) => ({
        ...current,
        [goalId]: "",
      })
    );
  };

  /* =======================================================
     MILESTONE ENTER
     ======================================================= */

  const handleMilestoneKeyDown = (
    event,
    goalId
  ) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();

    handleAddMilestone(goalId);
  };

  /* =======================================================
     MILESTONE STATS
     ======================================================= */

  const getMilestoneStats = (
    goal
  ) => {
    const milestones =
      normalizeMilestones(
        goal?.milestones
      );

    const total =
      milestones.length;

    const completed =
      milestones.filter(
        (milestone) =>
          milestone?.completed ===
          true
      ).length;

    const progress =
      total > 0
        ? Math.round(
            (completed / total) *
              100
          )
        : clampProgress(
            goal?.progress
          );

    return {
      total,
      completed,
      progress:
        clampProgress(progress),
    };
  };

  /* =======================================================
     DATE FORMAT
     ======================================================= */

  const formatDeadline = (
    date
  ) => {
    const cleanDate =
      safeString(date).trim();

    if (!cleanDate) {
      return "";
    }

    const parsed =
      new Date(
        `${cleanDate}T00:00:00`
      );

    if (
      Number.isNaN(
        parsed.getTime()
      )
    ) {
      return cleanDate;
    }

    return parsed.toLocaleDateString(
      language === "om"
        ? "om-ET"
        : language === "am"
        ? "am-ET"
        : "en-US",
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  /* =======================================================
     DEADLINE STATE
     ======================================================= */

  const getDeadlineState = (
    deadlineValue,
    completed = false
  ) => {
    const cleanDeadline =
      safeString(
        deadlineValue
      ).trim();

    if (!cleanDeadline) {
      return "none";
    }

    if (completed) {
      return "normal";
    }

    const target =
      new Date(
        `${cleanDeadline}T00:00:00`
      );

    if (
      Number.isNaN(
        target.getTime()
      )
    ) {
      return "none";
    }

    const today =
      new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    target.setHours(
      0,
      0,
      0,
      0
    );

    if (target < today) {
      return "overdue";
    }

    const difference =
      Math.ceil(
        (target - today) /
          (1000 *
            60 *
            60 *
            24)
      );

    if (difference <= 7) {
      return "soon";
    }

    return "normal";
  };

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="goals-page">

      {/* ===================================================
          HERO
          =================================================== */}

      <section className="goals-hero">

        <div className="goals-hero-content">

          <div className="goals-kicker">
            <span className="goals-kicker-dot" />

            {text.heroKicker}
          </div>

          <h1>
            {text.heroTitle1}

            <span>
              {" "}
              {text.heroTitle2}
            </span>
          </h1>

          <p>
            {text.heroDescription}
          </p>

        </div>

        <div className="goals-hero-symbol">
          ◎
        </div>

      </section>

      {/* ===================================================
          STATISTICS
          =================================================== */}

      <section className="goals-stats">

        <div className="goal-stat-card">

          <span className="goal-stat-label">
            {text.totalGoals}
          </span>

          <strong>
            {stats.total}
          </strong>

          <small>
            {text.totalGoalsDescription}
          </small>

        </div>

        <div className="goal-stat-card">

          <span className="goal-stat-label">
            {text.active}
          </span>

          <strong>
            {stats.active}
          </strong>

          <small>
            {text.activeDescription}
          </small>

        </div>

        <div className="goal-stat-card">

          <span className="goal-stat-label">
            {text.completed}
          </span>

          <strong>
            {stats.completed}
          </strong>

          <small>
            {text.completedDescription}
          </small>

        </div>

        <div className="goal-stat-card goal-stat-progress">

          <span className="goal-stat-label">
            {text.averageProgress}
          </span>

          <strong>
            {stats.average}%
          </strong>

          <small>
            {text.averageProgressDescription}
          </small>

        </div>

      </section>

      {/* ===================================================
          CREATE / EDIT GOAL
          =================================================== */}

      <section className="goal-builder dashboard-card">

        <div className="goal-builder-header">

          <div>

            <p className="eyebrow">
              {editingGoalId !== null
                ? text.editGoal
                : text.newGoal}
            </p>

            <h2>
              {editingGoalId !== null
                ? text.refineGoal
                : text.createMeaningfulGoal}
            </h2>

            <p>
              {editingGoalId !== null
                ? text.refineDescription
                : text.createDescription}
            </p>

          </div>

          {editingGoalId !== null && (
            <button
              type="button"
              className="goal-cancel-top"
              onClick={cancelEdit}
            >
              {text.cancelEditing}
            </button>
          )}

        </div>

        <form
          className="goal-form"
          onSubmit={handleSubmit}
        >

          {/* TITLE */}

          <div className="form-group form-group-full">

            <label htmlFor="goal-title">
              {text.goalTitle}
            </label>

            <input
              id="goal-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(
                  event.target.value.slice(
                    0,
                    MAX_TITLE_LENGTH
                  )
                )
              }
              placeholder={
                text.goalTitlePlaceholder
              }
              maxLength={
                MAX_TITLE_LENGTH
              }
              autoComplete="off"
              required
            />

          </div>

          {/* DESCRIPTION */}

          <div className="form-group form-group-full">

            <label htmlFor="goal-description">
              {text.whyMatter}
            </label>

            <textarea
              id="goal-description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value.slice(
                    0,
                    MAX_DESCRIPTION_LENGTH
                  )
                )
              }
              placeholder={
                text.descriptionPlaceholder
              }
              rows={4}
              maxLength={
                MAX_DESCRIPTION_LENGTH
              }
            />

          </div>

          {/* CATEGORY + DEADLINE */}

          <div className="goal-form-grid">

            <div className="form-group">

              <label htmlFor="goal-category">
                {text.area}
              </label>

              <select
                id="goal-category"
                value={category}
                onChange={(event) =>
                  setCategory(
                    normalizeCategory(
                      event.target.value
                    )
                  )
                }
              >
                {CATEGORIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {
                        text.categories[
                          item
                        ]
                      }
                    </option>
                  )
                )}
              </select>

            </div>

            <div className="form-group">

              <label htmlFor="goal-deadline">
                {text.targetDate}
              </label>

              <input
                id="goal-deadline"
                type="date"
                value={deadline}
                onChange={(event) =>
                  setDeadline(
                    event.target.value
                  )
                }
              />

            </div>

          </div>

          {/* ACTIONS */}

          <div className="goal-form-actions">

            <button
              type="submit"
              className="primary-button"
              disabled={!title.trim()}
            >
              {editingGoalId !== null
                ? text.saveChanges
                : text.createGoal}
            </button>

            {editingGoalId !== null && (
              <button
                type="button"
                className="secondary-button"
                onClick={cancelEdit}
              >
                {text.cancel}
              </button>
            )}

          </div>

        </form>

      </section>

      {/* ===================================================
          GOALS SECTION
          =================================================== */}

      <section className="goals-section">

        <div className="goals-section-header">

          <div>

            <p className="eyebrow">
              {text.yourDirection}
            </p>

            <h2>
              {text.goals}
            </h2>

            <p>
              {text.goalsDescription}
            </p>

          </div>

          <div className="goals-count">

            {safeGoals.length}

            <span>
              {safeGoals.length === 1
                ? ` ${text.goal}`
                : ` ${text.goalsPlural}`}
            </span>

          </div>

        </div>

        {/* =================================================
            EMPTY STATE
            ================================================= */}

        {safeGoals.length === 0 ? (

          <div className="goal-empty-state dashboard-card">

            <div className="empty-icon">
              ◎
            </div>

            <h3>
              {text.emptyTitle}
            </h3>

            <p>
              {text.emptyDescription}
            </p>

          </div>

        ) : (

          <div className="goals-grid">

            {safeGoals.map((goal) => {

              const goalId =
                getGoalId(goal);

              const {
                total,
                completed,
                progress,
              } =
                getMilestoneStats(
                  goal
                );

              const isCompleted =
                isGoalCompleted(
                  goal
                );

              const deadlineState =
                getDeadlineState(
                  goal?.deadline,
                  isCompleted
                );

              const goalTitle =
                safeString(
                  goal?.title,
                  text.untitledGoal
                );

              const goalDescription =
                safeString(
                  goal?.description
                );

              const goalCategory =
                normalizeCategory(
                  goal?.category
                );

              const milestones =
                normalizeMilestones(
                  goal?.milestones
                );

              return (

                <article
                  className={`goal-card dashboard-card ${
                    isCompleted
                      ? "goal-card-completed"
                      : ""
                  }`}
                  key={
                    goalId ??
                    `goal-${goalTitle}`
                  }
                >

                  {/* =====================================
                      TOP
                      ===================================== */}

                  <div className="goal-card-top">

                    <div className="goal-card-category">

                      <span>
                        {
                          text.categories[
                            goalCategory
                          ]
                        }
                      </span>

                    </div>

                    <div className="goal-card-actions">

                      <button
                        type="button"
                        onClick={() =>
                          handleEditGoal(
                            goal
                          )
                        }
                        aria-label={
                          text.edit
                        }
                        title={
                          text.edit
                        }
                      >
                        ✎
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() =>
                          handleDeleteGoal(
                            goalId
                          )
                        }
                        aria-label={
                          text.delete
                        }
                        title={
                          text.delete
                        }
                      >
                        ×
                      </button>

                    </div>

                  </div>

                  {/* =====================================
                      TITLE
                      ===================================== */}

                  <h3 className="goal-card-title">
                    {goalTitle}
                  </h3>

                  {/* =====================================
                      DESCRIPTION
                      ===================================== */}

                  {goalDescription && (
                    <p className="goal-card-description">
                      {goalDescription}
                    </p>
                  )}

                  {/* =====================================
                      META
                      ===================================== */}

                  <div className="goal-card-meta">

                    <span
                      className={`goal-status ${
                        isCompleted
                          ? "completed"
                          : "active"
                      }`}
                    >

                      <span>
                        {isCompleted
                          ? "✓"
                          : "●"}
                      </span>

                      {isCompleted
                        ? text.completedStatus
                        : text.activeStatus}

                    </span>

                    {safeString(
                      goal?.deadline
                    ).trim() && (
                      <span
                        className={`goal-deadline ${deadlineState}`}
                      >

                        <span>
                          ◷
                        </span>

                        {formatDeadline(
                          goal.deadline
                        )}

                      </span>
                    )}

                  </div>

                  {/* =====================================
                      PROGRESS
                      ===================================== */}

                  <div className="goal-progress-section">

                    <div className="goal-progress-header">

                      <div>

                        <span>
                          {text.currentProgress}
                        </span>

                        <strong>
                          {progress}%
                        </strong>

                      </div>

                      <div
                        className="goal-progress-circle"
                        style={{
                          "--progress": `${progress}%`,
                        }}
                      >
                        <span>
                          {progress}
                        </span>
                      </div>

                    </div>

                    <div className="goal-progress-track">

                      <div
                        className="goal-progress-fill"
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>

                    {/* MANUAL PROGRESS */}

                    {total === 0 ? (

                      <div className="manual-progress">

                        <input
                          type="range"
                          min="0"
                          max="100"
                          step="1"
                          value={progress}
                          onChange={(
                            event
                          ) =>
                            handleProgressChange(
                              goalId,
                              event
                                .target
                                .value
                            )
                          }
                          aria-label={`${text.currentProgress}: ${goalTitle}`}
                        />

                        <small>
                          {text.adjustProgress}
                        </small>

                      </div>

                    ) : (

                      <small className="progress-source">

                        {completed}
                        /
                        {total}{" "}
                        {text.milestonesCompleted}

                      </small>

                    )}

                  </div>

                  {/* =====================================
                      MILESTONES
                      ===================================== */}

                  <div className="goal-milestones">

                    <div className="milestones-header">

                      <div>

                        <p className="eyebrow">
                          {text.breakItDown}
                        </p>

                        <h4>
                          {text.milestones}
                        </h4>

                      </div>

                      <span className="milestone-count">
                        {completed}/
                        {total}
                      </span>

                    </div>

                    {/* EMPTY */}

                    {total === 0 ? (

                      <div className="milestone-empty">

                        <span>
                          +
                        </span>

                        <p>
                          {
                            text.addMilestonesEmpty
                          }
                        </p>

                      </div>

                    ) : (

                      <div className="milestone-list">

                        {milestones.map(
                          (
                            milestone,
                            index
                          ) => {

                            const milestoneId =
                              milestone?.id ??
                              `milestone-${index}`;

                            const milestoneTitle =
                              safeString(
                                milestone?.title,
                                text.untitledMilestone
                              );

                            const milestoneCompleted =
                              milestone?.completed ===
                              true;

                            return (

                              <div
                                className={`milestone-item ${
                                  milestoneCompleted
                                    ? "completed"
                                    : ""
                                }`}
                                key={
                                  milestoneId
                                }
                              >

                                <button
                                  type="button"
                                  className={`milestone-check ${
                                    milestoneCompleted
                                      ? "checked"
                                      : ""
                                  }`}
                                  onClick={() =>
                                    toggleMilestone(
                                      goalId,
                                      milestoneId
                                    )
                                  }
                                  aria-label={
                                    milestoneCompleted
                                      ? text.markMilestoneIncomplete
                                      : text.completeMilestone
                                  }
                                >
                                  {milestoneCompleted
                                    ? "✓"
                                    : ""}
                                </button>

                                <span>
                                  {
                                    milestoneTitle
                                  }
                                </span>

                                <button
                                  type="button"
                                  className="milestone-delete"
                                  onClick={() =>
                                    deleteMilestone(
                                      goalId,
                                      milestoneId
                                    )
                                  }
                                  aria-label={
                                    text.deleteMilestone
                                  }
                                  title={
                                    text.deleteMilestone
                                  }
                                >
                                  ×
                                </button>

                              </div>

                            );
                          }
                        )}

                      </div>

                    )}

                    {/* ADD MILESTONE */}

                    <div className="milestone-add">

                      <input
                        type="text"
                        value={
                          milestoneInputs[
                            goalId
                          ] || ""
                        }
                        onChange={(
                          event
                        ) =>
                          handleMilestoneInputChange(
                            goalId,
                            event.target
                              .value
                          )
                        }
                        onKeyDown={(
                          event
                        ) =>
                          handleMilestoneKeyDown(
                            event,
                            goalId
                          )
                        }
                        placeholder={
                          text.addMilestonePlaceholder
                        }
                        maxLength={
                          MAX_MILESTONE_LENGTH
                        }
                        autoComplete="off"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          handleAddMilestone(
                            goalId
                          )
                        }
                        disabled={
                          !safeString(
                            milestoneInputs[
                              goalId
                            ]
                          ).trim()
                        }
                      >
                        {text.add}
                      </button>

                    </div>

                  </div>

                  {/* =====================================
                      FOOTER
                      ===================================== */}

                  <div className="goal-card-footer">

                    {isCompleted ? (

                      <button
                        type="button"
                        className="goal-reopen-button"
                        onClick={() =>
                          reopenGoal(
                            goalId
                          )
                        }
                      >
                        {text.reopenGoal}
                      </button>

                    ) : (

                      <button
                        type="button"
                        className="goal-complete-button"
                        onClick={() =>
                          completeGoal(
                            goalId
                          )
                        }
                      >
                        {text.markComplete}
                      </button>

                    )}

                  </div>

                </article>

              );
            })}

          </div>

        )}

      </section>

    </div>
  );
}

export default Goals;