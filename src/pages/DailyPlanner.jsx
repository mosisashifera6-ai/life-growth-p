import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "./DailyPlanner.css";

/* =========================================================
   STORAGE
========================================================= */

const STORAGE_KEY = "lifeGrowth_dailyPlanner";
const PLANNER_UPDATED_EVENT = "lifeGrowth:dailyPlannerUpdated";

/* =========================================================
   ETHIOPIAN CALENDAR
========================================================= */

const ETHIOPIAN_MONTH_KEYS = [
  "meskerem",
  "tikimt",
  "hidar",
  "tahsas",
  "tir",
  "yekatit",
  "megabit",
  "miazia",
  "ginbot",
  "sene",
  "hamle",
  "nehase",
  "pagume",
];

const MONTH_LENGTHS = [
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  30,
  5,
];

const TOTAL_DAYS = 365;

/*
  Meskerem 1, 2018 = September 11, 2025
*/
const ETHIOPIAN_NEW_YEAR_2018 = new Date(2025, 8, 11);

/* =========================================================
   TRANSLATIONS
========================================================= */

const DAILY_PLANNER_TRANSLATIONS = {
  en: {
    months: {
      meskerem: "Meskerem",
      tikimt: "Tikimt",
      hidar: "Hidar",
      tahsas: "Tahsas",
      tir: "Tir",
      yekatit: "Yekatit",
      megabit: "Megabit",
      miazia: "Miazia",
      ginbot: "Ginbot",
      sene: "Sene",
      hamle: "Hamle",
      nehase: "Nehase",
      pagume: "Pagume",
    },

    title: "Daily Planner",
    eyebrow: "LIFE GROWTH PLANNER",
    subtitle:
      "Plan your days, organize your tasks, build habits, and track your progress.",

    goToday: "Go to Today",
    goTomorrow: "Go to Tomorrow",

    today: "Today",
    tomorrow: "Tomorrow",

    planning: "PLANNING",
    yearPlanner: "Year Planner",
    days365: "365 Days",

    tomorrowMode: "Tomorrow planning mode",
    tomorrowMessage: "It is evening. Plan your tomorrow now.",

    plans: "Plans",
    plan: "Plan",

    addPlan: "+ Add Plan",
    createPlan: "+ Create Plan",

    noPlan: "No plan for this day",
    createFirstPlan: "Create your first daily plan.",

    planDetails: "Plan Details",
    planDetailsDescription:
      "Define what this specific plan is about.",

    planTitle: "Plan Title",
    startTime: "Start Time",
    finishTime: "Finish Time",

    priority: "Priority",
    location: "Location",
    notes: "Plan Notes",

    tasks: "Tasks",
    habits: "Habits",

    addTask: "+ Add",
    addHabit: "+ Add",

    noTasks: "No tasks added yet.",
    noHabits: "No habits added yet.",

    save: "Save",
    savePlan: "✓ Save Plan",

    deletePlan: "Delete Plan",

    markComplete: "✓ Mark Complete",
    markActive: "↶ Mark Active",

    active: "Active",
    done: "Done",

    scheduled: "scheduled.",

    specificActions:
      "Specific actions you need to complete.",
    habitsDescription:
      "Small actions you want to practice consistently.",

    noDetails: "Select or create a plan",
    noDetailsDescription:
      "Create a plan to start organizing this day.",

    dailyPlans: "DAILY PLANS",
    scheduledTime: "Scheduled time",

    startsAt: "Starts at",
    finishesAt: "Finishes at",

    previous: "Previous",
    next: "Next",

    day: "Day",
    days: "days",
    time: "Time",

    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",

    taskPlaceholder: "Add a task...",
    habitPlaceholder: "Add a habit...",

    titlePlaceholder: "e.g. Deep Work Session",
    locationPlaceholder: "e.g. Library, Home, Office",
    notesPlaceholder:
      "Write everything you want to accomplish...",

    close: "Close",

    deleteTask: "Delete task",
    deleteHabit: "Delete habit",
    deletePlanAria: "Delete plan",

    untitledPlan: "Untitled Plan",
    noTimeScheduled: "No time scheduled",

    year: "Ethiopian Year",
    month: "Month",

    complete: "Complete",
    incomplete: "Incomplete",

    items: "items",
  },

  om: {
    months: {
      meskerem: "Fulbaana",
      tikimt: "Onkololeessa",
      hidar: "Sadaasa",
      tahsas: "Muddee",
      tir: "Amajjii",
      yekatit: "Guraandhala",
      megabit: "Bitootessa",
      miazia: "Ebla",
      ginbot: "Caamsaa",
      sene: "Waxabajjii",
      hamle: "Adooleessa",
      nehase: "Hagayya",
      pagume: "Qaammee",
    },

    title: "Karoora Guyyaa",
    eyebrow: "KAROORA LIFE GROWTH",
    subtitle:
      "Guyyaa kee qopheessi, hojii kee qindeessi, amala gaarii ijaari, adeemsa kee hordofi.",

    goToday: "Gara Har'aatti Deebi'i",
    goTomorrow: "Gara Boruutti Deemi",

    today: "Har'a",
    tomorrow: "Boru",

    planning: "KAROORA",
    yearPlanner: "Karoora Waggaa",
    days365: "Guyyaa 365",

    tomorrowMode: "Haala karoora boruu",
    tomorrowMessage:
      "Galgala dha. Amma karoora kee boruu qopheessi.",

    plans: "Karoora",
    plan: "Karoora",

    addPlan: "+ Karoora Dabali",
    createPlan: "+ Karoora Uumi",

    noPlan: "Guyyaa kanaaf karoora hin jiru",
    createFirstPlan:
      "Karoora guyyaa kee isa jalqabaa uumi.",

    planDetails: "Bal'ina Karooraa",
    planDetailsDescription:
      "Karoora kana maal irratti akka xiyyeeffatu murteessi.",

    planTitle: "Mata-duree Karooraa",
    startTime: "Yeroo Jalqabaa",
    finishTime: "Yeroo Xumuraa",

    priority: "Dursa",
    location: "Iddoo",
    notes: "Yaadannoo Karooraa",

    tasks: "Hojiiwwan",
    habits: "Amaloota",

    addTask: "+ Dabali",
    addHabit: "+ Dabali",

    noTasks: "Hojiiwwan ammallee hin dabalamin.",
    noHabits: "Amaloonni ammallee hin dabalamin.",

    save: "Olkaa'i",
    savePlan: "✓ Karoora Olkaa'i",

    deletePlan: "Karoora Haqi",

    markComplete: "✓ Xumurame Godhi",
    markActive: "↶ Hojii Irra Deebi'i",

    active: "Hojii irra",
    done: "Xumurame",

    scheduled: "karoorfame.",

    specificActions:
      "Hojiiwwan addaa xumuruun si irraa eegamu.",
    habitsDescription:
      "Gochaawwan xixiqqoo yeroo hunda shaakaluuf barbaaddu.",

    noDetails: "Karoora filadhu yookaan uumi",
    noDetailsDescription:
      "Karoora uumuuf 'Karoora Dabali' cuqaasi.",

    dailyPlans: "KAROORAWWAN GUYYAA",
    scheduledTime: "Yeroo karoorfame",

    startsAt: "Jalqaba",
    finishesAt: "Xumura",

    previous: "Guyyaa Duraa",
    next: "Guyyaa Itti Aanu",

    day: "Guyyaa",
    days: "guyyaa",
    time: "Yeroo",

    low: "Xiqqaa",
    medium: "Giddugaleessa",
    high: "Olaanaa",
    critical: "Baay'ee Olaanaa",

    taskPlaceholder: "Hojii tokko dabali...",
    habitPlaceholder: "Amala tokko dabali...",

    titlePlaceholder:
      "fkn. Yeroo Hojii Xiyyeeffannoo",
    locationPlaceholder:
      "fkn. Mana Kitaabaa, Mana, Waajjira",
    notesPlaceholder:
      "Waan galmaan ga'uu barbaaddu hunda barreessi...",

    close: "Cufi",

    deleteTask: "Hojii haqi",
    deleteHabit: "Amala haqi",
    deletePlanAria: "Karoora haqi",

    untitledPlan: "Karoora Mata-duree Hin Qabne",
    noTimeScheduled: "Yeroon hin karoorfamne",

    year: "Waggaa Itoophiyaa",
    month: "Ji'a",

    complete: "Xumurame",
    incomplete: "Hin xumuramne",

    items: "wantoota",
  },

  am: {
    months: {
      meskerem: "መስከረም",
      tikimt: "ጥቅምት",
      hidar: "ኅዳር",
      tahsas: "ታኅሣሥ",
      tir: "ጥር",
      yekatit: "የካቲት",
      megabit: "መጋቢት",
      miazia: "ሚያዝያ",
      ginbot: "ግንቦት",
      sene: "ሰኔ",
      hamle: "ሐምሌ",
      nehase: "ነሐሴ",
      pagume: "ጳጉሜ",
    },

    title: "የዕለት እቅድ",
    eyebrow: "LIFE GROWTH የዕለት እቅድ",
    subtitle:
      "ቀናትዎን ያቅዱ፣ ተግባሮችዎን ያደራጁ፣ ልማዶችን ይገንቡ እና እድገትዎን ይከታተሉ።",

    goToday: "ወደ ዛሬ ሂድ",
    goTomorrow: "ወደ ነገ ሂድ",

    today: "ዛሬ",
    tomorrow: "ነገ",

    planning: "እቅድ",
    yearPlanner: "የዓመት እቅድ",
    days365: "365 ቀናት",

    tomorrowMode: "የነገ እቅድ ሁኔታ",
    tomorrowMessage:
      "ምሽት ነው። አሁን የነገን እቅድ ያዘጋጁ።",

    plans: "እቅዶች",
    plan: "እቅድ",

    addPlan: "+ እቅድ ጨምር",
    createPlan: "+ እቅድ ፍጠር",

    noPlan: "ለዚህ ቀን እቅድ የለም",
    createFirstPlan:
      "የመጀመሪያውን የዕለት እቅድ ይፍጠሩ።",

    planDetails: "የእቅድ ዝርዝሮች",
    planDetailsDescription:
      "ይህ እቅድ ምን ላይ እንደሚያተኩር ይወስኑ።",

    planTitle: "የእቅድ ርዕስ",
    startTime: "የመጀመሪያ ሰዓት",
    finishTime: "የመጨረሻ ሰዓት",

    priority: "ቅድሚያ",
    location: "ቦታ",
    notes: "የእቅድ ማስታወሻ",

    tasks: "ተግባራት",
    habits: "ልማዶች",

    addTask: "+ ጨምር",
    addHabit: "+ ጨምር",

    noTasks:
      "እስካሁን ምንም ተግባር አልተጨመረም።",
    noHabits:
      "እስካሁን ምንም ልማድ አልተጨመረም።",

    save: "አስቀምጥ",
    savePlan: "✓ እቅድ አስቀምጥ",

    deletePlan: "እቅድ ሰርዝ",

    markComplete:
      "✓ እንደተጠናቀቀ ምልክት አድርግ",
    markActive: "↶ እንደ ንቁ መልስ",

    active: "ንቁ",
    done: "ተጠናቋል",

    scheduled: "ታቅዷል።",

    specificActions:
      "መጨረስ ያለብዎት የተወሰኑ ተግባራት።",
    habitsDescription:
      "በተከታታይ ለመለማመድ የሚፈልጓቸው ትንንሽ ተግባራት።",

    noDetails:
      "እቅድ ይምረጡ ወይም ይፍጠሩ",
    noDetailsDescription:
      "እቅድ ለመፍጠር ከላይ 'እቅድ ጨምር' የሚለውን ይጫኑ።",

    dailyPlans: "የዕለት እቅዶች",
    scheduledTime: "የታቀደ ሰዓት",

    startsAt: "ይጀምራል",
    finishesAt: "ይጠናቀቃል",

    previous: "ያለፈው ቀን",
    next: "ቀጣዩ",

    day: "ቀን",
    days: "ቀናት",
    time: "ሰዓት",

    low: "ዝቅተኛ",
    medium: "መካከለኛ",
    high: "ከፍተኛ",
    critical: "እጅግ ከፍተኛ",

    taskPlaceholder: "ተግባር ጨምር...",
    habitPlaceholder: "ልማድ ጨምር...",

    titlePlaceholder:
      "ለምሳሌ፦ የጥልቅ ስራ ጊዜ",
    locationPlaceholder:
      "ለምሳሌ፦ ቤተ-መጻሕፍት፣ ቤት፣ ቢሮ",
    notesPlaceholder:
      "ማሳካት የሚፈልጉትን ሁሉ ይጻፉ...",

    close: "ዝጋ",

    deleteTask: "ተግባር ሰርዝ",
    deleteHabit: "ልማድ ሰርዝ",
    deletePlanAria: "እቅድ ሰርዝ",

    untitledPlan: "ርዕስ የሌለው እቅድ",
    noTimeScheduled: "ሰዓት አልተወሰነም",

    year: "የኢትዮጵያ ዓመት",
    month: "ወር",

    complete: "ተጠናቋል",
    incomplete: "አልተጠናቀቀም",

    items: "ነገሮች",
  },
};

/* =========================================================
   UTILITIES
========================================================= */

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function detectLanguage(t) {
  try {
    const value = t("common.language");

    if (
      value === "Afaan" ||
      value === "Afaan Oromoo"
    ) {
      return "om";
    }

    if (
      value === "ቋንቋ" ||
      value === "ቋንቋዎች"
    ) {
      return "am";
    }

    return "en";
  } catch {
    return "en";
  }
}

function getPlannerTranslations(t) {
  const language = detectLanguage(t);

  return (
    DAILY_PLANNER_TRANSLATIONS[language] ||
    DAILY_PLANNER_TRANSLATIONS.en
  );
}

function getMonthName(t, monthIndex) {
  const dictionary = getPlannerTranslations(t);
  const key = ETHIOPIAN_MONTH_KEYS[monthIndex];

  return (
    dictionary.months[key] ||
    DAILY_PLANNER_TRANSLATIONS.en.months[key]
  );
}

/* =========================================================
   DATE HELPERS
========================================================= */

function getStartOfDay(date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
}

function getDayOfYear(date = new Date()) {
  const current = getStartOfDay(date);
  const newYear = getStartOfDay(
    ETHIOPIAN_NEW_YEAR_2018
  );

  const difference = Math.floor(
    (current.getTime() - newYear.getTime()) /
      86400000
  );

  if (difference < 0) return 1;

  if (difference >= TOTAL_DAYS) {
    return TOTAL_DAYS;
  }

  return difference + 1;
}

function getEthiopianDate(dayNumber) {
  let remaining = Number(dayNumber);

  if (
    !Number.isFinite(remaining) ||
    remaining < 1
  ) {
    remaining = 1;
  }

  remaining = Math.min(
    remaining,
    TOTAL_DAYS
  );

  for (
    let index = 0;
    index < MONTH_LENGTHS.length;
    index++
  ) {
    const length = MONTH_LENGTHS[index];

    if (remaining <= length) {
      return {
        day: remaining,
        monthIndex: index,
      };
    }

    remaining -= length;
  }

  return {
    day: 5,
    monthIndex: 12,
  };
}

function getTomorrowDay(day) {
  return day >= TOTAL_DAYS ? 1 : day + 1;
}

function getYesterdayDay(day) {
  return day <= 1 ? TOTAL_DAYS : day - 1;
}

/* =========================================================
   ID / TIME
========================================================= */

function createId() {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

function now() {
  return new Date().toISOString();
}

function formatTime(time) {
  if (!time) return "";

  const parts = String(time).split(":");

  if (parts.length < 2) {
    return String(time);
  }

  let hour = Number(parts[0]);
  const minute = parts[1];

  if (!Number.isFinite(hour)) {
    return String(time);
  }

  const suffix = hour >= 12 ? "PM" : "AM";

  hour %= 12;

  if (hour === 0) {
    hour = 12;
  }

  return `${hour}:${minute} ${suffix}`;
}

function getTimeRange(plan, dictionary) {
  const start = formatTime(plan?.startTime);
  const end = formatTime(plan?.endTime);

  if (start && end) {
    return `${start} → ${end}`;
  }

  if (start) {
    return `${start} →`;
  }

  if (end) {
    return `→ ${end}`;
  }

  return dictionary.noTimeScheduled;
}

/* =========================================================
   ITEMS
========================================================= */

function createTask(text = "") {
  const value = String(text).trim();

  if (!value) return null;

  const timestamp = now();

  return {
    id: createId(),
    text: value,
    completed: false,
    createdAt: timestamp,
    updatedAt: timestamp,
    type: "task",
  };
}

function createHabit(text = "") {
  const value = String(text).trim();

  if (!value) return null;

  const timestamp = now();

  return {
    id: createId(),
    text: value,
    completed: false,
    createdAt: timestamp,
    updatedAt: timestamp,
    type: "habit",
  };
}

function normalizeItem(item, type) {
  if (!item || typeof item !== "object") {
    return null;
  }

  const timestamp = now();

  const text =
    typeof item.text === "string"
      ? item.text
      : typeof item.title === "string"
        ? item.title
        : "";

  if (!text.trim()) {
    return null;
  }

  return {
    id: item.id || createId(),
    text: text.trim(),
    completed:
      item.completed === true ||
      item.completed === "true",
    createdAt:
      item.createdAt || timestamp,
    updatedAt:
      item.updatedAt || timestamp,
    type,
  };
}

/* =========================================================
   PLAN
========================================================= */

function createEmptyPlan() {
  const timestamp = now();

  return {
    id: createId(),

    /*
      Empty string is important.
      UI displays translated "Untitled Plan".
    */
    title: "",

    startTime: "",
    endTime: "",

    location: "",
    priority: "Medium",
    notes: "",

    tasks: [],
    habits: [],

    completed: false,

    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

function createEmptyDay() {
  return {
    plans: [],
  };
}

function normalizePlan(plan) {
  if (!plan || typeof plan !== "object") {
    return createEmptyPlan();
  }

  const defaultPlan = createEmptyPlan();

  const tasks = Array.isArray(plan.tasks)
    ? plan.tasks
        .map((item) =>
          normalizeItem(item, "task")
        )
        .filter(Boolean)
    : [];

  const habits = Array.isArray(plan.habits)
    ? plan.habits
        .map((item) =>
          normalizeItem(item, "habit")
        )
        .filter(Boolean)
    : [];

  return {
    ...defaultPlan,
    ...plan,

    id: plan.id || createId(),

    title:
      typeof plan.title === "string"
        ? plan.title
        : "",

    startTime:
      typeof plan.startTime === "string"
        ? plan.startTime
        : typeof plan.time === "string"
          ? plan.time
          : "",

    endTime:
      typeof plan.endTime === "string"
        ? plan.endTime
        : "",

    location:
      typeof plan.location === "string"
        ? plan.location
        : "",

    priority:
      typeof plan.priority === "string"
        ? plan.priority
        : "Medium",

    notes:
      typeof plan.notes === "string"
        ? plan.notes
        : "",

    tasks,
    habits,

    completed:
      plan.completed === true ||
      plan.completed === "true",

    createdAt:
      plan.createdAt || now(),

    updatedAt:
      plan.updatedAt || now(),
  };
}

function normalizeDay(day) {
  if (!day || typeof day !== "object") {
    return createEmptyDay();
  }

  return {
    plans: Array.isArray(day.plans)
      ? day.plans
          .map(normalizePlan)
          .filter(Boolean)
      : [],
  };
}

function normalizeData(data) {
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data)
  ) {
    return {};
  }

  const normalized = {};

  Object.entries(data).forEach(
    ([dayNumber, day]) => {
      const number = Number(dayNumber);

      if (
        !Number.isInteger(number) ||
        number < 1 ||
        number > TOTAL_DAYS
      ) {
        return;
      }

      normalized[number] = normalizeDay(day);
    }
  );

  return normalized;
}

/* =========================================================
   LOCAL STORAGE
========================================================= */

function loadPlannerData() {
  try {
    const saved =
      localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return {};
    }

    return normalizeData(
      JSON.parse(saved)
    );
  } catch (error) {
    console.error(
      "Failed to load Daily Planner:",
      error
    );

    return {};
  }
}

function savePlannerData(data) {
  try {
    const normalized =
      normalizeData(data);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );

    /*
      This event is only for OTHER components
      such as Dashboard.

      DailyPlanner itself does not listen to this
      event. This prevents the old infinite loop.
    */
    window.dispatchEvent(
      new CustomEvent(
        PLANNER_UPDATED_EVENT,
        {
          detail: {
            data: normalized,
            storageKey: STORAGE_KEY,
          },
        }
      )
    );

    return true;
  } catch (error) {
    console.error(
      "Failed to save Daily Planner:",
      error
    );

    return false;
  }
}

function isItemCompleted(item) {
  return (
    item?.completed === true ||
    item?.completed === "true"
  );
}

/* =========================================================
   COMPONENT
========================================================= */

export default function DailyPlanner() {
  const { t } = useLanguage();

  const text = useMemo(
    () => getPlannerTranslations(t),
    [t]
  );

  const todayNumber = getDayOfYear();

  const tomorrowNumber =
    getTomorrowDay(todayNumber);

  const currentHour =
    new Date().getHours();

  const isNightTime =
    currentHour >= 18;

  /* =======================================================
     STATE
  ======================================================= */

  const [plannerData, setPlannerData] =
    useState(() => loadPlannerData());

  const [selectedDay, setSelectedDay] =
    useState(null);

  const [selectedPlanId, setSelectedPlanId] =
    useState(null);

  const [taskInput, setTaskInput] =
    useState("");

  const [habitInput, setHabitInput] =
    useState("");

  /* =======================================================
     SAVE TO LOCAL STORAGE
  ======================================================= */

  useEffect(() => {
    savePlannerData(plannerData);
  }, [plannerData]);

  /* =======================================================
     CROSS-TAB SYNC ONLY
  ======================================================= */

  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== STORAGE_KEY) {
        return;
      }

      const incoming =
        loadPlannerData();

      setPlannerData((current) => {
        const currentString =
          JSON.stringify(current);

        const incomingString =
          JSON.stringify(incoming);

        if (
          currentString === incomingString
        ) {
          return current;
        }

        return incoming;
      });
    }

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  /* =======================================================
     SELECTED DAY
  ======================================================= */

  const currentDayData = useMemo(() => {
    if (selectedDay === null) {
      return createEmptyDay();
    }

    return (
      plannerData[selectedDay] ||
      createEmptyDay()
    );
  }, [plannerData, selectedDay]);

  const plans =
    currentDayData.plans || [];

  /* =======================================================
     SELECTED PLAN
  ======================================================= */

  const selectedPlan = useMemo(() => {
    if (!selectedPlanId) {
      return null;
    }

    return (
      plans.find(
        (plan) =>
          plan.id === selectedPlanId
      ) || null
    );
  }, [plans, selectedPlanId]);

  /* =======================================================
     DAY NAVIGATION
  ======================================================= */

  function openDay(dayNumber) {
    const safeDay = Math.min(
      Math.max(Number(dayNumber), 1),
      TOTAL_DAYS
    );

    const dayPlans =
      plannerData[safeDay]?.plans || [];

    setSelectedDay(safeDay);

    setSelectedPlanId(
      dayPlans.length > 0
        ? dayPlans[0].id
        : null
    );

    setTaskInput("");
    setHabitInput("");
  }

  function closeModal() {
    setSelectedDay(null);
    setSelectedPlanId(null);
    setTaskInput("");
    setHabitInput("");
  }

  function goToToday() {
    openDay(todayNumber);
  }

  function goToTomorrow() {
    openDay(tomorrowNumber);
  }

  function handleMainNavigation() {
    if (isNightTime) {
      goToTomorrow();
    } else {
      goToToday();
    }
  }

  /* =======================================================
     PLAN CRUD
  ======================================================= */

  function addPlan() {
    if (selectedDay === null) {
      return;
    }

    const newPlan =
      createEmptyPlan();

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      return {
        ...previous,

        [selectedDay]: {
          ...day,

          plans: [
            ...(day.plans || []),
            newPlan,
          ],
        },
      };
    });

    setSelectedPlanId(newPlan.id);

    setTaskInput("");
    setHabitInput("");
  }

  function updatePlan(
    field,
    value
  ) {
    if (
      selectedDay === null ||
      !selectedPlanId
    ) {
      return;
    }

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      const updatedPlans =
        (day.plans || []).map(
          (plan) => {
            if (
              plan.id !==
              selectedPlanId
            ) {
              return plan;
            }

            return {
              ...plan,

              [field]: value,

              updatedAt: now(),
            };
          }
        );

      return {
        ...previous,

        [selectedDay]: {
          ...day,
          plans: updatedPlans,
        },
      };
    });
  }

  function savePlan() {
    if (
      selectedDay === null ||
      !selectedPlanId
    ) {
      return;
    }

    setPlannerData((previous) => {
      const day =
        previous[selectedDay];

      if (!day) {
        return previous;
      }

      return {
        ...previous,

        [selectedDay]: {
          ...day,

          plans:
            (day.plans || []).map(
              (plan) =>
                plan.id ===
                selectedPlanId
                  ? {
                      ...plan,
                      updatedAt: now(),
                    }
                  : plan
            ),
        },
      };
    });
  }

  function deletePlan(planId) {
    if (selectedDay === null) {
      return;
    }

    const remainingPlans =
      plans.filter(
        (plan) =>
          plan.id !== planId
      );

    setPlannerData((previous) => {
      const day =
        previous[selectedDay] ||
        createEmptyDay();

      return {
        ...previous,

        [selectedDay]: {
          ...day,

          plans:
            (day.plans || []).filter(
              (plan) =>
                plan.id !== planId
            ),
        },
      };
    });

    if (
      selectedPlanId === planId
    ) {
      setSelectedPlanId(
        remainingPlans.length > 0
          ? remainingPlans[0].id
          : null
      );

      setTaskInput("");
      setHabitInput("");
    }
  }

  /* =======================================================
     TASKS
  ======================================================= */

  function addTask() {
    const value =
      taskInput.trim();

    if (
      !value ||
      !selectedPlan
    ) {
      return;
    }

    const task =
      createTask(value);

    if (!task) {
      return;
    }

    updatePlan("tasks", [
      ...(selectedPlan.tasks || []),
      task,
    ]);

    setTaskInput("");
  }

  /* =======================================================
     HABITS
  ======================================================= */

  function addHabit() {
    const value =
      habitInput.trim();

    if (
      !value ||
      !selectedPlan
    ) {
      return;
    }

    const habit =
      createHabit(value);

    if (!habit) {
      return;
    }

    updatePlan("habits", [
      ...(selectedPlan.habits || []),
      habit,
    ]);

    setHabitInput("");
  }

  /* =======================================================
     TOGGLE TASK / HABIT
  ======================================================= */

  function toggleItem(
    type,
    itemId
  ) {
    if (!selectedPlan) {
      return;
    }

    const updatedItems =
      (selectedPlan[type] || []).map(
        (item) => {
          if (
            item.id !== itemId
          ) {
            return item;
          }

          return {
            ...item,

            completed:
              !isItemCompleted(
                item
              ),

            updatedAt: now(),
          };
        }
      );

    updatePlan(
      type,
      updatedItems
    );
  }

  /* =======================================================
     DELETE TASK / HABIT
  ======================================================= */

  function deleteItem(
    type,
    itemId
  ) {
    if (!selectedPlan) {
      return;
    }

    const updatedItems =
      (selectedPlan[type] || [])
        .filter(
          (item) =>
            item.id !== itemId
        );

    updatePlan(
      type,
      updatedItems
    );
  }

  /* =======================================================
     COMPLETE PLAN
  ======================================================= */

  function togglePlanCompleted() {
    if (!selectedPlan) {
      return;
    }

    updatePlan(
      "completed",
      !selectedPlan.completed
    );
  }

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="daily-planner-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="page-header">

        <div className="page-header-content">

          <p className="eyebrow">
            {text.eyebrow}
          </p>

          <h1>
            {text.title}
          </h1>

          <p className="dashboard-subtitle">
            {text.subtitle}
          </p>

        </div>

        <div className="quick-day-actions">

          <button
            type="button"
            className="today-jump-button"
            onClick={
              handleMainNavigation
            }
          >
            <span className="today-button-dot" />

            {isNightTime
              ? text.goTomorrow
              : text.goToday}
          </button>

          <button
            type="button"
            className="secondary-day-button"
            onClick={goToToday}
          >
            {text.today}
          </button>

          <button
            type="button"
            className="secondary-day-button"
            onClick={goToTomorrow}
          >
            {text.tomorrow}
          </button>

        </div>

        {isNightTime && (
          <div className="tomorrow-planning-notice">

            <span className="notice-icon">
              🌙
            </span>

            <div>
              <strong>
                {text.tomorrowMode}
              </strong>

              <p>
                {text.tomorrowMessage}
              </p>
            </div>

          </div>
        )}

      </header>

      {/* =================================================
          YEAR PLANNER
      ================================================= */}

      <main className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {text.planning}
            </p>

            <h2>
              {text.yearPlanner}
            </h2>

          </div>

          <span className="year-count">
            {text.days365}
          </span>

        </div>

        <div className="today-info-bar">

          <span className="today-live-dot" />

          <div>

            <strong>
              {text.today}
            </strong>

            <span>
              {text.day}{" "}
              {todayNumber}
              {" · "}
              {
                getEthiopianDate(
                  todayNumber
                ).day
              }{" "}
              {
                getMonthName(
                  t,
                  getEthiopianDate(
                    todayNumber
                  ).monthIndex
                )
              }
            </span>

          </div>

        </div>

        <div className="year-tracker">

          {ETHIOPIAN_MONTH_KEYS.map(
            (
              monthKey,
              monthIndex
            ) => {

              const monthName =
                getMonthName(
                  t,
                  monthIndex
                );

              const monthStart =
                MONTH_LENGTHS
                  .slice(
                    0,
                    monthIndex
                  )
                  .reduce(
                    (
                      sum,
                      value
                    ) =>
                      sum + value,
                    0
                  ) + 1;

              const monthDays =
                MONTH_LENGTHS[
                  monthIndex
                ];

              const days =
                Array.from(
                  {
                    length:
                      monthDays,
                  },
                  (_, index) =>
                    monthStart +
                    index
                );

              return (
                <section
                  className="month-section"
                  key={monthKey}
                >

                  <div className="month-title">

                    <div>

                      <h3>
                        {monthName}
                      </h3>

                      <span>
                        {monthDays}{" "}
                        {text.days}
                      </span>

                    </div>

                  </div>

                  <div className="days-grid">

                    {days.map(
                      (dayNumber) => {

                        const day =
                          plannerData[
                            dayNumber
                          ];

                        const dayPlans =
                          day?.plans ||
                          [];

                        const hasData =
                          dayPlans.length >
                          0;

                        const totalItems =
                          dayPlans.reduce(
                            (
                              total,
                              plan
                            ) =>
                              total +
                              (
                                plan.tasks ||
                                []
                              ).length +
                              (
                                plan.habits ||
                                []
                              ).length,
                            0
                          );

                        const completedItems =
                          dayPlans.reduce(
                            (
                              total,
                              plan
                            ) =>
                              total +
                              (
                                plan.tasks ||
                                []
                              ).filter(
                                isItemCompleted
                              ).length +
                              (
                                plan.habits ||
                                []
                              ).filter(
                                isItemCompleted
                              ).length,
                            0
                          );

                        const isToday =
                          dayNumber ===
                          todayNumber;

                        const isTomorrow =
                          dayNumber ===
                          tomorrowNumber;

                        const isSelected =
                          dayNumber ===
                          selectedDay;

                        const completed =
                          totalItems >
                            0 &&
                          completedItems ===
                            totalItems;

                        return (
                          <button
                            type="button"
                            key={
                              dayNumber
                            }
                            className={cx(
                              "day-box",

                              hasData &&
                                "has-data",

                              isToday &&
                                "today-day",

                              isTomorrow &&
                                "tomorrow-day",

                              isSelected &&
                                "selected",

                              completed &&
                                "day-completed"
                            )}
                            onClick={() =>
                              openDay(
                                dayNumber
                              )
                            }
                          >

                            {isToday && (
                              <span className="today-badge">
                                {text.today.toUpperCase()}
                              </span>
                            )}

                            {!isToday &&
                              isTomorrow && (
                                <span className="tomorrow-badge">
                                  {text.tomorrow.toUpperCase()}
                                </span>
                              )}

                            <strong>
                              {
                                getEthiopianDate(
                                  dayNumber
                                ).day
                              }
                            </strong>

                            <small>
                              {
                                getMonthName(
                                  t,
                                  getEthiopianDate(
                                    dayNumber
                                  ).monthIndex
                                )
                              }
                            </small>

                            {hasData && (
                              <span className="day-indicators">

                                <span className="task-dot">
                                  {
                                    dayPlans.length
                                  }
                                </span>

                              </span>
                            )}

                            {totalItems >
                              0 && (
                              <span className="day-progress">
                                {
                                  completedItems
                                }
                                /
                                {
                                  totalItems
                                }
                              </span>
                            )}

                          </button>
                        );
                      }
                    )}

                  </div>

                </section>
              );
            }
          )}

        </div>

      </main>

      {/* =================================================
          MODAL
      ================================================= */}

      {selectedDay !== null && (

        <div
          className="day-modal-overlay"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              closeModal();
            }
          }}
        >

          <div className="day-modal">

            {/* =================================================
                MODAL HEADER
            ================================================= */}

            <header className="day-modal-header">

              <div className="modal-header-main">

                <div className="modal-day-label">

                  <p className="eyebrow">

                    {selectedDay ===
                    todayNumber
                      ? text.today.toUpperCase()
                      : selectedDay ===
                          tomorrowNumber
                        ? text.tomorrow.toUpperCase()
                        : `${text.day} ${selectedDay}`}

                  </p>

                  {selectedDay ===
                    todayNumber && (
                    <span className="modal-today-badge">
                      {text.today.toUpperCase()}
                    </span>
                  )}

                  {selectedDay ===
                    tomorrowNumber &&
                    selectedDay !==
                      todayNumber && (
                      <span className="modal-tomorrow-badge">
                        {text.tomorrow.toUpperCase()}
                      </span>
                    )}

                </div>

                <h2>

                  {
                    getEthiopianDate(
                      selectedDay
                    ).day
                  }{" "}

                  {
                    getMonthName(
                      t,
                      getEthiopianDate(
                        selectedDay
                      ).monthIndex
                    )
                  }

                </h2>

                <p>
                  {plans.length}{" "}

                  {plans.length === 1
                    ? text.plan
                    : text.plans}{" "}

                  {text.scheduled}
                </p>

              </div>

              <button
                type="button"
                className="modal-close-button"
                onClick={closeModal}
                aria-label={
                  text.close
                }
              >
                ×
              </button>

            </header>

            {/* =================================================
                NAVIGATION
            ================================================= */}

            <div className="modal-day-navigation">

              <button
                type="button"
                onClick={() =>
                  openDay(
                    getYesterdayDay(
                      selectedDay
                    )
                  )
                }
              >
                ← {text.previous}
              </button>

              <button
                type="button"
                onClick={goToToday}
              >
                {text.today}
              </button>

              <button
                type="button"
                onClick={goToTomorrow}
              >
                {text.tomorrow} →
              </button>

            </div>

            {/* =================================================
                WORKSPACE
            ================================================= */}

            <div className="planner-workspace">

              {/* =================================================
                  PLANS SIDEBAR
              ================================================= */}

              <aside className="plans-sidebar">

                <div className="plans-overview-header">

                  <div>

                    <p className="eyebrow">
                      {text.dailyPlans}
                    </p>

                    <h3>
                      {plans.length}{" "}

                      {plans.length ===
                      1
                        ? text.plan
                        : text.plans}
                    </h3>

                  </div>

                  <button
                    type="button"
                    className="add-plan-button"
                    onClick={
                      addPlan
                    }
                  >
                    {text.addPlan}
                  </button>

                </div>

                {plans.length ===
                0 ? (

                  <div className="plans-empty-state">

                    <div className="plans-empty-icon">
                      +
                    </div>

                    <h3>
                      {text.noPlan}
                    </h3>

                    <p>
                      {
                        text.createFirstPlan
                      }
                    </p>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={
                        addPlan
                      }
                    >
                      {
                        text.createPlan
                      }
                    </button>

                  </div>

                ) : (

                  <div className="plans-list">

                    {plans.map(
                      (
                        plan,
                        index
                      ) => (

                        <div
                          className={cx(
                            "plan-card",

                            selectedPlanId ===
                              plan.id &&
                              "active"
                          )}
                          key={
                            plan.id
                          }
                        >

                          <button
                            type="button"
                            className="plan-card-main"
                            onClick={() =>
                              setSelectedPlanId(
                                plan.id
                              )
                            }
                          >

                            <span className="plan-number">
                              {index +
                                1}
                            </span>

                            <div className="plan-card-content">

                              <div className="plan-card-title-row">

                                <h4>
                                  {plan.title ||
                                    text.untitledPlan}
                                </h4>

                                <span className="plan-progress-badge">
                                  {plan.completed
                                    ? text.done
                                    : text.active}
                                </span>

                              </div>

                              <span className="plan-card-time">
                                🕐{" "}
                                {
                                  getTimeRange(
                                    plan,
                                    text
                                  )
                                }
                              </span>

                              <span className="plan-card-meta">

                                ✓{" "}
                                {
                                  (
                                    plan.tasks ||
                                    []
                                  ).length
                                }{" "}
                                {text.tasks}

                                {" • "}

                                ↻{" "}
                                {
                                  (
                                    plan.habits ||
                                    []
                                  ).length
                                }{" "}
                                {text.habits}

                              </span>

                            </div>

                          </button>

                          <button
                            type="button"
                            className="plan-delete-button"
                            onClick={() =>
                              deletePlan(
                                plan.id
                              )
                            }
                            aria-label={
                              text.deletePlanAria
                            }
                          >
                            ×
                          </button>

                        </div>

                      )
                    )}

                  </div>

                )}

              </aside>

              {/* =================================================
                  EDITOR
              ================================================= */}

              <section className="plan-editor">

                {!selectedPlan ? (

                  <div className="no-plan-details">

                    <div className="no-plan-icon">
                      +
                    </div>

                    <h3>
                      {text.noDetails}
                    </h3>

                    <p>
                      {
                        text.noDetailsDescription
                      }
                    </p>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={
                        addPlan
                      }
                    >
                      {
                        text.createPlan
                      }
                    </button>

                  </div>

                ) : (

                  <>

                    {/* =================================================
                        PLAN DETAILS
                    ================================================= */}

                    <section className="planner-section">

                      <div className="planner-section-heading">

                        <div className="section-icon">
                          📝
                        </div>

                        <div>

                          <h3>
                            {
                              text.planDetails
                            }
                          </h3>

                          <p>
                            {
                              text.planDetailsDescription
                            }
                          </p>

                        </div>

                      </div>

                      <div className="planner-form-grid">

                        <div className="form-group full-width">

                          <label>
                            {
                              text.planTitle
                            }
                          </label>

                          <input
                            value={
                              selectedPlan.title ||
                              ""
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "title",
                                event.target.value
                              )
                            }
                            placeholder={
                              text.titlePlaceholder
                            }
                          />

                        </div>

                        <div className="form-group">

                          <label>
                            {
                              text.startTime
                            }
                          </label>

                          <input
                            type="time"
                            value={
                              selectedPlan.startTime ||
                              ""
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "startTime",
                                event.target.value
                              )
                            }
                          />

                          {selectedPlan.startTime && (
                            <small className="time-preview">

                              {
                                text.startsAt
                              }{" "}

                              {
                                formatTime(
                                  selectedPlan.startTime
                                )
                              }

                            </small>
                          )}

                        </div>

                        <div className="form-group">

                          <label>
                            {
                              text.finishTime
                            }
                          </label>

                          <input
                            type="time"
                            value={
                              selectedPlan.endTime ||
                              ""
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "endTime",
                                event.target.value
                              )
                            }
                          />

                          {selectedPlan.endTime && (
                            <small className="time-preview">

                              {
                                text.finishesAt
                              }{" "}

                              {
                                formatTime(
                                  selectedPlan.endTime
                                )
                              }

                            </small>
                          )}

                        </div>

                        <div className="form-group">

                          <label>
                            {
                              text.priority
                            }
                          </label>

                          <select
                            value={
                              selectedPlan.priority ||
                              "Medium"
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "priority",
                                event.target.value
                              )
                            }
                          >

                            <option value="Low">
                              {text.low}
                            </option>

                            <option value="Medium">
                              {text.medium}
                            </option>

                            <option value="High">
                              {text.high}
                            </option>

                            <option value="Critical">
                              {text.critical}
                            </option>

                          </select>

                        </div>

                        <div className="form-group">

                          <label>
                            {
                              text.location
                            }
                          </label>

                          <input
                            value={
                              selectedPlan.location ||
                              ""
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "location",
                                event.target.value
                              )
                            }
                            placeholder={
                              text.locationPlaceholder
                            }
                          />

                        </div>

                        <div className="form-group full-width">

                          <label>
                            {text.notes}
                          </label>

                          <textarea
                            value={
                              selectedPlan.notes ||
                              ""
                            }
                            onChange={(
                              event
                            ) =>
                              updatePlan(
                                "notes",
                                event.target.value
                              )
                            }
                            placeholder={
                              text.notesPlaceholder
                            }
                          />

                        </div>

                      </div>

                      {(selectedPlan.startTime ||
                        selectedPlan.endTime) && (

                        <div className="plan-time-summary">

                          <span>
                            🕐{" "}
                            {
                              text.scheduledTime
                            }
                          </span>

                          <strong>
                            {
                              getTimeRange(
                                selectedPlan,
                                text
                              )
                            }
                          </strong>

                        </div>

                      )}

                    </section>

                    {/* =================================================
                        TASKS
                    ================================================= */}

                    <section className="planner-section">

                      <div className="planner-section-heading">

                        <div className="section-icon task-icon">
                          ✓
                        </div>

                        <div>

                          <div className="heading-with-count">

                            <h3>
                              {text.tasks}
                            </h3>

                            <span>
                              {
                                (
                                  selectedPlan.tasks ||
                                  []
                                ).length
                              }
                            </span>

                          </div>

                          <p>
                            {
                              text.specificActions
                            }
                          </p>

                        </div>

                      </div>

                      <div className="item-add-row">

                        <input
                          value={
                            taskInput
                          }
                          onChange={(
                            event
                          ) =>
                            setTaskInput(
                              event.target.value
                            )
                          }
                          onKeyDown={(
                            event
                          ) => {

                            if (
                              event.key ===
                              "Enter"
                            ) {

                              event.preventDefault();

                              addTask();
                            }
                          }}
                          placeholder={
                            text.taskPlaceholder
                          }
                        />

                        <button
                          type="button"
                          className="add-button"
                          onClick={
                            addTask
                          }
                        >
                          {
                            text.addTask
                          }
                        </button>

                      </div>

                      <div className="modal-item-list">

                        {(
                          selectedPlan.tasks ||
                          []
                        ).length ===
                        0 ? (

                          <div className="modal-empty">
                            {
                              text.noTasks
                            }
                          </div>

                        ) : (

                          selectedPlan.tasks.map(
                            (task) => (

                              <div
                                className={cx(
                                  "modal-item",
                                  task.completed &&
                                    "completed"
                                )}
                                key={
                                  task.id
                                }
                              >

                                <button
                                  type="button"
                                  className={cx(
                                    "modal-check",
                                    task.completed &&
                                      "checked"
                                  )}
                                  onClick={() =>
                                    toggleItem(
                                      "tasks",
                                      task.id
                                    )
                                  }
                                >
                                  {task.completed
                                    ? "✓"
                                    : ""}
                                </button>

                                <span>
                                  {
                                    task.text
                                  }
                                </span>

                                <button
                                  type="button"
                                  className="modal-delete"
                                  onClick={() =>
                                    deleteItem(
                                      "tasks",
                                      task.id
                                    )
                                  }
                                  aria-label={
                                    text.deleteTask
                                  }
                                >
                                  ×
                                </button>

                              </div>

                            )
                          )

                        )}

                      </div>

                    </section>

                    {/* =================================================
                        HABITS
                    ================================================= */}

                    <section className="planner-section">

                      <div className="planner-section-heading">

                        <div className="section-icon habit-icon">
                          ↻
                        </div>

                        <div>

                          <div className="heading-with-count">

                            <h3>
                              {
                                text.habits
                              }
                            </h3>

                            <span>
                              {
                                (
                                  selectedPlan.habits ||
                                  []
                                ).length
                              }
                            </span>

                          </div>

                          <p>
                            {
                              text.habitsDescription
                            }
                          </p>

                        </div>

                      </div>

                      <div className="item-add-row">

                        <input
                          value={
                            habitInput
                          }
                          onChange={(
                            event
                          ) =>
                            setHabitInput(
                              event.target.value
                            )
                          }
                          onKeyDown={(
                            event
                          ) => {

                            if (
                              event.key ===
                              "Enter"
                            ) {

                              event.preventDefault();

                              addHabit();
                            }
                          }}
                          placeholder={
                            text.habitPlaceholder
                          }
                        />

                        <button
                          type="button"
                          className="add-button"
                          onClick={
                            addHabit
                          }
                        >
                          {
                            text.addHabit
                          }
                        </button>

                      </div>

                      <div className="modal-item-list">

                        {(
                          selectedPlan.habits ||
                          []
                        ).length ===
                        0 ? (

                          <div className="modal-empty">
                            {
                              text.noHabits
                            }
                          </div>

                        ) : (

                          selectedPlan.habits.map(
                            (habit) => (

                              <div
                                className={cx(
                                  "modal-item",
                                  habit.completed &&
                                    "completed"
                                )}
                                key={
                                  habit.id
                                }
                              >

                                <button
                                  type="button"
                                  className={cx(
                                    "modal-check",
                                    habit.completed &&
                                      "checked"
                                  )}
                                  onClick={() =>
                                    toggleItem(
                                      "habits",
                                      habit.id
                                    )
                                  }
                                >
                                  {habit.completed
                                    ? "✓"
                                    : ""}
                                </button>

                                <span>
                                  {
                                    habit.text
                                  }
                                </span>

                                <button
                                  type="button"
                                  className="modal-delete"
                                  onClick={() =>
                                    deleteItem(
                                      "habits",
                                      habit.id
                                    )
                                  }
                                  aria-label={
                                    text.deleteHabit
                                  }
                                >
                                  ×
                                </button>

                              </div>

                            )
                          )

                        )}

                      </div>

                    </section>

                  </>

                )}

              </section>

            </div>

            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="day-modal-footer">

              {selectedPlan ? (

                <>

                  <button
                    type="button"
                    className="danger-button"
                    onClick={() =>
                      deletePlan(
                        selectedPlan.id
                      )
                    }
                  >
                    {
                      text.deletePlan
                    }
                  </button>

                  <div className="footer-right">

                    <button
                      type="button"
                      className="done-button"
                      onClick={
                        togglePlanCompleted
                      }
                    >
                      {selectedPlan.completed
                        ? text.markActive
                        : text.markComplete}
                    </button>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={
                        savePlan
                      }
                    >
                      {text.save}
                    </button>

                  </div>

                </>

              ) : (

                <button
                  type="button"
                  className="primary-button"
                  onClick={
                    addPlan
                  }
                >
                  {
                    text.createPlan
                  }
                </button>

              )}

            </footer>

          </div>

        </div>

      )}

    </div>
  );
}