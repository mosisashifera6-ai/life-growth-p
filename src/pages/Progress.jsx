import { useEffect, useMemo, useState } from "react";
import "./Progress.css";

import { useLanguage } from "../context/LanguageContext";

/* =========================================================
   STORAGE
   ========================================================= */

const DAILY_PLANNER_STORAGE_KEY =
  "lifeGrowth_dailyPlanner";

const GOALS_STORAGE_KEYS = [
  "lifeGrowth_goals",
  "lifeGrowthGoals",
  "goals",
];

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const PROGRESS_TRANSLATIONS = {
  en: {
    personalGrowthAnalytics: "PERSONAL GROWTH ANALYTICS",

    heroTitle: "Know where you are.",
    heroTitleAccent: "Build where you're going.",
    heroDescription:
      "Your progress is not one number. It is the result of the goals you pursue, the habits you repeat, and the actions you take every day.",

    lifeScore: "LIFE SCORE",

    currentPosition: "CURRENT POSITION",

    excellentMomentum: "Excellent Momentum",
    excellentMomentumDescription:
      "You are consistently moving toward the life you want.",

    strongMomentum: "Strong Momentum",
    strongMomentumDescription:
      "Your actions are creating meaningful progress.",

    growing: "Growing",
    growingDescription:
      "You are making progress. Keep building consistency.",

    building: "Building",
    buildingDescription:
      "Small consistent actions are starting to compound.",

    readyToBegin: "Ready to Begin",
    readyToBeginDescription:
      "Set a direction and start taking deliberate action.",

    goalProgress: "GOAL PROGRESS",
    averageAcrossGoals: "Average across goals",

    goalsCompleted: "GOALS COMPLETED",
    of: "of",

    dailyActivity: "DAILY ACTIVITY",
    tasksHabitsToday: "Tasks + habits today",

    milestones: "MILESTONES",

    yourPosition: "YOUR POSITION",
    overallGrowth: "Overall Growth",

    starting: "Starting",
    buildingScale: "Building",
    growingScale: "Growing",
    strong: "Strong",
    excellent: "Excellent",

    goals: "Goals",
    tasks: "Tasks",
    habits: "Habits",

    distribution: "DISTRIBUTION",
    goalMomentum: "Goal Momentum",

    longTermDirection: "LONG-TERM DIRECTION",
    goalProgressTitle: "Goal Progress",
    goalProgressDescription:
      "See how each important outcome is moving forward.",

    goal: "goal",
    goalsPlural: "goals",

    progressStoryStarts:
      "Your progress story starts here.",
    createFirstGoal:
      "Create your first goal and your progress will appear here.",

    general: "General",

    today: "TODAY",
    dailyActivityTitle: "Daily Activity",
    dailyActivityDescription:
      "Your small actions create your long-term results.",

    tasksCompleted: "Tasks Completed",
    habitsCompleted: "Habits Completed",
    dailyScore: "Daily Score",

    tasksCompletedMessage:
      "tasks completed",
    habitsCompletedMessage:
      "habits completed",
    noTasksRecorded:
      "No tasks recorded yet.",
    noHabitsRecorded:
      "No habits recorded yet.",

    combinedActivity:
      "Your combined activity level for today.",

    execution: "EXECUTION",
    milestoneProgress: "Milestone Progress",
    milestoneDescription:
      "Your goals become achievable when broken into smaller actions.",

    completed: "Completed",
    overall: "Overall",

    focus: "FOCUS",
    needsAttention: "Needs Attention",

    nothingNeedsAttention:
      "Nothing needs attention right now.",

    yourJourney: "YOUR JOURNEY",

    consistencyWorks:
      "You are proving that consistency works.",
    nextAchievement:
      "Your next achievement is waiting.",

    completedGoalMessage:
      "You have completed",
    keepTurning:
      "Keep turning intention into action.",
    keepWorking:
      "Keep working on your goals. Every completed milestone moves you closer.",

    completeOverview: "COMPLETE OVERVIEW",
    allGoals: "All Goals",

    noGoalsYet: "No goals yet",
    addGoal:
      "Add a goal to start measuring your long-term progress.",

    statusCompleted: "✓ Completed",
    statusActive: "● Active",

    target: "Target",

    keepGoing: "KEEP GOING",
    finalTitle:
      "Progress is built one deliberate action at a time.",
    finalDescription:
      "You do not need to have everything figured out. You only need to keep moving in the right direction.",
  },

  om: {
    personalGrowthAnalytics:
      "XIINXALA GUDDINA JIREENYAA",

    heroTitle: "Eessa akka jirtu beeki.",
    heroTitleAccent: "Gara deemtu ijaari.",
    heroDescription:
      "Guddinni kee lakkoofsa tokko qofa miti. Inni galmawwan hordoftu, amala irra deddeebitu fi hojii guyyaa guyyaan hojjettu irraa dhufa.",

    lifeScore: "QABXII JIREENYAA",

    currentPosition: "HAALA AMMA JIRTU",

    excellentMomentum: "Guddina Olaanaa",
    excellentMomentumDescription:
      "Yeroo hunda gara jireenya barbaadduutti tarkaanfachaa jirta.",

    strongMomentum: "Guddina Jabaa",
    strongMomentumDescription:
      "Hojiiwwan kee guddina hiika qabu uumaa jiru.",

    growing: "Guddachaa Jira",
    growingDescription:
      "Guddina gochaa jirta. Itti fufiinsaa kee cimsuu itti fufi.",

    building: "Ijaaramaa Jira",
    buildingDescription:
      "Tarkaanfiiwwan xixiqqoo fi itti fufiinsaan bu'aa guddaa uumaa jiru.",

    readyToBegin: "Jalqabuuf Qophiidha",
    readyToBeginDescription:
      "Kallattii kaa'iitii tarkaanfii kaayyoo qabu fudhachuu jalqabi.",

    goalProgress: "GUDDINA GALMAA",
    averageAcrossGoals:
      "Giddugaleessa galmawwan hunda",

    goalsCompleted: "GALMAWWAN XUMURAMAN",
    of: "irraa",

    dailyActivity: "HOJII GUYYAA",
    tasksHabitsToday:
      "Hojiiwwanii fi amala har'aa",

    milestones: "DANQARAAWWAN",

    yourPosition: "HAALA KEESSA JIRTU",
    overallGrowth: "Guddina Waliigalaa",

    starting: "Jalqabaa",
    buildingScale: "Ijaaramaa",
    growingScale: "Guddachaa",
    strong: "Jabaa",
    excellent: "Olaanaa",

    goals: "Galmawwan",
    tasks: "Hojiiwwan",
    habits: "Amalawwan",

    distribution: "QOODAMSA",
    goalMomentum: "Sochii Galmawwanii",

    longTermDirection:
      "KALLATTII YEROO DHEERAA",
    goalProgressTitle: "Guddina Galmawwanii",
    goalProgressDescription:
      "Bu'aawwan barbaachisoo tokkoon tokkoon isaanii akkamitti gara fuulduraatti deemaa akka jiran ilaali.",

    goal: "galma",
    goalsPlural: "galmawwan",

    progressStoryStarts:
      "Seenaa guddina kee as irraa jalqabi.",
    createFirstGoal:
      "Galma kee isa jalqabaa uumi; guddinni kee asitti mul'ata.",

    general: "Waliigalaa",

    today: "HAR'A",
    dailyActivityTitle: "Hojii Guyyaa",
    dailyActivityDescription:
      "Tarkaanfiiwwan xixiqqoon kee bu'aa yeroo dheeraa uumu.",

    tasksCompleted: "Hojiiwwan Xumuraman",
    habitsCompleted: "Amalawwan Xumuraman",
    dailyScore: "Qabxii Guyyaa",

    tasksCompletedMessage:
      "hojii xumurame",
    habitsCompletedMessage:
      "amala xumurame",
    noTasksRecorded:
      "Hojiiwwan ammaaf hin galmoofne.",
    noHabitsRecorded:
      "Amalawwan ammaaf hin galmoofne.",

    combinedActivity:
      "Sadarkaa hojii walitti makamaa har'aa.",

    execution: "RAAWWII",
    milestoneProgress: "Guddina Danqaraawwan",
    milestoneDescription:
      "Galmawwan kee yeroo gara hojiiwwan xixiqqootti qoodamanitti raawwatamuu danda'u.",

    completed: "Xumurame",
    overall: "Waliigalaa",

    focus: "XIYYEEFFANNOO",
    needsAttention: "Xiyyeeffannoo Barbaada",

    nothingNeedsAttention:
      "Ammaaf wanti xiyyeeffannoo barbaadu hin jiru.",

    yourJourney: "IMALA KEE",

    consistencyWorks:
      "Itti fufiinsi bu'aa akka qabu mirkaneessaa jirta.",
    nextAchievement:
      "Milkaa'inni kee itti aanu si eeggata.",

    completedGoalMessage:
      "Ati galma",
    keepTurning:
      "Yaada kee gara hojiiitti jijjiiruu itti fufi.",
    keepWorking:
      "Galmawwan kee irratti hojjechuu itti fufi. Danqaraan xumurame hundi gara galma keetti si dhiyeessa.",

    completeOverview: "ILAALCHA GUUTUU",
    allGoals: "Galmawwan Hunda",

    noGoalsYet: "Ammaaf galmi hin jiru",
    addGoal:
      "Guddina yeroo dheeraa safaruuf galma tokko dabali.",

    statusCompleted: "✓ Xumurame",
    statusActive: "● Hojii Irra Jira",

    target: "Kaayyoo",

    keepGoing: "ITTI FUFII",
    finalTitle:
      "Guddinni tarkaanfiiwwan murannoo qaban tokko tokkoon ijaarama.",
    finalDescription:
      "Waan hunda beekuun si hin barbaachisu. Kallattii sirrii keessatti tarkaanfachuu itti fufuu qofa si barbaachisa.",
  },

  am: {
    personalGrowthAnalytics:
      "የግል እድገት ትንተና",

    heroTitle: "ያሉበትን ቦታ ይወቁ።",
    heroTitleAccent: "ወደሚሄዱበትን መንገድ ይገንቡ።",
    heroDescription:
      "እድገትዎ አንድ ቁጥር ብቻ አይደለም። የሚከተሏቸው ግቦች፣ የሚደግሟቸው ልምዶች እና በየቀኑ የሚያደርጓቸው ተግባራት ውጤት ነው።",

    lifeScore: "የሕይወት ውጤት",

    currentPosition: "የአሁኑ ሁኔታ",

    excellentMomentum: "እጅግ ጥሩ እድገት",
    excellentMomentumDescription:
      "ወደሚፈልጉት ሕይወት በቀጣይነት እየተጓዙ ነው።",

    strongMomentum: "ጠንካራ እድገት",
    strongMomentumDescription:
      "ተግባሮችዎ ትርጉም ያለው እድገት እየፈጠሩ ነው።",

    growing: "እያደገ ነው",
    growingDescription:
      "እድገት እያደረጉ ነው። ቀጣይነትዎን ማጠናከር ይቀጥሉ።",

    building: "እየተገነባ ነው",
    buildingDescription:
      "ትንንሽ ተከታታይ ተግባራት ትልቅ ውጤት እየፈጠሩ ነው።",

    readyToBegin: "ለመጀመር ዝግጁ",
    readyToBeginDescription:
      "አቅጣጫ ይወስኑና በዓላማ የተመራ ተግባር ይጀምሩ።",

    goalProgress: "የግብ እድገት",
    averageAcrossGoals:
      "በሁሉም ግቦች አማካይ",

    goalsCompleted: "የተጠናቀቁ ግቦች",
    of: "ከ",

    dailyActivity: "የዕለት ተግባር",
    tasksHabitsToday:
      "የዛሬ ተግባራት + ልምዶች",

    milestones: "የእድገት ደረጃዎች",

    yourPosition: "የእርስዎ ሁኔታ",
    overallGrowth: "አጠቃላይ እድገት",

    starting: "መጀመሪያ",
    buildingScale: "እየተገነባ",
    growingScale: "እያደገ",
    strong: "ጠንካራ",
    excellent: "እጅግ ጥሩ",

    goals: "ግቦች",
    tasks: "ተግባራት",
    habits: "ልምዶች",

    distribution: "ስርጭት",
    goalMomentum: "የግቦች እድገት",

    longTermDirection:
      "የረጅም ጊዜ አቅጣጫ",
    goalProgressTitle: "የግቦች እድገት",
    goalProgressDescription:
      "እያንዳንዱ አስፈላጊ ውጤት እንዴት ወደፊት እየተራመደ እንደሆነ ይመልከቱ።",

    goal: "ግብ",
    goalsPlural: "ግቦች",

    progressStoryStarts:
      "የእድገት ታሪክዎ ከዚህ ይጀምራል።",
    createFirstGoal:
      "የመጀመሪያ ግብዎን ይፍጠሩ፤ እድገትዎ እዚህ ይታያል።",

    general: "አጠቃላይ",

    today: "ዛሬ",
    dailyActivityTitle: "የዕለት ተግባር",
    dailyActivityDescription:
      "ትንንሽ ተግባራትዎ የረጅም ጊዜ ውጤትዎን ይፈጥራሉ።",

    tasksCompleted: "የተጠናቀቁ ተግባራት",
    habitsCompleted: "የተጠናቀቁ ልምዶች",
    dailyScore: "የዕለት ውጤት",

    tasksCompletedMessage:
      "ተግባራት ተጠናቀዋል",
    habitsCompletedMessage:
      "ልምዶች ተጠናቀዋል",
    noTasksRecorded:
      "እስካሁን ምንም ተግባር አልተመዘገበም።",
    noHabitsRecorded:
      "እስካሁን ምንም ልምድ አልተመዘገበም።",

    combinedActivity:
      "የዛሬ የተዋሃደ የተግባር ደረጃ።",

    execution: "አፈጻጸም",
    milestoneProgress:
      "የደረጃዎች እድገት",
    milestoneDescription:
      "ግቦችዎን ወደ ትንንሽ ተግባራት ሲከፋፍሉ ለመሳካት ይበልጥ ቀላል ይሆናሉ።",

    completed: "ተጠናቋል",
    overall: "አጠቃላይ",

    focus: "ትኩረት",
    needsAttention: "ትኩረት የሚፈልጉ",

    nothingNeedsAttention:
      "አሁን ትኩረት የሚፈልግ ነገር የለም።",

    yourJourney: "የእርስዎ ጉዞ",

    consistencyWorks:
      "ቀጣይነት ውጤት እንደሚያመጣ እያረጋገጡ ነው።",
    nextAchievement:
      "ቀጣዩ ስኬትዎ እየጠበቀዎት ነው።",

    completedGoalMessage:
      "ያጠናቀቁት",
    keepTurning:
      "ዓላማዎን ወደ ተግባር መቀየርዎን ይቀጥሉ።",
    keepWorking:
      "በግቦችዎ ላይ መስራትዎን ይቀጥሉ። የተጠናቀቀ እያንዳንዱ ደረጃ ወደ ግብዎ ያቀርብዎታል።",

    completeOverview: "ሙሉ እይታ",
    allGoals: "ሁሉም ግቦች",

    noGoalsYet: "እስካሁን ግብ የለም",
    addGoal:
      "የረጅም ጊዜ እድገትዎን ለመለካት ግብ ይጨምሩ።",

    statusCompleted: "✓ ተጠናቋል",
    statusActive: "● ንቁ",

    target: "ዒላማ",

    keepGoing: "ይቀጥሉ",
    finalTitle:
      "እድገት በዓላማ የተመሩ ተግባራት አንድ በአንድ በመገንባት ይፈጠራል።",
    finalDescription:
      "ሁሉንም ነገር ማወቅ አያስፈልግዎትም። ወደ ትክክለኛው አቅጣጫ መሄድዎን መቀጠል ብቻ ያስፈልግዎታል።",
  },
};

/* =========================================================
   STORAGE HELPERS
   ========================================================= */

function readStorage(keys, fallback = null) {
  const storageKeys = Array.isArray(keys)
    ? keys
    : [keys];

  for (const key of storageKeys) {
    try {
      const saved = localStorage.getItem(key);

      if (!saved) continue;

      const parsed = JSON.parse(saved);

      if (
        parsed !== null &&
        parsed !== undefined
      ) {
        return parsed;
      }
    } catch (error) {
      console.warn(
        `Could not read ${key}:`,
        error
      );
    }
  }

  return fallback;
}

function toArray(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (
    value &&
    typeof value === "object"
  ) {
    if (Array.isArray(value.items)) {
      return value.items;
    }

    if (Array.isArray(value.data)) {
      return value.data;
    }

    if (Array.isArray(value.plans)) {
      return value.plans;
    }
  }

  return [];
}

function isCompletedValue(value) {
  if (value === true) {
    return true;
  }

  if (typeof value === "number") {
    return value === 1;
  }

  if (typeof value === "string") {
    const normalized =
      value.trim().toLowerCase();

    return [
      "true",
      "completed",
      "complete",
      "done",
      "finished",
      "yes",
    ].includes(normalized);
  }

  return false;
}

function isTaskCompleted(task) {
  if (!task) return false;

  return (
    isCompletedValue(task.completed) ||
    isCompletedValue(task.done) ||
    isCompletedValue(task.isCompleted) ||
    isCompletedValue(task.completedToday) ||
    isCompletedValue(task.todayCompleted) ||
    task.status === "Completed" ||
    task.status === "completed" ||
    task.status === "Done" ||
    task.status === "done"
  );
}

function isHabitCompleted(habit) {
  if (!habit) return false;

  return (
    isCompletedValue(habit.completed) ||
    isCompletedValue(habit.done) ||
    isCompletedValue(habit.isCompleted) ||
    isCompletedValue(habit.completedToday) ||
    isCompletedValue(habit.todayCompleted) ||
    isCompletedValue(habit.isCompletedToday) ||
    habit.status === "Completed" ||
    habit.status === "completed" ||
    habit.status === "Done" ||
    habit.status === "done"
  );
}

function getGoalProgress(goal) {
  if (!goal) return 0;

  const values = [
    goal.progress,
    goal.percentage,
    goal.completion,
  ];

  for (const value of values) {
    const number = Number(value);

    if (Number.isFinite(number)) {
      return Math.min(
        100,
        Math.max(0, number)
      );
    }
  }

  return 0;
}

function getGoalTitle(goal, fallback) {
  return (
    goal?.title ||
    goal?.name ||
    goal?.goal ||
    fallback
  );
}

function isSameCalendarDate(
  value,
  today = new Date()
) {
  if (!value) return false;

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  return (
    date.getFullYear() ===
      today.getFullYear() &&
    date.getMonth() ===
      today.getMonth() &&
    date.getDate() ===
      today.getDate()
  );
}

function objectMatchesToday(object) {
  if (!object) return false;

  const possibleDates = [
    object.date,
    object.dayDate,
    object.calendarDate,
    object.isoDate,
    object.createdDate,
  ];

  return possibleDates.some(
    (value) =>
      value &&
      isSameCalendarDate(value)
  );
}

/* =========================================================
   DAILY PLANNER
   ========================================================= */

function getPlannerDays(plannerData) {
  if (!plannerData) return [];

  if (Array.isArray(plannerData)) {
    return plannerData;
  }

  if (Array.isArray(plannerData.days)) {
    return plannerData.days;
  }

  if (Array.isArray(plannerData.data)) {
    return plannerData.data;
  }

  if (Array.isArray(plannerData.items)) {
    return plannerData.items;
  }

  if (
    typeof plannerData === "object"
  ) {
    return Object.entries(plannerData)
      .filter(
        ([key]) =>
          ![
            "version",
            "settings",
            "metadata",
          ].includes(key)
      )
      .map(([key, value]) => ({
        ...(value || {}),
        dayNumber:
          value?.dayNumber ??
          value?.day ??
          Number(key),
      }))
      .filter(
        (day) =>
          day &&
          typeof day === "object"
      );
  }

  return [];
}

function getPlansFromDay(day) {
  if (!day) return [];

  if (Array.isArray(day.plans)) {
    return day.plans;
  }

  if (Array.isArray(day.items)) {
    return day.items;
  }

  if (Array.isArray(day.data)) {
    return day.data;
  }

  return [];
}

function getTasksFromPlannerDays(days) {
  const tasks = [];

  days.forEach((day) => {
    const plans = getPlansFromDay(day);

    plans.forEach((plan) => {
      const planTasks = Array.isArray(
        plan?.tasks
      )
        ? plan.tasks
        : [];

      planTasks.forEach((task) => {
        tasks.push({
          ...task,
          plannerDay:
            day?.dayNumber ??
            day?.day ??
            day?.number,
          plannerDate:
            day?.date ??
            day?.dayDate ??
            day?.calendarDate,
          planId: plan?.id,
          planTitle:
            plan?.title ||
            plan?.name ||
            "",
        });
      });
    });
  });

  return tasks;
}

function getHabitsFromPlannerDays(days) {
  const habits = [];

  days.forEach((day) => {
    const plans = getPlansFromDay(day);

    plans.forEach((plan) => {
      const planHabits = Array.isArray(
        plan?.habits
      )
        ? plan.habits
        : [];

      planHabits.forEach((habit) => {
        habits.push({
          ...habit,
          plannerDay:
            day?.dayNumber ??
            day?.day ??
            day?.number,
          plannerDate:
            day?.date ??
            day?.dayDate ??
            day?.calendarDate,
          planId: plan?.id,
          planTitle:
            plan?.title ||
            plan?.name ||
            "",
        });
      });
    });
  });

  return habits;
}

function findTodayPlannerDay(days) {
  if (!Array.isArray(days)) {
    return null;
  }

  const dateMatch = days.find(
    objectMatchesToday
  );

  if (dateMatch) {
    return dateMatch;
  }

  const planDateMatch = days.find(
    (day) => {
      const plans =
        getPlansFromDay(day);

      return plans.some(
        objectMatchesToday
      );
    }
  );

  if (planDateMatch) {
    return planDateMatch;
  }

  /*
    NOTE:
    The Daily Planner in this project uses
    Ethiopian day numbers. Therefore this
    fallback only applies when a normal
    calendar day number is explicitly stored.
  */

  const todayDay =
    new Date().getDate();

  return (
    days.find((day) => {
      const number = Number(
        day?.dayNumber ??
          day?.day ??
          day?.number
      );

      return (
        Number.isFinite(number) &&
        number === todayDay
      );
    }) || null
  );
}

/* =========================================================
   PROGRESS
   ========================================================= */

function Progress() {
  const { language } = useLanguage();

  const currentLanguage =
    PROGRESS_TRANSLATIONS[language]
      ? language
      : "en";

  const tr =
    PROGRESS_TRANSLATIONS[
      currentLanguage
    ];

  const [refreshKey, setRefreshKey] =
    useState(0);

  /* =======================================================
     REFRESH
     ======================================================= */

  useEffect(() => {
    const refresh = () => {
      setRefreshKey(
        (value) => value + 1
      );
    };

    window.addEventListener(
      "storage",
      refresh
    );

    window.addEventListener(
      "focus",
      refresh
    );

    const interval =
      setInterval(refresh, 1000);

    return () => {
      window.removeEventListener(
        "storage",
        refresh
      );

      window.removeEventListener(
        "focus",
        refresh
      );

      clearInterval(interval);
    };
  }, []);

  /* =======================================================
     GOALS
     ======================================================= */

  const goals = useMemo(() => {
    const saved = readStorage(
      GOALS_STORAGE_KEYS,
      []
    );

    if (Array.isArray(saved)) {
      return saved;
    }

    if (
      saved &&
      Array.isArray(saved.goals)
    ) {
      return saved.goals;
    }

    return [];
  }, [refreshKey]);

  /* =======================================================
     DAILY PLANNER
     ======================================================= */

  const plannerData = useMemo(
    () =>
      readStorage(
        DAILY_PLANNER_STORAGE_KEY,
        null
      ),
    [refreshKey]
  );

  const plannerDays = useMemo(
    () =>
      getPlannerDays(plannerData),
    [plannerData]
  );

  const todayPlannerDay = useMemo(
    () =>
      findTodayPlannerDay(
        plannerDays
      ),
    [plannerDays]
  );

  const plannerTasks = useMemo(
    () =>
      getTasksFromPlannerDays(
        plannerDays
      ),
    [plannerDays]
  );

  const plannerHabits = useMemo(
    () =>
      getHabitsFromPlannerDays(
        plannerDays
      ),
    [plannerDays]
  );

  /* =======================================================
     TODAY TASKS
     ======================================================= */

  const todayTasks = useMemo(() => {
    if (todayPlannerDay) {
      const plans =
        getPlansFromDay(
          todayPlannerDay
        );

      const tasks = [];

      plans.forEach((plan) => {
        const planTasks =
          Array.isArray(plan?.tasks)
            ? plan.tasks
            : [];

        planTasks.forEach((task) => {
          tasks.push({
            ...task,
            planId: plan?.id,
            planTitle:
              plan?.title ||
              plan?.name ||
              "",
          });
        });
      });

      return tasks;
    }

    return plannerTasks.filter(
      (task) =>
        task?.date &&
        isSameCalendarDate(
          task.date
        )
    );
  }, [
    todayPlannerDay,
    plannerTasks,
  ]);

  /* =======================================================
     TODAY HABITS
     ======================================================= */

  const todayHabits = useMemo(() => {
    if (todayPlannerDay) {
      const plans =
        getPlansFromDay(
          todayPlannerDay
        );

      const habits = [];

      plans.forEach((plan) => {
        const planHabits =
          Array.isArray(plan?.habits)
            ? plan.habits
            : [];

        planHabits.forEach(
          (habit) => {
            habits.push({
              ...habit,
              planId: plan?.id,
              planTitle:
                plan?.title ||
                plan?.name ||
                "",
            });
          }
        );
      });

      return habits;
    }

    return plannerHabits.filter(
      (habit) =>
        habit?.date &&
        isSameCalendarDate(
          habit.date
        )
    );
  }, [
    todayPlannerDay,
    plannerHabits,
  ]);

  /* =======================================================
     DAILY STATISTICS
     ======================================================= */

  const dailyStats = useMemo(() => {
    const completedTasks =
      todayTasks.filter(
        isTaskCompleted
      ).length;

    const completedHabits =
      todayHabits.filter(
        isHabitCompleted
      ).length;

    const total =
      todayTasks.length +
      todayHabits.length;

    const completed =
      completedTasks +
      completedHabits;

    const completion =
      total > 0
        ? Math.round(
            (completed / total) *
              100
          )
        : 0;

    return {
      totalTasks:
        todayTasks.length,

      totalHabits:
        todayHabits.length,

      completedTasks,

      completedHabits,

      total,

      completed,

      completion,
    };
  }, [
    todayTasks,
    todayHabits,
  ]);

  /* =======================================================
     GOAL ANALYTICS
     ======================================================= */

  const goalAnalytics = useMemo(() => {
    const total = goals.length;

    const completed =
      goals.filter(
        (goal) =>
          goal?.status ===
            "Completed" ||
          goal?.status ===
            "completed" ||
          getGoalProgress(goal) >= 100
      ).length;

    const active =
      goals.filter(
        (goal) =>
          goal?.status !==
            "Completed" &&
          goal?.status !==
            "completed" &&
          getGoalProgress(goal) < 100
      ).length;

    const progressValues =
      goals.map(
        getGoalProgress
      );

    const average =
      total > 0
        ? Math.round(
            progressValues.reduce(
              (sum, value) =>
                sum + value,
              0
            ) / total
          )
        : 0;

    const completionRate =
      total > 0
        ? Math.round(
            (completed / total) *
              100
          )
        : 0;

    let milestoneTotal = 0;
    let milestoneCompleted = 0;

    goals.forEach((goal) => {
      const milestones =
        Array.isArray(
          goal?.milestones
        )
          ? goal.milestones
          : [];

      milestoneTotal +=
        milestones.length;

      milestoneCompleted +=
        milestones.filter(
          (milestone) =>
            isCompletedValue(
              milestone?.completed
            ) ||
            isCompletedValue(
              milestone?.done
            ) ||
            milestone?.status ===
              "Completed" ||
            milestone?.status ===
              "completed"
        ).length;
    });

    const milestoneRate =
      milestoneTotal > 0
        ? Math.round(
            (milestoneCompleted /
              milestoneTotal) *
              100
          )
        : 0;

    return {
      total,
      active,
      completed,
      average,
      completionRate,
      milestoneTotal,
      milestoneCompleted,
      milestoneRate,
    };
  }, [goals]);

  /* =======================================================
     LIFE SCORE
     ======================================================= */

  const lifeScore = useMemo(() => {
    const goalProgress =
      goalAnalytics.average;

    const taskProgress =
      dailyStats.totalTasks > 0
        ? Math.round(
            (dailyStats.completedTasks /
              dailyStats.totalTasks) *
              100
          )
        : 0;

    const habitProgress =
      dailyStats.totalHabits > 0
        ? Math.round(
            (dailyStats.completedHabits /
              dailyStats.totalHabits) *
              100
          )
        : 0;

    const components = [];

    if (goalAnalytics.total > 0) {
      components.push({
        value: goalProgress,
        weight: 0.4,
      });
    }

    if (dailyStats.totalTasks > 0) {
      components.push({
        value: taskProgress,
        weight: 0.3,
      });
    }

    if (dailyStats.totalHabits > 0) {
      components.push({
        value: habitProgress,
        weight: 0.3,
      });
    }

    if (components.length === 0) {
      return 0;
    }

    const totalWeight =
      components.reduce(
        (sum, item) =>
          sum + item.weight,
        0
      );

    const score =
      components.reduce(
        (sum, item) =>
          sum +
          item.value *
            (item.weight /
              totalWeight),
        0
      );

    return Math.min(
      100,
      Math.max(0, Math.round(score))
    );
  }, [
    goalAnalytics,
    dailyStats,
  ]);

  /* =======================================================
     JOURNEY STATUS
     ======================================================= */

  const journeyStatus =
    useMemo(() => {
      if (lifeScore >= 90) {
        return {
          label:
            tr.excellentMomentum,
          description:
            tr.excellentMomentumDescription,
          icon: "✦",
        };
      }

      if (lifeScore >= 75) {
        return {
          label:
            tr.strongMomentum,
          description:
            tr.strongMomentumDescription,
          icon: "↗",
        };
      }

      if (lifeScore >= 50) {
        return {
          label: tr.growing,
          description:
            tr.growingDescription,
          icon: "◈",
        };
      }

      if (lifeScore > 0) {
        return {
          label: tr.building,
          description:
            tr.buildingDescription,
          icon: "◆",
        };
      }

      return {
        label: tr.readyToBegin,
        description:
          tr.readyToBeginDescription,
        icon: "○",
      };
    }, [lifeScore, tr]);

  /* =======================================================
     GOAL DISTRIBUTION
     ======================================================= */

  const goalDistribution =
    useMemo(() => {
      let starting = 0;
      let building = 0;
      let progressing = 0;
      let advanced = 0;

      goals.forEach((goal) => {
        const progress =
          getGoalProgress(goal);

        if (progress >= 75) {
          advanced++;
        } else if (progress >= 40) {
          progressing++;
        } else if (progress > 0) {
          building++;
        } else {
          starting++;
        }
      });

      return {
        starting,
        building,
        progressing,
        advanced,
      };
    }, [goals]);

  /* =======================================================
     TOP GOALS
     ======================================================= */

  const topGoals = useMemo(
    () =>
      [...goals]
        .sort(
          (a, b) =>
            getGoalProgress(b) -
            getGoalProgress(a)
        )
        .slice(0, 5),
    [goals]
  );

  /* =======================================================
     NEEDS ATTENTION
     ======================================================= */

  const needsAttention =
    useMemo(
      () =>
        [...goals]
          .filter(
            (goal) =>
              goal?.status !==
                "Completed" &&
              goal?.status !==
                "completed" &&
              getGoalProgress(goal) <
                100
          )
          .sort(
            (a, b) =>
              getGoalProgress(a) -
              getGoalProgress(b)
          )
          .slice(0, 3),
      [goals]
    );

  /* =======================================================
     DATE
     ======================================================= */

  const today = new Date();

  const dateLocale =
    currentLanguage === "om"
      ? "om-ET"
      : currentLanguage === "am"
      ? "am-ET"
      : "en-US";

  const formattedDate =
    today.toLocaleDateString(
      dateLocale,
      {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );

  /* =======================================================
     HELPERS
     ======================================================= */

  const clamp = (value) =>
    Math.min(
      100,
      Math.max(
        0,
        Number(value) || 0
      )
    );

  const taskProgress =
    dailyStats.totalTasks > 0
      ? Math.round(
          (dailyStats.completedTasks /
            dailyStats.totalTasks) *
            100
        )
      : 0;

  const habitProgress =
    dailyStats.totalHabits > 0
      ? Math.round(
          (dailyStats.completedHabits /
            dailyStats.totalHabits) *
            100
        )
      : 0;

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="progress-page">

      {/* HERO */}

      <header className="progress-hero">

        <div className="progress-hero-content">

          <div className="progress-eyebrow">
            <span className="progress-eyebrow-dot" />
            {tr.personalGrowthAnalytics}
          </div>

          <h1>
            {tr.heroTitle}
            <span>
              {" "}
              {tr.heroTitleAccent}
            </span>
          </h1>

          <p>
            {tr.heroDescription}
          </p>

          <div className="progress-date">
            {formattedDate}
          </div>

        </div>

        <div className="life-score-orb">

          <div className="life-score-ring">

            <div className="life-score-inner">

              <span>
                {tr.lifeScore}
              </span>

              <strong>
                {lifeScore}
              </strong>

              <small>
                / 100
              </small>

            </div>

          </div>

        </div>

      </header>

      {/* JOURNEY STATUS */}

      <section className="journey-status">

        <div className="journey-status-icon">
          {journeyStatus.icon}
        </div>

        <div>

          <span>
            {tr.currentPosition}
          </span>

          <h2>
            {journeyStatus.label}
          </h2>

          <p>
            {journeyStatus.description}
          </p>

        </div>

      </section>

      {/* CORE METRICS */}

      <section className="progress-metrics">

        <article className="metric-card">

          <div className="metric-icon">
            ◎
          </div>

          <div>

            <span>
              {tr.goalProgress}
            </span>

            <strong>
              {goalAnalytics.average}%
            </strong>

            <small>
              {tr.averageAcrossGoals}
            </small>

          </div>

        </article>

        <article className="metric-card">

          <div className="metric-icon">
            ✓
          </div>

          <div>

            <span>
              {tr.goalsCompleted}
            </span>

            <strong>
              {goalAnalytics.completionRate}%
            </strong>

            <small>
              {goalAnalytics.completed}{" "}
              {tr.of}{" "}
              {goalAnalytics.total}
            </small>

          </div>

        </article>

        <article className="metric-card">

          <div className="metric-icon">
            ◇
          </div>

          <div>

            <span>
              {tr.dailyActivity}
            </span>

            <strong>
              {dailyStats.completion}%
            </strong>

            <small>
              {tr.tasksHabitsToday}
            </small>

          </div>

        </article>

        <article className="metric-card">

          <div className="metric-icon">
            ◆
          </div>

          <div>

            <span>
              {tr.milestones}
            </span>

            <strong>
              {goalAnalytics.milestoneRate}%
            </strong>

            <small>
              {goalAnalytics.milestoneCompleted}{" "}
              {tr.of}{" "}
              {goalAnalytics.milestoneTotal}
            </small>

          </div>

        </article>

      </section>

      {/* MAIN ANALYTICS */}

      <section className="analytics-grid">

        <article className="analytics-card overall-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                {tr.yourPosition}
              </span>

              <h2>
                {tr.overallGrowth}
              </h2>

            </div>

            <span className="analytics-value">
              {lifeScore}%
            </span>

          </div>

          <div className="large-progress">

            <div
              className="large-progress-fill"
              style={{
                width:
                  `${lifeScore}%`,
              }}
            />

          </div>

          <div className="progress-scale">

            <span>{tr.starting}</span>
            <span>{tr.buildingScale}</span>
            <span>{tr.growingScale}</span>
            <span>{tr.strong}</span>
            <span>{tr.excellent}</span>

          </div>

          <div className="growth-breakdown">

            <div>
              <span>
                {tr.goals}
              </span>

              <strong>
                {goalAnalytics.average}%
              </strong>
            </div>

            <div>
              <span>
                {tr.tasks}
              </span>

              <strong>
                {taskProgress}%
              </strong>
            </div>

            <div>
              <span>
                {tr.habits}
              </span>

              <strong>
                {habitProgress}%
              </strong>
            </div>

          </div>

        </article>

        {/* DISTRIBUTION */}

        <article className="analytics-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                {tr.distribution}
              </span>

              <h2>
                {tr.goalMomentum}
              </h2>

            </div>

          </div>

          <div className="distribution-chart">

            <div className="distribution-ring">

              <div>

                <strong>
                  {goalAnalytics.total}
                </strong>

                <span>
                  {tr.goals}
                </span>

              </div>

            </div>

            <div className="distribution-legend">

              <div>
                <i className="legend-starting" />
                <span>
                  {tr.starting}
                </span>
                <strong>
                  {goalDistribution.starting}
                </strong>
              </div>

              <div>
                <i className="legend-building" />
                <span>
                  {tr.buildingScale}
                </span>
                <strong>
                  {goalDistribution.building}
                </strong>
              </div>

              <div>
                <i className="legend-progressing" />
                <span>
                  {currentLanguage === "om"
                    ? "Adeemsaa"
                    : currentLanguage === "am"
                    ? "እየገፋ"
                    : "Progressing"}
                </span>
                <strong>
                  {goalDistribution.progressing}
                </strong>
              </div>

              <div>
                <i className="legend-advanced" />
                <span>
                  {currentLanguage === "om"
                    ? "Sadarkaa Olaanaa"
                    : currentLanguage === "am"
                    ? "የላቀ"
                    : "Advanced"}
                </span>
                <strong>
                  {goalDistribution.advanced}
                </strong>
              </div>

            </div>

          </div>

        </article>

      </section>

      {/* GOAL PROGRESS */}

      <section className="analytics-card goal-chart-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              {tr.longTermDirection}
            </span>

            <h2>
              {tr.goalProgressTitle}
            </h2>

            <p>
              {tr.goalProgressDescription}
            </p>

          </div>

          <span className="chart-count">

            {goals.length}{" "}

            {goals.length === 1
              ? tr.goal
              : tr.goalsPlural}

          </span>

        </div>

        {topGoals.length === 0 ? (

          <div className="progress-empty">

            <div>
              ◎
            </div>

            <h3>
              {tr.progressStoryStarts}
            </h3>

            <p>
              {tr.createFirstGoal}
            </p>

          </div>

        ) : (

          <div className="goal-chart-list">

            {topGoals.map(
              (goal, index) => {

                const progress =
                  clamp(
                    getGoalProgress(
                      goal
                    )
                  );

                return (
                  <div
                    className="goal-chart-row"
                    key={
                      goal?.id ||
                      `${getGoalTitle(
                        goal,
                        tr.general
                      )}-${index}`
                    }
                  >

                    <div className="goal-chart-info">

                      <div>

                        <span>
                          {goal?.category ||
                            tr.general}
                        </span>

                        <h3>
                          {getGoalTitle(
                            goal,
                            tr.general
                          )}
                        </h3>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                    <div className="goal-chart-track">

                      <div
                        className="goal-chart-fill"
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>

                  </div>
                );
              }
            )}

          </div>
        )}

      </section>

      {/* DAILY ACTIVITY */}

      <section className="activity-section">

        <div className="section-title">

          <div>

            <span className="section-kicker">
              {tr.today}
            </span>

            <h2>
              {tr.dailyActivityTitle}
            </h2>

            <p>
              {tr.dailyActivityDescription}
            </p>

          </div>

        </div>

        <div className="activity-grid">

          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ✓
              </span>

              <strong>
                {dailyStats.completedTasks}
              </strong>

            </div>

            <h3>
              {tr.tasksCompleted}
            </h3>

            <p>

              {dailyStats.totalTasks > 0
                ? `${dailyStats.completedTasks} ${tr.of} ${dailyStats.totalTasks} ${tr.tasks.toLowerCase()} ${tr.tasksCompletedMessage}`
                : tr.noTasksRecorded}

            </p>

          </article>

          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ◆
              </span>

              <strong>
                {dailyStats.completedHabits}
              </strong>

            </div>

            <h3>
              {tr.habitsCompleted}
            </h3>

            <p>

              {dailyStats.totalHabits > 0
                ? `${dailyStats.completedHabits} ${tr.of} ${dailyStats.totalHabits} ${tr.habits.toLowerCase()} ${tr.habitsCompletedMessage}`
                : tr.noHabitsRecorded}

            </p>

          </article>

          <article className="activity-card">

            <div className="activity-card-top">

              <span className="activity-icon">
                ↗
              </span>

              <strong>
                {dailyStats.completion}%
              </strong>

            </div>

            <h3>
              {tr.dailyScore}
            </h3>

            <p>
              {tr.combinedActivity}
            </p>

          </article>

        </div>

      </section>

      {/* MILESTONES */}

      <section className="analytics-card milestone-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              {tr.execution}
            </span>

            <h2>
              {tr.milestoneProgress}
            </h2>

            <p>
              {tr.milestoneDescription}
            </p>

          </div>

          <strong>
            {goalAnalytics.milestoneCompleted}/
            {goalAnalytics.milestoneTotal}
          </strong>

        </div>

        <div className="milestone-progress">

          <div
            style={{
              width:
                `${goalAnalytics.milestoneRate}%`,
            }}
          />

        </div>

        <div className="milestone-footer">

          <span>
            {tr.completed}
          </span>

          <strong>
            {goalAnalytics.milestoneRate}%
          </strong>

          <span>
            {tr.overall}
          </span>

        </div>

      </section>

      {/* ATTENTION + ACHIEVEMENT */}

      <section className="two-column-section">

        <article className="analytics-card">

          <div className="analytics-header">

            <div>

              <span className="section-kicker">
                {tr.focus}
              </span>

              <h2>
                {tr.needsAttention}
              </h2>

            </div>

          </div>

          {needsAttention.length === 0 ? (

            <div className="mini-empty">

              <span>
                ✓
              </span>

              <p>
                {tr.nothingNeedsAttention}
              </p>

            </div>

          ) : (

            <div className="attention-list">

              {needsAttention.map(
                (goal, index) => {

                  const progress =
                    clamp(
                      getGoalProgress(
                        goal
                      )
                    );

                  return (
                    <div
                      className="attention-item"
                      key={
                        goal?.id ||
                        `${getGoalTitle(
                          goal,
                          tr.general
                        )}-${index}`
                      }
                    >

                      <div>

                        <h3>
                          {getGoalTitle(
                            goal,
                            tr.general
                          )}
                        </h3>

                        <span>
                          {goal?.category ||
                            tr.general}
                        </span>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>
                  );
                }
              )}

            </div>
          )}

        </article>

        <article className="analytics-card achievement-card">

          <span className="section-kicker">
            {tr.yourJourney}
          </span>

          <div className="achievement-icon">
            ✦
          </div>

          <h2>

            {goalAnalytics.completed > 0
              ? tr.consistencyWorks
              : tr.nextAchievement}

          </h2>

          <p>

            {goalAnalytics.completed > 0
              ? `${tr.completedGoalMessage} ${goalAnalytics.completed} ${
                  goalAnalytics.completed === 1
                    ? tr.goal
                    : tr.goalsPlural
                }. ${tr.keepTurning}`
              : tr.keepWorking}

          </p>

        </article>

      </section>

      {/* ALL GOALS */}

      <section className="analytics-card goal-details-card">

        <div className="analytics-header">

          <div>

            <span className="section-kicker">
              {tr.completeOverview}
            </span>

            <h2>
              {tr.allGoals}
            </h2>

          </div>

          <span>
            {goalAnalytics.total}
          </span>

        </div>

        {goals.length === 0 ? (

          <div className="progress-empty">

            <h3>
              {tr.noGoalsYet}
            </h3>

            <p>
              {tr.addGoal}
            </p>

          </div>

        ) : (

          <div className="all-goals-list">

            {goals.map(
              (goal, index) => {

                const progress =
                  clamp(
                    getGoalProgress(
                      goal
                    )
                  );

                const isCompleted =
                  goal?.status ===
                    "Completed" ||
                  goal?.status ===
                    "completed" ||
                  progress >= 100;

                return (
                  <div
                    className="all-goal-item"
                    key={
                      goal?.id ||
                      `${getGoalTitle(
                        goal,
                        tr.general
                      )}-${index}`
                    }
                  >

                    <div className="all-goal-main">

                      <div>

                        <span className="goal-category">

                          {goal?.category ||
                            tr.general}

                        </span>

                        <h3>
                          {getGoalTitle(
                            goal,
                            tr.general
                          )}
                        </h3>

                      </div>

                      <strong>
                        {progress}%
                      </strong>

                    </div>

                    <div className="all-goal-progress">

                      <div
                        style={{
                          width:
                            `${progress}%`,
                        }}
                      />

                    </div>

                    <div className="all-goal-meta">

                      <span
                        className={
                          isCompleted
                            ? "status-complete"
                            : "status-active"
                        }
                      >

                        {isCompleted
                          ? tr.statusCompleted
                          : tr.statusActive}

                      </span>

                      {goal?.deadline && (
                        <span>
                          {tr.target}:{" "}
                          {goal.deadline}
                        </span>
                      )}

                    </div>

                  </div>
                );
              }
            )}

          </div>

        )}

      </section>

      {/* FINAL */}

      <section className="progress-final-card">

        <div>

          <span className="section-kicker">
            {tr.keepGoing}
          </span>

          <h2>
            {tr.finalTitle}
          </h2>

          <p>
            {tr.finalDescription}
          </p>

        </div>

        <div className="final-score">

          {lifeScore}

          <span>
            /100
          </span>

        </div>

      </section>

    </div>
  );
}

export default Progress;