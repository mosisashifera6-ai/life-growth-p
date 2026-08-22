import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/* =========================================================
   LANGUAGE CONTEXT
   ========================================================= */

const LanguageContext = createContext(null);

const STORAGE_KEY = "lifeGrowth_language";

const SUPPORTED_LANGUAGES = ["en", "om", "am"];

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const translations = {
  /* =======================================================
     ENGLISH
     ======================================================= */

  en: {
    /* =====================================================
       COMMON
       ===================================================== */

    common: {
      language: "Language",
      home: "Home",
      openLifeOS: "Open Life OS",
      startBuilding: "Start Building",
      exploreLifeOS: "Explore Life OS",
      enterLifeGrowth: "Enter Life Growth",

      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      add: "Add",
      close: "Close",

      back: "Back",
      next: "Next",
      previous: "Previous",

      search: "Search",
      loading: "Loading...",

      yes: "Yes",
      no: "No",
      all: "All",
      none: "None",

      today: "Today",
      completed: "Completed",
      active: "Active",

      progress: "Progress",

      name: "Name",
      title: "Title",
      description: "Description",

      date: "Date",
      time: "Time",

      status: "Status",
      category: "Category",
      priority: "Priority",
      notes: "Notes",
    },

    /* =====================================================
       SIDEBAR
       ===================================================== */

    sidebar: {
      brand: "LIFE GROWTH",
      subtitle: "Personal Life OS",

      openMenu: "Open navigation",
      closeMenu: "Close navigation",

      sections: {
        plan: "PLAN",
        do: "DO",
        grow: "GROW",
        review: "REVIEW",
        system: "SYSTEM",
      },

      vision: "Vision",
      goals: "Goals",

      dashboard: "Dashboard",
      dailyPlanner: "Daily Planner",
      projects: "Projects",

      learning: "Learning",
      journal: "Journal",
      relationships: "Relationships",
      finance: "Finance",

      progress: "Progress",
      reviews: "Reviews",
      achievements: "Achievements",

      settings: "Settings",
    },

    /* =====================================================
       PAGES
       ===================================================== */

    pages: {
      dashboard: "Dashboard",
      vision: "Vision",
      goals: "Goals",
      dailyPlanner: "Daily Planner",
      projects: "Projects",
      learning: "Learning",
      journal: "Journal",
      relationships: "Relationships",
      finance: "Finance",
      progress: "Progress",
      reviews: "Reviews",
      achievements: "Achievements",
      settings: "Settings",
    },
    journal: {
  kicker: "PERSONAL REFLECTION",
  title: "Journal",
  subtitle: "A quiet space to reflect, learn, and grow.",

  editEntry: "EDIT ENTRY",
  newEntry: "NEW ENTRY",
  editTitle: "Edit your reflection",
  writeToday: "Write today's reflection",

  editDescription:
    "Update your thoughts and save your changes.",

  writeDescription:
    "Capture what happened, what you learned, and what matters to you.",

  moods: {
    great: "Great",
    good: "Good",
    okay: "Okay",
    sad: "Sad",
    bad: "Bad",
  },

  stats: {
    ariaLabel: "Journal statistics",
    totalEntries: "Total Entries",
    entriesCreated: "Entries created",
    latestMood: "Latest Mood",
    latestMoodDescription: "From your latest entry",
    reflection: "Reflection",
    active: "Active",
    start: "Start",
    reflectionDescription: "Your personal space",
    entriesFound: "Entries Found",
    searchResults: "Matching your search",
  },

  form: {
    title: "Title",
    titlePlaceholder:
      "Give this reflection a meaningful title...",
    moodQuestion: "How are you feeling?",
    reflection: "Reflection",
    reflectionPlaceholder:
      "Write about your day, thoughts, lessons, gratitude, challenges, or anything you want to remember...",
    characters: "characters",
  },

  actions: {
    save: "Save Entry",
    update: "Update Entry",
  },

  yourJournal: "YOUR JOURNAL",
  pastReflections: "Past Reflections",

  searchPlaceholder: "Search your journal...",
  clearSearch: "Clear search",

  updated: "Updated",

  deleteConfirm:
    "Are you sure you want to delete this journal entry?",

  empty: {
    title: "Your journal is empty",
    noResults: "No entries found",
    start:
      "Write your first reflection above and begin documenting your journey.",
    searchAgain:
      "Try a different search term.",
  },

  summary: {
    kicker: "JOURNAL SUMMARY",
    emptyTitle:
      "Start documenting your journey.",
    oneTitle:
      "You've started your reflection journey. Keep going.",
    manyTitle:
      "Keep reflecting. Your past can teach your future.",
    oneEntry: "journal entry",
    manyEntries: "journal entries",
    savedLocally:
      "saved locally on this device.",
  },
},

    /* =====================================================
       DAILY PLANNER
       ===================================================== */

    dailyPlanner: {
      title: "Daily Planner",
      subtitle: "Plan your days with intention.",
      yearPlanner: "Year Planner",
      yearTracker: "Year Tracker",
      today: "Today",
      tomorrow: "Tomorrow",
      previous: "Previous",
      next: "Next",
      jumpToToday: "Jump to Today",
      day: "Day",
      days: "Days",
      month: "Month",
      months: "Months",
      plans: "Plans",
      plan: "Plan",
      addPlan: "Add Plan",
      newPlan: "New Plan",
      planDetails: "Plan Details",
      planOverview: "Plan Overview",
      titleLabel: "Title",
      time: "Time",
      location: "Location",
      priority: "Priority",
      notes: "Notes",
      tasks: "Tasks",
      task: "Task",
      addTask: "Add Task",
      newTask: "New Task",
      habits: "Habits",
      habit: "Habit",
      addHabit: "Add Habit",
      newHabit: "New Habit",
      progress: "Progress",
      completed: "Completed",
      incomplete: "Incomplete",
      complete: "Complete",
      savePlan: "Save Plan",
      deletePlan: "Delete Plan",
      cancel: "Cancel",
      close: "Close",
      edit: "Edit",
      noPlans: "No plans yet.",
      noTasks: "No tasks yet.",
      noHabits: "No habits yet.",
      addFirstPlan: "Add your first plan for this day.",
      addTaskPlaceholder: "Enter task...",
      addHabitPlaceholder: "Enter habit...",
      low: "Low",
      medium: "Medium",
      high: "High",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      planCompleted: "Plan completed",
      markComplete: "Mark as complete",
      markIncomplete: "Mark as incomplete",
      deleteConfirmation: "Are you sure you want to delete this plan?",
      taskCompleted: "Task completed",
      habitCompleted: "Habit completed",
      progressOf: "progress",
      monthsNames: {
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
        pagumen: "Pagumen",
      },
    },

    /* =====================================================
       HEADER
       ===================================================== */

    header: {
      systemLabel: "PERSONAL LIFE OS",
      buildYourLife: "BUILD YOUR LIFE",
      dailyDirection: "DAILY DIRECTION",
      newMotivation: "New motivation",
      profile: "Profile",

      quotes: [
        {
          quote:
            "Your future is created by what you do today.",
          author: "Robert Kiyosaki",
        },
        {
          quote:
            "Small steps every day create extraordinary results.",
          author: "Life Growth",
        },
        {
          quote:
            "Discipline is choosing between what you want now and what you want most.",
          author: "Abraham Lincoln",
        },
        {
          quote:
            "The direction of your life matters more than your speed.",
          author: "Life Growth",
        },
        {
          quote:
            "You do not need to see the whole path. Just take the next step.",
          author: "Life Growth",
        },
        {
          quote:
            "Build the habits today that your future self will thank you for.",
          author: "Life Growth",
        },
        {
          quote:
            "A clear vision turns ordinary effort into intentional progress.",
          author: "Life Growth",
        },
        {
          quote:
            "Consistency compounds. Keep showing up.",
          author: "Life Growth",
        },
        {
          quote:
            "Focus on becoming, not merely achieving.",
          author: "Life Growth",
        },
        {
          quote:
            "The life you want is built one deliberate decision at a time.",
          author: "Life Growth",
        },
        {
          quote:
            "Do something today that moves your future forward.",
          author: "Life Growth",
        },
        {
          quote:
            "Your goals give direction. Your habits create the result.",
          author: "Life Growth",
        },
      ],
    },

    /* =====================================================
       LANDING
       ===================================================== */

    landing: {
      personalLifeOS: "Personal Life OS",
      oneSystem: "ONE SYSTEM",
      system: "THE SYSTEM",
      philosophyLabel: "PHILOSOPHY",

      badge: "DESIGN YOUR LIFE WITH INTENTION",

      heroTitle1: "Design the life",
      heroTitle2: "you want to live.",

      heroDescription:
        "Life Growth brings your vision, goals, habits, planning, learning, and progress into one focused personal operating system.",

      plan: "PLAN",
      execute: "EXECUTE",
      grow: "GROW",

      everythingTitle1: "Everything you need",
      everythingTitle2: "to build your life.",

      everythingDescription:
        "A complete personal system designed to help you think clearly, act consistently, and grow deliberately.",

      features: {
        vision: {
          title: "Vision",
          description:
            "Define the future you want and the person you want to become.",
        },

        goals: {
          title: "Goals",
          description:
            "Turn your vision into measurable goals with clear progress.",
        },

        planner: {
          title: "Daily Planner",
          description:
            "Transform your priorities into focused daily action.",
        },

        habits: {
          title: "Habits",
          description:
            "Build systems and routines that make consistency easier.",
        },

        learning: {
          title: "Learning",
          description:
            "Organize your knowledge, skills, books, and learning journey.",
        },

        progress: {
          title: "Progress",
          description:
            "See how your effort compounds across every area of life.",
        },
      },

      systemTitle:
        "A simple system for meaningful growth.",

      steps: {
        plan: {
          title: "Plan",
          text:
            "Clarify what matters and decide where you want to go.",
        },

        execute: {
          title: "Execute",
          text:
            "Turn your priorities into focused actions every day.",
        },

        review: {
          title: "Review",
          text:
            "Reflect on your progress and identify what needs to change.",
        },

        grow: {
          title: "Grow",
          text:
            "Improve continuously and build a better version of yourself.",
        },
      },

      philosophyTitle1: "Your life",
      philosophyTitle2: "doesn't happen",
      philosophyTitle3: "by accident.",

      philosophyDescription:
        "Life Growth is built around one idea: intentional living. Define your direction, build the systems that support it, and consistently take the next meaningful step.",

      nextChapter: "YOUR NEXT CHAPTER",

      finalTitle1: "Build a life",
      finalTitle2: "you are proud of.",

      footer: "Built for intentional growth.",
    },

    /* =====================================================
       3D
       ===================================================== */

    threeD: {
      lifeGrowth: "LIFE GROWTH",
      personalLifeOS: "PERSONAL LIFE OS",
      goals: "GOALS",
      habits: "HABITS",
      today: "TODAY",
      progress: "PROGRESS",
      dailyProgress: "DAILY PROGRESS",
      buildTrackGrow: "BUILD • TRACK • GROW",
    },
    en: {
  finance: {
    hero: {
      kicker: "GROW · FINANCE",
      title: "Build a better",
      titleHighlight: "financial future.",
      description:
        "Understand where your money goes, control your spending, and build financial habits that support the life you want.",
    },

    tools: {
      kicker: "MONEY MANAGEMENT",
      title: "Finance Tools",
      description:
        "Manage different parts of your financial life.",

      transactions: {
        title: "Transactions",
        description:
          "Record and manage your income and expenses.",
      },

      budget: {
        title: "Budget",
        description:
          "Plan your spending and control your limits.",
      },

      savings: {
        title: "Savings Goals",
        description:
          "Set targets and track your savings progress.",
      },
    },

    snapshot: {
      income: {
        label: "MONEY RECEIVED",
        description: "Total recorded income",
      },

      expenses: {
        label: "MONEY SPENT",
        description: "Total recorded expenses",
      },

      balance: {
        label: "CURRENT BALANCE",
        description: "Income minus expenses",
      },

      savings: {
        label: "SAVINGS GOALS",
        saved: "saved",
      },
    },

    spending: {
      kicker: "SPENDING",
      title: "Spending by Category",
      description:
        "See where your recorded expenses are going.",
      ofExpenses: "of total expenses",
    },

    savingsOverview: {
      kicker: "SAVINGS",
      title: "Savings Overview",
      description:
        "Your overall progress toward your savings targets.",
      totalSaved: "TOTAL SAVED",
      totalTarget: "TOTAL TARGET",
      remaining: "REMAINING",
      progress: "OVERALL PROGRESS",
    },

    actions: {
      manage: "Manage →",
      viewAll: "View all →",
    },

    activity: {
      kicker: "ACTIVITY",
      title: "Recent Transactions",
      description:
        "Your latest recorded financial activity.",
    },

    transactions: {
      empty: {
        title: "No transactions yet",
        description:
          "Add your first income or expense to start building your financial history.",
        button: "+ Add Transaction",
      },
    },

    transaction: "Transaction",

    categories: {
      other: "Other",
      food: "Food",
      transport: "Transport",
      education: "Education",
      health: "Health",
      shopping: "Shopping",
      housing: "Housing",
      entertainment: "Entertainment",
      bills: "Bills",
    },

    goals: {
      kicker: "FUTURE",
      title: "Savings Goals",
      description:
        "Turn your financial goals into measurable progress.",
      goalLabel: "SAVINGS GOAL",
      goal: "Savings Goal",
      target: "Target",

      empty: {
        title: "No savings goals yet",
        description:
          "Create a goal and start building toward something meaningful.",
        button: "+ Create Goal",
      },
    },

    summary: {
      kicker: "FINANCIAL SUMMARY",

      empty: {
        title:
          "Start building your financial picture.",
        description:
          "Record your income and expenses to understand your current financial position.",
      },

      positive: {
        title:
          "Your recorded income is ahead of your expenses.",
        description:
          "Keep tracking your spending and use part of your surplus to build meaningful financial goals.",
      },

      negative: {
        title:
          "Your recorded expenses are higher than your income.",
        description:
          "Review your spending and identify unnecessary expenses you can reduce.",
      },

      balanced: {
        title:
          "Your recorded income and expenses are balanced.",
        description:
          "Continue tracking consistently so you can make better financial decisions.",
      },
    },
  },
},
reviews: {
    header: {
      eyebrow: "REVIEW",
      title: "Reviews",
      subtitle:
        "Review your progress, understand your patterns, and decide what to improve next.",
    },

    period: {
      week: "This Week",
      month: "This Month",
      year: "This Year",
      weekShort: "Week",
      monthShort: "Month",
      yearShort: "Year",
    },

    intro: {
      title: "Reflection creates direction.",
      description:
        "Look at what you actually did, not only what you planned. Use your data to make your next decisions more intentional.",
    },

    score: {
      eyebrow: "OVERALL REVIEW",
      title: "Your Growth Score",
      description:
        "A simple snapshot based on your goals and planned activity.",
      progress: "Progress",
    },

    metrics: {
      goals: "GOALS",
      planner: "PLANNER",
      income: "INCOME",
      expenses: "EXPENSES",
      completed: "completed",
      active: "active",
      of: "of",
      plansCompleted: "plans completed",
      recordedIncome: "Recorded income",
      recordedSpending: "Recorded spending",
    },

    goals: {
      eyebrow: "GOALS",
      title: "Goal Review",
      description:
        "Check whether your actions are moving your important goals forward.",
      emptyTitle: "No goals yet",
      emptyDescription:
        "Create goals before reviewing your long-term progress.",
    },

    finance: {
      eyebrow: "FINANCE",
      title: "Financial Review",
      description:
        "Review your recorded money flow and current balance.",
      income: "INCOME",
      expenses: "EXPENSES",
      balance: "BALANCE",
    },

    planner: {
      eyebrow: "EXECUTION",
      title: "Planner Review",
      description:
        "Compare what you planned with what you completed.",
      completedPlans: "Completed Plans",
      totalPlans: "Total Plans",
      completionRate: "Completion Rate",
    },

    reflection: {
      eyebrow: "REFLECTION",
      title: "Personal Reflection",
      description:
        "Write down what you learned from this period.",
      placeholder:
        "What went well? What did not go well? What should you change next?",
      save: "Save Reflection",
    },

    nextAction: {
      eyebrow: "NEXT STEP",
      title: "Turn the review into action.",
      description:
        "Choose one important improvement and add it to your goals or planner.",
      button: "Improve Something",
    },

    actions: {
      openGoals: "Open Goals",
      createGoal: "Create Goal",
      openFinance: "Open Finance",
      openPlanner: "Open Planner",
    },

    goalStatus: {
      active: "Active",
      untitled: "Untitled Goal",
    },
  },

    /* =====================================================
       DASHBOARD
       ===================================================== */

    dashboard: {
      eyebrow: "OVERVIEW",
      title: "Dashboard",
      subtitle: "Your life growth at a glance.",

      lifeGrowth: "Life Growth",
      goals: "Goals",
      tasks: "Tasks",
      habits: "Habits",

      excellent: "Excellent work. Keep building.",
      good: "Good progress. Stay consistent.",
      smallSteps: "Keep going. Small steps matter.",
      start: "Start building.",

      averageProgress:
        "Your average progress across goals, tasks and habits.",

      completedOf: "completed",

      goalTracking:
        "Track your long-term goal completion.",

      todayWork:
        "Stay on top of today's work.",

      consistency:
        "Build consistency every day.",

      goalStatistics: "Goal Statistics",
      totalGoals: "Total Goals",

      averageProgressLabel:
        "Average Progress",

      overallGoalProgress:
        "Overall Goal Progress",

      progressCalculated:
        "Your progress is calculated from all your goals.",

      yourGoals: "YOUR GOALS",
      goalProgress: "Goal Progress",
    },
    relationships: {
  kicker: "CONNECTION & GROWTH",
  title: "Relationships",
  subtitle:
    "Build meaningful relationships and stay connected with the people who matter.",

  editRelationship: "EDIT RELATIONSHIP",
  newRelationship: "NEW RELATIONSHIP",

  editTitle: "Edit relationship",
  addTitle: "Add someone important",

  editDescription:
    "Update this person's information and save your changes.",

  addDescription:
    "Keep track of the people who support, inspire, and matter to you.",

  types: {
    family: "Family",
    friend: "Friend",
    partner: "Partner",
    mentor: "Mentor",
    colleague: "Colleague",
    other: "Other",
  },

  stats: {
    ariaLabel: "Relationship statistics",

    total: "Total People",
    totalDescription:
      "People in your network",

    family: "Family",
    familyDescription:
      "Family relationships",

    friends: "Friends",
    friendsDescription:
      "Friends in your life",

    mentors: "Mentors",
    mentorsDescription:
      "Mentors and guides",
  },

  form: {
    name: "Name",
    namePlaceholder: "Example: John",

    type: "Relationship",

    notes: "Notes",
    notesPlaceholder:
      "Important things to remember about this person...",
  },

  actions: {
    add: "Add Relationship",
    update: "Update Relationship",
  },

  yourPeople: "YOUR PEOPLE",

  peopleTitle: "People who matter",

  peopleDescription:
    "Your personal network in one place.",

  searchPlaceholder:
    "Search relationships...",

  clearSearch: "Clear search",

  deleteConfirm:
    "Are you sure you want to delete this relationship?",

  empty: {
    title: "No relationships yet",

    noResults:
      "No relationships found",

    start:
      "Add someone important to your life above.",

    searchAgain:
      "Try a different search term.",
  },

  summary: {
    kicker: "RELATIONSHIP SUMMARY",

    emptyTitle:
      "Start investing in the people who matter.",

    oneTitle:
      "One meaningful connection is a good beginning.",

    manyTitle:
      "Strong relationships are built through consistent care.",

    onePerson: "person",

    manyPeople: "people",

    savedLocally:
      "saved locally on this device.",
  },
},

    /* =====================================================
       VISION
       IMPORTANT:
       This structure matches:
       vision.hero.kicker
       vision.hero.title
       vision.hero.description
       vision.progress.title
       vision.sections.lifeVision.title
       vision.coreValues.title
       vision.summary.title
       vision.reset.button
       ===================================================== */

    vision: {
      /* ---------------------------------------------------
         HERO
         --------------------------------------------------- */

      hero: {
        kicker: "PLAN YOUR LIFE",

        title: "Design the life you want to live.",

        description:
          "Your vision is the foundation of your Life Growth system. Define where you want to go, who you want to become, and what principles will guide you.",

        autoSave: "Auto-save enabled",

        saved: "Vision saved",

        complete: "complete",

        vision: "VISION",
      },

      /* ---------------------------------------------------
         PROGRESS
         --------------------------------------------------- */

      progress: {
        eyebrow: "YOUR DIRECTION",

        title: "Vision Progress",

        description:
          "A clear direction turns random effort into intentional progress.",

        areasDefined: "areas defined",

        continue: "Continue →",

        complete: "✓ Vision complete",
      },

      /* ---------------------------------------------------
         GENERAL
         --------------------------------------------------- */

      thinkDeeply: "THINK DEEPLY",

      writeHonestly:
        "Write honestly. This is for you.",

      fieldFooter: "characters",

      /* ---------------------------------------------------
         SECTIONS
         --------------------------------------------------- */

      sections: {
        lifeVision: {
          number: "01",

          subtitle:
            "Begin with the destination.",

          title: "Life Vision",

          question:
            "If your life develops exceptionally well, what does it look like?",

          placeholder:
            "Describe the life you genuinely want to create. Think about your character, career, relationships, health, finances, faith, contribution, and daily lifestyle.",

          maxLength: 1000,
        },

        mission: {
          number: "02",

          subtitle:
            "Define your reason.",

          title: "Personal Mission",

          question:
            "What kind of person do you want to be, and what do you want your life to contribute?",

          placeholder:
            "My mission is to become..., to serve..., to build..., and to use my abilities to...",

          maxLength: 700,
        },

        oneYear: {
          number: "03A",

          subtitle:
            "Make the vision actionable.",

          title: "One-Year Direction",

          question:
            "What meaningful results would you like to achieve within the next year?",

          placeholder:
            "By this time next year, I want to have...",

          maxLength: 700,
        },

        threeYear: {
          number: "03B",

          subtitle:
            "Think beyond today.",

          title: "Three-Year Direction",

          question:
            "What should your life, character, skills, relationships, and career look like in three years?",

          placeholder:
            "Three years from now, I want my life to look like...",

          maxLength: 700,
        },

        fiveYear: {
          number: "03C",

          subtitle:
            "Design the larger picture.",

          title: "Five-Year Direction",

          question:
            "What future are you intentionally building?",

          placeholder:
            "Five years from now, I want to have become...",

          maxLength: 700,
        },

        futureSelf: {
          number: "04",

          subtitle:
            "Identity before achievement.",

          title: "Future Self",

          question:
            "Who are you becoming?",

          placeholder:
            "Describe your future self. How does this person think, work, communicate, handle difficulty, manage time, treat people, and make decisions?",

          maxLength: 900,
        },
      },

      /* ---------------------------------------------------
         CORE VALUES
         --------------------------------------------------- */

      coreValues: {
        number: "05",

        eyebrow: "PRINCIPLES",

        title: "Core Values",

        compass: "YOUR INNER COMPASS",

        question:
          "What principles should guide your decisions?",

        description:
          "Your values help you decide what deserves your time, attention, energy, and commitment.",

        selected: "SELECTED",

        yourValues: "Your Values",

        customPlaceholder:
          "Add your own value...",

        addValue:
          "+ Add Value",

        values: {
          faith: "Faith",
          family: "Family",
          health: "Health",
          learning: "Learning",
          discipline: "Discipline",
          integrity: "Integrity",
          growth: "Growth",
          freedom: "Freedom",
          courage: "Courage",
          service: "Service",
        },
      },

      /* ---------------------------------------------------
         SUMMARY
         --------------------------------------------------- */

      summary: {
        eyebrow: "VISION SUMMARY",

        title: "Vision Summary",

        defined: "defined",

        complete: "✓ Complete",

        lifeVision: "Life Vision",

        mission: "Mission",

        futureSelf: "Future Self",

        coreValues: "Core Values",

        notDefined:
          "Not defined yet.",
      },

      /* ---------------------------------------------------
         RESET
         --------------------------------------------------- */

      reset: {
        eyebrow: "RESET",

        description:
          "Start over only if your direction has genuinely changed.",

        button: "Clear Vision",

        confirmation:
          "Are you sure you want to clear your entire vision?",
      },
    },
  },
  

  /* =======================================================
     AFAAN OROMOO
     ======================================================= */

  om: {
    /* =====================================================
       COMMON
       ===================================================== */

    common: {
      language: "Afaan",
      home: "Mana",
      openLifeOS: "Life OS Bani",
      startBuilding: "Ijaaruu Jalqabi",
      exploreLifeOS: "Life OS Ilaali",
      enterLifeGrowth: "Life Growth Seeni",

      save: "Olkaa'i",
      cancel: "Haqi",
      delete: "Haqi",
      edit: "Gulaali",
      add: "Dabali",
      close: "Cufi",

      back: "Duubatti",
      next: "Itti Aanu",
      previous: "Kan Duraa",

      search: "Barbaadi",
      loading: "Fe'amaa jira...",

      yes: "Eeyyee",
      no: "Lakki",
      all: "Hunda",
      none: "Homaa",

      today: "Har'a",
      completed: "Xumurame",
      active: "Hojii irra",

      progress: "Adeemsa",

      name: "Maqaa",
      title: "Mata-duree",
      description: "Ibsa",

      date: "Guyyaa",
      time: "Yeroo",

      status: "Haala",
      category: "Ramaddii",
      priority: "Dursa",
      notes: "Yaadannoo",
    },

    /* =====================================================
       SIDEBAR
       ===================================================== */

    sidebar: {
      brand: "LIFE GROWTH",
      subtitle: "Life OS Dhuunfaa",

      openMenu: "Qajeelcha bani",
      closeMenu: "Qajeelcha cufi",

      sections: {
        plan: "KAROORA",
        do: "HOJII",
        grow: "GUDDINA",
        review: "QORANSA",
        system: "SIRNA",
      },

      vision: "Mul'ata",
      goals: "Kaayyoo",

      dashboard: "Daashboordii",
      dailyPlanner: "Karoora Guyyaa",
      projects: "Pirojektoota",

      learning: "Barnoota",
      journal: "Barruu Guyyaa",
      relationships: "Hariiroowwan",
      finance: "Maallaqa",

      progress: "Adeemsa",
      reviews: "Qorannoo",
      achievements: "Milkaa'inoota",

      settings: "Qindaa'ina",
    },
    journal: {
  kicker: "YAADA OFII KEESSAA",
  title: "Kitaaba Yaadaa",
  subtitle:
    "Iddoo tasgabbaa’aa itti yaada kee xiinxaltu, barattu fi guddattu.",

  editEntry: "GALMEE SIRREESSI",
  newEntry: "GALMEE HAARAA",
  editTitle: "Yaada kee sirreessi",
  writeToday: "Yaada har'aa kee barreessi",

  editDescription:
    "Yaada kee fooyyeessii jijjiirama kee olkaa'i.",

  writeDescription:
    "Waan ta'e, waan baratte fi waan siif barbaachisaa ta'e barreessi.",

  moods: {
    great: "Baay'ee Gaarii",
    good: "Gaarii",
    okay: "Giddu Galeessa",
    sad: "Gaddaa",
    bad: "Hamaa",
  },

  stats: {
    ariaLabel: "Odeeffannoo gabaabaa Journal",
    totalEntries: "Galmeewwan Waliigalaa",
    entriesCreated: "Galmeewwan uumaman",
    latestMood: "Miira Dhumaa",
    latestMoodDescription:
      "Galmee kee isa dhumaa irraa",
    reflection: "Xiinxala",
    active: "Hojii Irra Jira",
    start: "Jalqabi",
    reflectionDescription:
      "Iddoo yaada dhuunfaa keetii",
    entriesFound: "Galmeewwan Argaman",
    searchResults:
      "Bu'aa barbaacha keetii",
  },

  form: {
    title: "Mata-duree",
    titlePlaceholder:
      "Yaada kanaaf mata-duree hiika qabu kenni...",
    moodQuestion: "Akkamitti of dhagahaa jirta?",
    reflection: "Xiinxala",
    reflectionPlaceholder:
      "Waa'ee guyyaa kee, yaada kee, waan baratte, galata, rakkoo ykn waan yaadachuu barbaaddu barreessi...",
    characters: "qubee",
  },

  actions: {
    save: "Galmee Olkaa'i",
    update: "Galmee Haaromsi",
  },

  yourJournal: "JOURNAL KEE",
  pastReflections: "Yaadota Darban",

  searchPlaceholder:
    "Journal kee keessaa barbaadi...",
  clearSearch: "Barbaacha haqii",

  updated: "Haaromfame",

  deleteConfirm:
    "Galmee journal kana haquu akka barbaaddu mirkaneeffatteettaa?",

  empty: {
    title: "Journal kee duwwaa dha",
    noResults: "Galmeen hin argamne",
    start:
      "Yaada kee isa jalqabaa armaan olitti barreessuun imala kee galmeessuu jalqabi.",
    searchAgain:
      "Jecha barbaacha gara biraa yaali.",
  },

  summary: {
    kicker: "CUUNFAA JOURNAL",
    emptyTitle:
      "Imala kee galmeessuu jalqabi.",
    oneTitle:
      "Imala yaada ofii kee xiinxaluu jalqabdeetta. Itti fufi.",
    manyTitle:
      "Itti fufiitii of xiinxali. Wanti darbe gara fuulduraatti si barsiisuu danda'a.",
    oneEntry: "galmee journal",
    manyEntries: "galmeewwan journal",
    savedLocally:
      "meeshaa kana irratti qofa olkaa'amaniiru.",
  },
},

    /* =====================================================
       PAGES
       ===================================================== */

    pages: {
      dashboard: "Daashboordii",
      vision: "Mul'ata",
      goals: "Kaayyoo",
      dailyPlanner: "Karoora Guyyaa",
      projects: "Pirojektoota",
      learning: "Barnoota",
      journal: "Barruu Guyyaa",
      relationships: "Hariiroowwan",
      finance: "Maallaqa",
      progress: "Adeemsa",
      reviews: "Qorannoo",
      achievements: "Milkaa'inoota",
      settings: "Qindaa'ina",
    },
     reviews: {
    header: {
      eyebrow: "XIINXALA",
      title: "Gamaaggama",
      subtitle:
        "Guddina kee gamaaggami, amala kee hubadhu, wanta itti aansee fooyyessuu qabdus murteessi.",
    },

    period: {
      week: "Torban Kana",
      month: "Ji'a Kana",
      year: "Waggaa Kana",
      weekShort: "Torban",
      monthShort: "Ji'a",
      yearShort: "Waggaa",
    },

    intro: {
      title: "Of-xiinxaluun kallattii uuma.",
      description:
        "Wanta karoorfatte qofa osoo hin taane, dhugumaan wanta hojjette ilaali. Daataa kee fayyadamuun murtoo itti aanu caalaatti kaayyeffatamee godhi.",
    },

    score: {
      eyebrow: "GAMAAGGAMA WALIIGALAA",
      title: "Qabxii Guddina Kee",
      description:
        "Agarsiisa salphaa kan kaayyoo kee fi hojii ati karoorfatte irratti hundaa'e.",
      progress: "Guddina",
    },

    metrics: {
      goals: "KAAYYOOLEE",
      planner: "KAROORSA",
      income: "GALI",
      expenses: "BAASII",
      completed: "xumurame",
      active: "hojii irra jira",
      of: "keessaa",
      plansCompleted: "karoora xumurame",
      recordedIncome: "Galii galmaa'e",
      recordedSpending: "Baasii galmaa'e",
    },

    goals: {
      eyebrow: "KAAYYOOLEE",
      title: "Gamaaggama Kaayyoo",
      description:
        "Tarkaanfiiwwan kee kaayyoowwan barbaachisoo gara fuulduraatti siqsiisaa akka jiran mirkaneeffadhu.",
      emptyTitle: "Ammaaf kaayyoon hin jiru",
      emptyDescription:
        "Guddina kee yeroo dheeraa gamaaggamuuf dura kaayyoo uumi.",
    },

    finance: {
      eyebrow: "MAALLIYAA",
      title: "Gamaaggama Maallaqaa",
      description:
        "Sochii maallaqaa galmaa'e fi baaqii amma jiru gamaaggami.",
      income: "GALII",
      expenses: "BAASII",
      balance: "BAAQII",
    },

    planner: {
      eyebrow: "RAWWII",
      title: "Gamaaggama Karooraa",
      description:
        "Wanta karoorfatte fi wanta xumurte wal bira qabi.",
      completedPlans: "Karoora Xumurame",
      totalPlans: "Karoora Waliigalaa",
      completionRate: "Sadarkaa Xumuraa",
    },

    reflection: {
      eyebrow: "OF-XIINXALA",
      title: "Of-Xiinxala Dhuunfaa",
      description:
        "Wanta yeroo kana keessatti baratte barreessi.",
      placeholder:
        "Maal sirriitti deeme? Maal sirriitti hin deemne? Itti aansee maal jijjiiruu qabda?",
      save: "Of-Xiinxala Olkaa'i",
    },

    nextAction: {
      eyebrow: "TARKAANFII ITTI AANU",
      title: "Gamaaggama kee gara tarkaanfiitti jijjiiri.",
      description:
        "Fooyya'iinsa tokko barbaachisaa ta'e filadhuutii kaayyoo ykn karoora kee keessatti dabali.",
      button: "Wanta Tokko Fooyyessi",
    },

    actions: {
      openGoals: "Kaayyoo Bani",
      createGoal: "Kaayyoo Uumi",
      openFinance: "Maallaqa Bani",
      openPlanner: "Karoora Bani",
    },

    goalStatus: {
      active: "Hojii Irra Jira",
      untitled: "Kaayyoo Maqaa Hin Qabne",
    },
  },
  achievements: {
  header: {
    eyebrow: "REVIEW · MILESTONES",
    title: "Achievements",
    description:
      "Track your progress, unlock milestones, and see how far you've come.",
    unlocked: "unlocked",
  },

  hero: {
    level: "LEVEL",
    journey: "YOUR JOURNEY",
    title: "You're building momentum.",
    description:
      "Every goal completed is another step toward becoming the person you want to be.",
    levelProgress: "Level {level} Progress",
    unlockedAchievements: "achievements unlocked",
  },

  stats: {
    unlocked: "Unlocked",
    earned: "Achievements earned",
    totalGoals: "Total Goals",
    goalsCreated: "Goals created",
    completed: "Completed",
    goalsFinished: "Goals finished",
    progress: "Progress",
    overallProgress: "Overall goal progress",
  },

  nextMilestone: {
    label: "NEXT MILESTONE",
  },

  collection: {
    label: "COLLECTION",
    title: "Your Achievements",
    description:
      "Milestones you've earned and challenges waiting for you.",
    completion: "Completion",
  },

  card: {
    unlocked: "Achievement unlocked",
  },

  categories: {
    goals: "Goals",
    completion: "Completion",
    progress: "Progress",
  },

  rarity: {
    common: "Common",
    rare: "Rare",
    epic: "Epic",
    legendary: "Legendary",
  },

  firstGoal: {
    title: "First Step",
    description: "Create your first meaningful goal.",
    requirement: "Create 1 goal",
  },

  goalBuilder: {
    title: "Goal Builder",
    description:
      "Build a foundation of five meaningful goals.",
    requirement: "Create 5 goals",
  },

  visionary: {
    title: "Visionary",
    description:
      "Create ten goals and define a bigger vision.",
    requirement: "Create 10 goals",
  },

  finisher: {
    title: "Finisher",
    description: "Complete your first goal.",
    requirement: "Complete 1 goal",
  },

  goalMaster: {
    title: "Goal Master",
    description:
      "Complete five goals and prove your consistency.",
    requirement: "Complete 5 goals",
  },

  eliteFinisher: {
    title: "Elite Finisher",
    description:
      "Complete ten goals through consistent execution.",
    requirement: "Complete 10 goals",
  },

  momentum: {
    title: "Momentum",
    description:
      "Reach 25% overall progress across your goals.",
    requirement: "Reach 25% progress",
  },

  momentumBuilder: {
    title: "Momentum Builder",
    description:
      "Push your overall progress beyond the halfway point.",
    requirement: "Reach 50% progress",
  },

  highPerformer: {
    title: "High Performer",
    description:
      "Reach 75% overall progress.",
    requirement: "Reach 75% progress",
  },

  perfectProgress: {
    title: "Perfect Progress",
    description:
      "Reach 100% overall goal progress.",
    requirement: "Reach 100% progress",
  },

  goalMilestones: {
    label: "GOAL PROGRESS",
    title: "Goal Milestones",
    description:
      "Your individual goals and how close they are to completion.",
    completed: "Completed",
    inProgress: "In progress",
    notStarted: "Not started",
    untitled: "Untitled Goal",
  },

  empty: {
    label: "YOUR JOURNEY STARTS HERE",
    title: "Your first achievement is waiting.",
    description:
      "Create your first goal and begin building your achievement collection.",
  },
},

    /* =====================================================
       DAILY PLANNER — AFAAN OROMOO
       ===================================================== */

    dailyPlanner: {
      title: "Karoora Guyyaa",
      subtitle: "Guyyaa kee kaayyoodhaan karoorsi.",
      yearPlanner: "Karoora Waggaa",
      yearTracker: "Hordoffii Waggaa",
      today: "Har'a",
      tomorrow: "Boru",
      previous: "Kan Duraa",
      next: "Itti Aanu",
      jumpToToday: "Gara Har'aatti Deebi'i",
      day: "Guyyaa",
      days: "Guyyoota",
      month: "Ji'a",
      months: "Ji'oota",
      plans: "Karoora",
      plan: "Karoora",
      addPlan: "Karoora Dabali",
      newPlan: "Karoora Haaraa",
      planDetails: "Bal'ina Karooraa",
      planOverview: "Cuunfaa Karooraa",
      titleLabel: "Mata-duree",
      time: "Yeroo",
      location: "Bakka",
      priority: "Dursa",
      notes: "Yaadannoo",
      tasks: "Hojiiwwan",
      task: "Hojii",
      addTask: "Hojii Dabali",
      newTask: "Hojii Haaraa",
      habits: "Amaloota",
      habit: "Amala",
      addHabit: "Amala Dabali",
      newHabit: "Amala Haaraa",
      progress: "Adeemsa",
      completed: "Xumurame",
      incomplete: "Hin xumuramne",
      complete: "Xumuri",
      savePlan: "Karoora Olkaa'i",
      deletePlan: "Karoora Haqi",
      cancel: "Haqi",
      close: "Cufi",
      edit: "Gulaali",
      noPlans: "Hanga ammaatti karoora hin jiru.",
      noTasks: "Hanga ammaatti hojii hin jiru.",
      noHabits: "Hanga ammaatti amala hin jiru.",
      addFirstPlan: "Guyyaa kanaaf karoora kee isa jalqabaa dabali.",
      addTaskPlaceholder: "Hojii galchi...",
      addHabitPlaceholder: "Amala galchi...",
      low: "Xiqqaa",
      medium: "Giddugaleessa",
      high: "Olaanaa",
      morning: "Ganama",
      afternoon: "Waaree booda",
      evening: "Galgala",
      planCompleted: "Karoora xumurameera",
      markComplete: "Akka xumurameetti mallatteessi",
      markIncomplete: "Akka hin xumuramneetti mallatteessi",
      deleteConfirmation: "Dhugumaan karoora kana haquu barbaaddaa?",
      taskCompleted: "Hojiin xumurameera",
      habitCompleted: "Amalli xumurameera",
      progressOf: "adeemsa",
      monthsNames: {
        meskerem: "Maskaram",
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
        pagumen: "Pagume",
      },
    },

    /* =====================================================
       HEADER
       ===================================================== */

    header: {
      systemLabel: "LIFE OS DHUUNFAA",
      buildYourLife: "JIREENYA KEE IJAARI",
      dailyDirection: "QAJEE LCHA GUYYAA",
      newMotivation: "Jajjabina haaraa",
      profile: "Profaayilii",

      quotes: [
        {
          quote:
            "Fuuldurri kee waan har'a hojjettu irraa uumama.",
          author: "Robert Kiyosaki",
        },
        {
          quote:
            "Tarkaanfiiwwan xixiqqoo guyyaa guyyaan bu'aa guddaa uumu.",
          author: "Life Growth",
        },
        {
          quote:
            "Waan amma barbaaddu fi waan caalaa barbaaddu gidduu filachuun naamusa.",
          author: "Abraham Lincoln",
        },
        {
          quote:
            "Kallattiin jireenya kee saffisa kee caalaa barbaachisaa dha.",
          author: "Life Growth",
        },
        {
          quote:
            "Karaa guutuu arguu hin qabdu. Tarkaanfii itti aanu qofa fudhadhu.",
          author: "Life Growth",
        },
      ],
    },

    /* =====================================================
       LANDING
       ===================================================== */

    landing: {
      personalLifeOS: "Life OS Dhuunfaa",
      oneSystem: "SIRNA TOKKO",
      system: "SIRNICHAA",
      philosophyLabel: "YAADA BU'UURAA",

      badge:
        "JIREENYA KEE KAAYYOO FI QORANNOON DIZAAYIN GODHI",

      heroTitle1: "Jireenya",
      heroTitle2: "jiraachuu barbaaddu ijaari.",

      heroDescription:
        "Life Growth mul'ata, kaayyoo, amala, karoora, barnoota fi adeemsa kee sirna dhuunfaa tokko keessatti walitti qaba.",

      plan: "KAROORA",
      execute: "HOJII",
      grow: "GUDDADHU",

      everythingTitle1: "Waan barbaaddu hunda",
      everythingTitle2: "jireenya kee ijaaruuf.",

      everythingDescription:
        "Sirna dhuunfaa guutuu kan yaada kee qulqulleessu, hojii itti fufiinsa qabu siif ijaaru fi guddina kee qajeelchu.",

      features: {
        vision: {
          title: "Mul'ata",
          description:
            "Fuuldura barbaaddu fi nama ta'uu barbaaddu ibsi.",
        },

        goals: {
          title: "Kaayyoo",
          description:
            "Mul'ata kee kaayyoo safaramuu danda'utti jijjiiri.",
        },

        planner: {
          title: "Karoora Guyyaa",
          description:
            "Dursa kee hojii guyyaa irratti jijjiiri.",
        },

        habits: {
          title: "Amala",
          description:
            "Sirna fi amala itti fufiinsa qabu ijaari.",
        },

        learning: {
          title: "Barnoota",
          description:
            "Beekumsa, dandeettii fi adeemsa barnoota kee qindeessi.",
        },

        progress: {
          title: "Adeemsa",
          description:
            "Akka carraan kee kutaa jireenyaa hunda keessatti dabalaa jiru ilaali.",
        },
      },

      systemTitle:
        "Sirna salphaa guddina hiika qabuuf.",

      steps: {
        plan: {
          title: "Karoora",
          text:
            "Waan barbaachisaa ta'e adda baasiitii gara fuulduraa kee murteessi.",
        },

        execute: {
          title: "Hojii",
          text:
            "Dursa kee hojii guyyaa irratti jijjiiri.",
        },

        review: {
          title: "Qoradhu",
          text:
            "Adeemsa kee ilaaliitii waan jijjiiramuu qabu adda baasi.",
        },

        grow: {
          title: "Guddadhu",
          text:
            "Yeroo hunda fooyya'iitii of kee isa fooyya'aa ijaari.",
        },
      },

      philosophyTitle1: "Jireenyi kee",
      philosophyTitle2: "tasuma hin uumamu",
      philosophyTitle3: "tasumaa.",

      philosophyDescription:
        "Life Growth yaada tokko irratti hundaa'a: jireenya kaayyoodhaan jiraachuu. Kallattii kee murteessi, sirna si deeggaru ijaari, tarkaanfii hiika qabu itti aanutti fufi.",

      nextChapter:
        "BOQONNAA KEESSAN ITTI AANU",

      finalTitle1: "Jireenya",
      finalTitle2: "itti boontu ijaari.",

      footer:
        "Guddina kaayyoodhaaf kan ijaarame.",
    },

    /* =====================================================
       3D
       ===================================================== */

    threeD: {
      lifeGrowth: "LIFE GROWTH",
      personalLifeOS: "LIFE OS DHUUNFAA",
      goals: "KAAYYOO",
      habits: "AMALA",
      today: "HAR'A",
      progress: "ADEEMSA",
      dailyProgress: "ADEEMSA GUYYAA",
      buildTrackGrow:
        "IJAARI • HORDOFI • GUDDADHU",
    },

    /* =====================================================
       DASHBOARD
       ===================================================== */

    dashboard: {
      eyebrow: "CUUNFAA",
      title: "Daashboordii",
      subtitle:
        "Guddina jireenya kee yeroo tokkoon ilaali.",

      lifeGrowth: "Guddina Jireenyaa",
      goals: "Kaayyoo",
      tasks: "Hojiiwwan",
      habits: "Amaloota",

      excellent:
        "Hojii gaarii. Itti fufi.",

      good:
        "Adeemsi gaarii dha. Itti fufiinsa qabaadhu.",

      smallSteps:
        "Itti fufi. Tarkaanfiin xiqqaan barbaachisaa dha.",

      start:
        "Ijaaruu jalqabi.",

      averageProgress:
        "Giddugaleessa adeemsa kaayyoo, hojii fi amala kee.",

      completedOf:
        "xumurame",

      goalTracking:
        "Xumura kaayyoo yeroo dheeraa kee hordofi.",

      todayWork:
        "Hojii har'aa kee sirriitti hordofi.",

      consistency:
        "Guyyaa guyyaan itti fufiinsa ijaari.",

      goalStatistics:
        "Lakkoofsa Kaayyoo",

      totalGoals:
        "Kaayyoo Hunda",

      averageProgressLabel:
        "Giddugaleessa Adeemsa",

      overallGoalProgress:
        "Adeemsa Waliigalaa Kaayyoo",

      progressCalculated:
        "Adeemsi kee kaayyoo kee hunda irraa shallagama.",

      yourGoals:
        "KAAYYOO KEE",

      goalProgress:
        "Adeemsa Kaayyoo",
    },
    relationships: {
  kicker: "WALITTI DHUFEENYAA FI GUDDINA",
  title: "Walitti Dhufeenya",
  subtitle:
    "Walitti dhufeenya hiika qabu ijaariitii namoota siif barbaachisan waliin walitti dhufeenya kee eegi.",

  editRelationship: "WALITTI DHUFEENYA SIRREESSI",
  newRelationship: "WALITTI DHUFEENYA HAARAA",

  editTitle: "Walitti dhufeenya sirreessi",
  addTitle: "Nama siif barbaachisaa ta'e dabali",

  editDescription:
    "Odeeffannoo nama kanaa haaromsiitii jijjiirama kee olkaa'i.",

  addDescription:
    "Namoota si deeggaran, si kakaasan fi siif barbaachisan galmeessi.",

  types: {
    family: "Maatii",
    friend: "Hiriyyaa",
    partner: "Michuu",
    mentor: "Gorsaa",
    colleague: "Hojjetaa Waliinii",
    other: "Kan Biraa",
  },

  stats: {
    ariaLabel:
      "Odeeffannoo gabaabaa walitti dhufeenyaa",

    total: "Namoota Waliigalaa",
    totalDescription:
      "Namoota network kee keessa jiran",

    family: "Maatii",
    familyDescription:
      "Walitti dhufeenya maatii",

    friends: "Hiriyoota",
    friendsDescription:
      "Hiriyoota jireenya kee keessa jiran",

    mentors: "Gorsitoota",
    mentorsDescription:
      "Gorsitootaa fi qajeelchitoota",
  },

  form: {
    name: "Maqaa",
    namePlaceholder: "Fakkeenya: John",

    type: "Walitti Dhufeenya",

    notes: "Yaadannoo",
    notesPlaceholder:
      "Waan barbaachisaa nama kana ilaalchisee yaadachuu qabdu barreessi...",
  },

  actions: {
    add: "Walitti Dhufeenya Dabali",
    update: "Walitti Dhufeenya Haaromsi",
  },

  yourPeople: "NAMOOTA KEE",

  peopleTitle: "Namoota siif barbaachisan",

  peopleDescription:
    "Network dhuunfaa kee bakka tokkotti.",

  searchPlaceholder:
    "Walitti dhufeenya barbaadi...",

  clearSearch:
    "Barbaacha haqii",

  deleteConfirm:
    "Walitti dhufeenya kana haquu akka barbaaddu mirkaneeffatteettaa?",

  empty: {
    title:
      "Hanga ammaatti walitti dhufeenyi hin jiru",

    noResults:
      "Walitti dhufeenyi hin argamne",

    start:
      "Nama jireenya kee keessatti barbaachisaa ta'e armaan olitti dabali.",

    searchAgain:
      "Jecha barbaacha gara biraa yaali.",
  },

  summary: {
    kicker:
      "CUUNFAA WALITTI DHUFEENYAA",

    emptyTitle:
      "Namoota siif barbaachisan irratti xiyyeeffachuu jalqabi.",

    oneTitle:
      "Walitti dhufeenyi hiika qabu tokko jalqaba gaarii dha.",

    manyTitle:
      "Walitti dhufeenyi cimaa kunuunsa yeroo yerootti taasifamuun ijaarama.",

    onePerson: "nama",

    manyPeople: "namoota",

    savedLocally:
      "meeshaa kana irratti qofa olkaa'amaniiru.",
  },
},
om: {
  finance: {
    hero: {
      kicker: "GUDDADHU · MAALLQA",
      title: "Fuuldura maallaqaa",
      titleHighlight: "fooyya’aa ijaari.",
      description:
        "Maallaqni kee eessa akka deemu hubadhu, baasii kee to’adhu, akkasumas amala maallaqaa jireenya barbaaddu deeggaru ijaari.",
    },

    tools: {
      kicker: "BULCHIINSA MAALLQAA",
      title: "Meeshaalee Maallaqaa",
      description:
        "Kutaalee jireenya maallaqaa kee adda addaa bulchi.",

      transactions: {
        title: "Daldala Maallaqaa",
        description:
          "Galii fi baasii kee galmeessi fi bulchi.",
      },

      budget: {
        title: "Baajata",
        description:
          "Baasii kee karoorsiitii daangaa kee to’adhu.",
      },

      savings: {
        title: "Kaayyoo Qusannaa",
        description:
          "Kaayyoo kaa’iitii adeemsa qusannaa kee hordofi.",
      },
    },

    snapshot: {
      income: {
        label: "MAALLQA ARGAME",
        description: "Galii waliigalaa galmaa’e",
      },

      expenses: {
        label: "MAALLQA BAHE",
        description: "Baasii waliigalaa galmaa’e",
      },

      balance: {
        label: "HAFTEE AMMAA",
        description:
          "Galii irraa baasii hir’ifame",
      },

      savings: {
        label: "KAA’UMSA QUSANNAA",
        saved: "qusamu",
      },
    },

    spending: {
      kicker: "BAASII",
      title: "Baasii Akaakuu Isaanii",
      description:
        "Baasiiwwan kee gara eessaatti akka deemaa jiran ilaali.",
      ofExpenses: "baasii waliigalaa keessaa",
    },

    savingsOverview: {
      kicker: "QUSANNAA",
      title: "Cuunfaa Qusannaa",
      description:
        "Adeemsa waliigalaa gara kaayyoo qusannaa keetti taasisaa jirtu.",
      totalSaved: "WALIIGALA QUSAME",
      totalTarget: "KAAYYOO WALIIGALAA",
      remaining: "KAN HAFEE",
      progress: "ADEEMSA WALIIGALAA",
    },

    actions: {
      manage: "Bulchi →",
      viewAll: "Hunda ilaali →",
    },

    activity: {
      kicker: "SOCHII",
      title: "Daldala Maallaqaa Dhiheenyaa",
      description:
        "Sochii maallaqaa dhiheenya kana galmeessite.",
    },

    transactions: {
      empty: {
        title:
          "Ammaaf daldalli maallaqaa hin jiru",
        description:
          "Seenaa maallaqaa kee ijaaruu jalqabuuf galii ykn baasii kee isa jalqabaa dabali.",
        button: "+ Daldala Maallaqaa Dabali",
      },
    },

    transaction: "Daldala Maallaqaa",

    categories: {
      other: "Kan Biraa",
      food: "Nyaata",
      transport: "Geejjiba",
      education: "Barnoota",
      health: "Fayyaa",
      shopping: "Bittaa",
      housing: "Mana Jireenyaa",
      entertainment: "Bashannana",
      bills: "Kaffaltiiwwan",
    },

    goals: {
      kicker: "FUULDURA",
      title: "Kaayyoo Qusannaa",
      description:
        "Kaayyoo maallaqaa kee gara adeemsa madaalamuu danda’utti jijjiiri.",
      goalLabel: "KAAYYOO QUSANNAA",
      goal: "Kaayyoo Qusannaa",
      target: "Kaayyoo",

      empty: {
        title:
          "Ammaaf kaayyoon qusannaa hin jiru",
        description:
          "Kaayyoo tokko uumiitii wanta hiika qabuuf hojjechuu jalqabi.",
        button: "+ Kaayyoo Uumi",
      },
    },

    summary: {
      kicker: "CUUNFAA MAALLQAA",

      empty: {
        title:
          "Haala maallaqaa kee ijaaruu jalqabi.",
        description:
          "Haala maallaqaa kee amma jiru hubachuuf galii fi baasii kee galmeessi.",
      },

      positive: {
        title:
          "Galiin kee baasii kee caalaa jira.",
        description:
          "Baasii kee hordofuu itti fufi; maallaqa hafe keessaa muraasa kaayyoo maallaqaa hiika qabuuf oolchi.",
      },

      negative: {
        title:
          "Baasiiwwan kee galii kee caalaa jiru.",
        description:
          "Baasii kee irra deebi’ii ilaali; baasiiwwan hin barbaachifne hir’isuu dandeessu adda baasi.",
      },

      balanced: {
        title:
          "Galii fi baasii kee galmaa’an wal-qixa jiru.",
        description:
          "Murtoo maallaqaa fooyya’aa gochuu akka dandeessuuf itti fufiinsaan hordofi.",
      },
    },
  },
},
achievements: {
  header: {
    eyebrow: "SAKKAA · MILLAHAA",
    title: "Milkaa'inoota",
    description:
      "Guddina kee hordofi, milestoowwan bani, akkasumas hammam akka deemte ilaali.",
    unlocked: "baname",
  },

  hero: {
    level: "SADARKAA",
    journey: "IMALA KEE",
    title: "Guddina cimaa ijaaramaa jirta.",
    description:
      "Galma tokko xumuruun hundi nama ati ta'uu barbaadduuf tarkaanfii tokko si dhiheessa.",
    levelProgress: "Guddina Sadarkaa {level}",
    unlockedAchievements: "milkaa'inoota banamanii jiru",
  },

  stats: {
    unlocked: "Kan Baname",
    earned: "Milkaa'inoota argatte",
    totalGoals: "Galma Waliigalaa",
    goalsCreated: "Galmoonni uumaman",
    completed: "Kan Xumurame",
    goalsFinished: "Galmoonni xumuraman",
    progress: "Guddina",
    overallProgress: "Guddina galmaa waliigalaa",
  },

  nextMilestone: {
    label: "MILESTOOWA ITTAANU",
  },

  collection: {
    label: "KUUSAA",
    title: "Milkaa'inoota Kee",
    description:
      "Milestoowwan ati argatte fi qormaata si eeggatan.",
    completion: "Xumura",
  },

  card: {
    unlocked: "Milkaa'inni banameera",
  },

  categories: {
    goals: "Galmoowwan",
    completion: "Xumura",
    progress: "Guddina",
  },

  rarity: {
    common: "Idilee",
    rare: "Addaa",
    epic: "Guddaa",
    legendary: "Seenaa-qabeessa",
  },

  firstGoal: {
    title: "Tarkaanfii Jalqabaa",
    description: "Galma kee isa jalqabaa uumii.",
    requirement: "Galma 1 uumi",
  },

  goalBuilder: {
    title: "Ijaaraa Galmaa",
    description:
      "Galmoowwan hiika qaban shan ijaari.",
    requirement: "Galma 5 uumi",
  },

  visionary: {
    title: "Mul'ata Qabu",
    description:
      "Galmoowwan kudhan uumuun mul'ata guddaa kaa'i.",
    requirement: "Galma 10 uumi",
  },

  finisher: {
    title: "Xumuraa",
    description: "Galma kee isa jalqabaa xumuri.",
    requirement: "Galma 1 xumuri",
  },

  goalMaster: {
    title: "Abbaa Galmaa",
    description:
      "Galmoowwan shan xumuruun itti fufiinsa kee mirkaneessi.",
    requirement: "Galma 5 xumuri",
  },

  eliteFinisher: {
    title: "Xumuraa Olaanaa",
    description:
      "Galmoowwan kudhan itti fufiinsaan xumuri.",
    requirement: "Galma 10 xumuri",
  },

  momentum: {
    title: "Humna Guddinaa",
    description:
      "Guddina galma waliigalaa 25% ga'i.",
    requirement: "Guddina 25% ga'i",
  },

  momentumBuilder: {
    title: "Ijaaraa Guddinaa",
    description:
      "Guddina kee gara walakkaa olitti geessi.",
    requirement: "Guddina 50% ga'i",
  },

  highPerformer: {
    title: "Raawwataa Olaanaa",
    description:
      "Guddina waliigalaa 75% ga'i.",
    requirement: "Guddina 75% ga'i",
  },

  perfectProgress: {
    title: "Guddina Guutuu",
    description:
      "Guddina galmaa waliigalaa 100% ga'i.",
    requirement: "Guddina 100% ga'i",
  },

  goalMilestones: {
    label: "GUDDINA GALMAA",
    title: "Milestoowwan Galmaa",
    description:
      "Galmoowwan dhuunfaa kee fi hammam akka xumuramuuf dhiyaatan ilaali.",
    completed: "Xumurame",
    inProgress: "Hojii irra jira",
    notStarted: "Hin jalqabamne",
    untitled: "Galma Maqaa Hin Qabne",
  },

  empty: {
    label: "IMALLI KEE ASITTI JALQABA",
    title: "Milkaa'inni kee isa jalqabaa si eeggata.",
    description:
      "Galma kee isa jalqabaa uumii kuusaa milkaa'inootaa kee ijaaruu jalqabi.",
  },
},

    /* =====================================================
       VISION — AFAAN OROMOO
       ===================================================== */

    vision: {
      /* HERO */

      hero: {
        kicker: "JIREENYA KEE KAROORSI",

        title:
          "Jireenya jiraachuu barbaaddu ijaari.",

        description:
          "Mul'anni kee bu'uura sirna Life Growth keeti. Gara eessa deemuu akka barbaaddu, nama akkamii ta'uu akka barbaaddu fi qajeelfamoota si geggeessan ibsi.",

        autoSave:
          "Ofumaan olkaa'amaa jira",

        saved:
          "Mul'anni olkaa'ameera",

        complete:
          "xumurame",

        vision:
          "MUL'ATA",
      },

      /* PROGRESS */

      progress: {
        eyebrow:
          "QAJEE LCHA KEE",

        title:
          "Adeemsa Mul'ataa",

        description:
          "Qajeelfamni ifaan carraaqqii tasaa gara adeemsa kaayyoodhaatti jijjiira.",

        areasDefined:
          "kutaa ibsame",

        continue:
          "Itti fufi →",

        complete:
          "✓ Mul'anni guutameera",
      },

      thinkDeeply:
        "SIRRIITTI YAADI",

      writeHonestly:
        "Dhugumaan barreessi. Kun siif qofa.",

      fieldFooter:
        "mallattoo",

      /* SECTIONS */

      sections: {
        lifeVision: {
          number: "01",

          subtitle:
            "Bakka ga'uu barbaaddu irraa jalqabi.",

          title:
            "Mul'ata Jireenyaa",

          question:
            "Jireenyi kee haala gaarii olaanaadhaan yoo guddachuu danda'e, maal fakkaata?",

          placeholder:
            "Jireenya dhugumaan uumuu barbaaddu ibsi. Amala kee, hojii, hariiroo, fayyaa, maallaqa, amantii, gumaacha fi akkaataa jireenyaa guyyaa guyyaa yaadi.",

          maxLength: 1000,
        },

        mission: {
          number: "02",

          subtitle:
            "Sababa kee ibsi.",

          title:
            "Ergama Dhuunfaa",

          question:
            "Nama akkamii ta'uu barbaadda, jireenyi kee maal akka gumaachu barbaadda?",

          placeholder:
            "Ergamni koo ... ta'uudha, ... tajaajiluudha, ... ijaaruudha, dandeettii koo immoo ... fayyadamuudha.",

          maxLength: 700,
        },

        oneYear: {
          number: "03A",

          subtitle:
            "Mul'ata gara hojii danda'amuutti jijjiiri.",

          title:
            "Kallattii Waggaa Tokkoo",

          question:
            "Waggaa dhufu keessatti bu'aa hiika qabu maal argachuu barbaadda?",

          placeholder:
            "Yeroo waggaa dhufu kana, ani ... qabaachuu barbaada.",

          maxLength: 700,
        },

        threeYear: {
          number: "03B",

          subtitle:
            "Har'a qofa caalaa yaadi.",

          title:
            "Kallattii Waggaa Sadii",

          question:
            "Waggaa sadii keessatti jireenyi, amala, dandeettiin, hariiroon fi hojii kee maal fakkaachuu qabu?",

          placeholder:
            "Waggaa sadii booda jireenyi koo akkana fakkaachuu qaba...",

          maxLength: 700,
        },

        fiveYear: {
          number: "03C",

          subtitle:
            "Suuraa guddaa ijaari.",

          title:
            "Kallattii Waggaa Shan",

          question:
            "Fuuldura akkamii ati itti yaaddee ijaaraa jirta?",

          placeholder:
            "Waggaa shan booda ani nama akkasii ta'uu barbaada...",

          maxLength: 700,
        },

        futureSelf: {
          number: "04",

          subtitle:
            "Eenyyummaa bu'aa dura.",

          title:
            "Ofii Kee Isa Fuulduraa",

          question:
            "Ati eenyu ta'aa jirta?",

          placeholder:
            "Ofii kee isa fuulduraa ibsi. Namni kun akkamitti yaada, hojjeta, dubbata, rakkoo fura, yeroo bulcha, namoota ilaala fi murtee kenna?",

          maxLength: 900,
        },
      },

      /* CORE VALUES */

      coreValues: {
        number: "05",

        eyebrow:
          "QAJEE LFAMOOTA",

        title:
          "Duudhaalee Bu'uuraa",

        compass:
          "QAJEE LCHA KEE KEESSAA",

        question:
          "Duudhaaleen kami murtee kee geggeessuu qabu?",

        description:
          "Duudhaaleen kee yeroo, xiyyeeffannoo, humna fi kutannoo kee maalif kennuu akka qabdu murteessuuf si gargaara.",

        selected:
          "FILATAMAN",

        yourValues:
          "Duudhaalee Kee",

        customPlaceholder:
          "Duudhaa mataa kee dabali...",

        addValue:
          "+ Duudhaa Dabali",

        values: {
          faith: "Amantii",
          family: "Maatii",
          health: "Fayyaa",
          learning: "Barnoota",
          discipline: "Naamusa",
          integrity: "Qajeelummaa",
          growth: "Guddina",
          freedom: "Bilisummaa",
          courage: "Jabina",
          service: "Tajaajila",
        },
      },

      /* SUMMARY */

      summary: {
        eyebrow:
          "CUUNFAA MUL'ATAA",

        title:
          "Cuunfaa Mul'ataa",

        defined:
          "ibsame",

        complete:
          "✓ Guutameera",

        lifeVision:
          "Mul'ata Jireenyaa",

        mission:
          "Ergama Dhuunfaa",

        futureSelf:
          "Ofii Kee Isa Fuulduraa",

        coreValues:
          "Duudhaalee Bu'uuraa",

        notDefined:
          "Hanga ammaatti hin ibsamne.",
      },

      /* RESET */

      reset: {
        eyebrow:
          "HAQI",

        description:
          "Kallattiin jireenya kee dhugumaan yoo jijjiirame qofa jalqaba irraa eegali.",

        button:
          "Mul'ata Hunda Haqi",

        confirmation:
          "Dhugumaan mul'ata kee guutuu haquu barbaaddaa?",
      },
    },
  },

  /* =======================================================
     AMHARIC
     ======================================================= */

  am: {
    /* =====================================================
       COMMON
       ===================================================== */

    common: {
      language: "ቋንቋ",
      home: "መነሻ",
      openLifeOS: "Life OS ክፈት",
      startBuilding: "መገንባት ጀምር",
      exploreLifeOS: "Life OS ይመልከቱ",
      enterLifeGrowth: "Life Growth ግባ",

      save: "አስቀምጥ",
      cancel: "ሰርዝ",
      delete: "ሰርዝ",
      edit: "አርትዕ",
      add: "ጨምር",
      close: "ዝጋ",

      back: "ተመለስ",
      next: "ቀጣይ",
      previous: "ቀዳሚ",

      search: "ፈልግ",
      loading: "በመጫን ላይ...",

      yes: "አዎ",
      no: "አይ",
      all: "ሁሉም",
      none: "ምንም",

      today: "ዛሬ",
      completed: "ተጠናቋል",
      active: "ንቁ",

      progress: "እድገት",

      name: "ስም",
      title: "ርዕስ",
      description: "መግለጫ",

      date: "ቀን",
      time: "ሰዓት",

      status: "ሁኔታ",
      category: "ምድብ",
      priority: "ቅድሚያ",
      notes: "ማስታወሻ",
    },

    /* =====================================================
       SIDEBAR
       ===================================================== */

    sidebar: {
      brand: "LIFE GROWTH",
      subtitle: "የግል Life OS",

      openMenu: "ማውጫ ክፈት",
      closeMenu: "ማውጫ ዝጋ",

      sections: {
        plan: "እቅድ",
        do: "ስራ",
        grow: "እድገት",
        review: "ግምገማ",
        system: "ስርዓት",
      },

      vision: "ራዕይ",
      goals: "ግቦች",

      dashboard: "ዳሽቦርድ",
      dailyPlanner: "የዕለት እቅድ",
      projects: "ፕሮጀክቶች",

      learning: "ትምህርት",
      journal: "ዕለታዊ መዝገብ",
      relationships: "ግንኙነቶች",
      finance: "ፋይናንስ",

      progress: "እድገት",
      reviews: "ግምገማዎች",
      achievements: "ስኬቶች",

      settings: "ቅንብሮች",
    },


    /* =====================================================
       PAGES
       ===================================================== */

    pages: {
      dashboard: "ዳሽቦርድ",
      vision: "ራዕይ",
      goals: "ግቦች",
      dailyPlanner: "የዕለት እቅድ",
      projects: "ፕሮጀክቶች",
      learning: "ትምህርት",
      journal: "ዕለታዊ መዝገብ",
      relationships: "ግንኙነቶች",
      finance: "ፋይናንስ",
      progress: "እድገት",
      reviews: "ግምገማዎች",
      achievements: "ስኬቶች",
      settings: "ቅንብሮች",
    },
    journal: {
  kicker: "የግል ማሰላሰያ",
  title: "የማስታወሻ ደብተር",
  subtitle:
    "ለማሰላሰል፣ ለመማር እና ለማደግ የተዘጋጀ ጸጥ ያለ ቦታ።",

  editEntry: "መዝገብ አስተካክል",
  newEntry: "አዲስ መዝገብ",
  editTitle: "ማስታወሻዎን ያስተካክሉ",
  writeToday: "የዛሬን ማስታወሻ ይጻፉ",

  editDescription:
    "ሀሳቦችዎን ያስተካክሉና ለውጦችዎን ያስቀምጡ።",

  writeDescription:
    "የተከሰተውን፣ የተማሩትን እና ለእርስዎ ጠቃሚ የሆነውን ይመዝግቡ።",

  moods: {
    great: "በጣም ጥሩ",
    good: "ጥሩ",
    okay: "መካከለኛ",
    sad: "አዝኛለሁ",
    bad: "መጥፎ",
  },

  stats: {
    ariaLabel: "የማስታወሻ ደብተር ስታቲስቲክስ",
    totalEntries: "ጠቅላላ መዝገቦች",
    entriesCreated: "የተፈጠሩ መዝገቦች",
    latestMood: "የቅርብ ጊዜ ስሜት",
    latestMoodDescription:
      "ከመጨረሻው መዝገብዎ",
    reflection: "ማሰላሰል",
    active: "ንቁ",
    start: "ጀምር",
    reflectionDescription:
      "የግል ማሰላሰያ ቦታዎ",
    entriesFound: "የተገኙ መዝገቦች",
    searchResults:
      "ከፍለጋዎ ጋር የሚዛመዱ",
  },

  form: {
    title: "ርዕስ",
    titlePlaceholder:
      "ለዚህ ማስታወሻ ትርጉም ያለው ርዕስ ይስጡ...",
    moodQuestion: "ምን ይሰማዎታል?",
    reflection: "ማሰላሰል",
    reflectionPlaceholder:
      "ስለ ቀንዎ፣ ሀሳቦችዎ፣ ትምህርቶችዎ፣ ምስጋናዎ፣ ችግሮችዎ ወይም ማስታወስ ስለሚፈልጉት ነገር ይጻፉ...",
    characters: "ቁምፊዎች",
  },

  actions: {
    save: "መዝገብ አስቀምጥ",
    update: "መዝገብ አዘምን",
  },

  yourJournal: "የእርስዎ ማስታወሻ",
  pastReflections: "ያለፉ ማሰላሰያዎች",

  searchPlaceholder:
    "በማስታወሻዎ ውስጥ ይፈልጉ...",
  clearSearch: "ፍለጋን አጽዳ",

  updated: "ተዘምኗል",

  deleteConfirm:
    "ይህን የማስታወሻ መዝገብ ማጥፋት እንደሚፈልጉ እርግጠኛ ነዎት?",

  empty: {
    title: "ማስታወሻዎ ባዶ ነው",
    noResults: "ምንም መዝገብ አልተገኘም",
    start:
      "የመጀመሪያውን ማሰላሰያ ከላይ በመጻፍ ጉዞዎን መመዝገብ ይጀምሩ።",
    searchAgain:
      "ሌላ የፍለጋ ቃል ይሞክሩ።",
  },

  summary: {
    kicker: "የማስታወሻ ማጠቃለያ",
    emptyTitle:
      "ጉዞዎን መመዝገብ ይጀምሩ።",
    oneTitle:
      "የማሰላሰል ጉዞዎን ጀምረዋል። ይቀጥሉ።",
    manyTitle:
      "ማሰላሰልዎን ይቀጥሉ። ያለፈው ለወደፊትዎ ሊያስተምርዎ ይችላል።",
    oneEntry: "የማስታወሻ መዝገብ",
    manyEntries: "የማስታወሻ መዝገቦች",
    savedLocally:
      "በዚህ መሣሪያ ላይ ብቻ ተቀምጠዋል።",
  },
},
relationships: {
  kicker: "ግንኙነት እና እድገት",
  title: "ግንኙነቶች",
  subtitle:
    "ትርጉም ያላቸውን ግንኙነቶች ይገንቡ እና ለእርስዎ አስፈላጊ ከሆኑ ሰዎች ጋር ግንኙነትዎን ይጠብቁ።",

  editRelationship: "ግንኙነት አስተካክል",
  newRelationship: "አዲስ ግንኙነት",

  editTitle: "ግንኙነት አስተካክል",
  addTitle: "አስፈላጊ ሰው ይጨምሩ",

  editDescription:
    "የዚህን ሰው መረጃ ያዘምኑና ለውጦችዎን ያስቀምጡ።",

  addDescription:
    "የሚደግፉዎትን፣ የሚያነሳሱዎትን እና ለእርስዎ አስፈላጊ የሆኑ ሰዎችን ይመዝግቡ።",

  types: {
    family: "ቤተሰብ",
    friend: "ጓደኛ",
    partner: "አጋር",
    mentor: "አማካሪ",
    colleague: "የሥራ ባልደረባ",
    other: "ሌላ",
  },

  stats: {
    ariaLabel: "የግንኙነት ስታቲስቲክስ",

    total: "ጠቅላላ ሰዎች",
    totalDescription:
      "በእርስዎ ኔትወርክ ውስጥ ያሉ ሰዎች",

    family: "ቤተሰብ",
    familyDescription:
      "የቤተሰብ ግንኙነቶች",

    friends: "ጓደኞች",
    friendsDescription:
      "በሕይወትዎ ውስጥ ያሉ ጓደኞች",

    mentors: "አማካሪዎች",
    mentorsDescription:
      "አማካሪዎች እና መሪዎች",
  },

  form: {
    name: "ስም",
    namePlaceholder: "ምሳሌ፦ John",

    type: "ግንኙነት",

    notes: "ማስታወሻ",
    notesPlaceholder:
      "ስለዚህ ሰው ማስታወስ የሚፈልጉትን አስፈላጊ ነገር ይጻፉ...",
  },

  actions: {
    add: "ግንኙነት ጨምር",
    update: "ግንኙነት አዘምን",
  },

  yourPeople: "የእርስዎ ሰዎች",

  peopleTitle: "ለእርስዎ አስፈላጊ ሰዎች",

  peopleDescription:
    "የግል ኔትወርክዎን በአንድ ቦታ።",

  searchPlaceholder:
    "ግንኙነቶችን ይፈልጉ...",

  clearSearch:
    "ፍለጋን አጽዳ",

  deleteConfirm:
    "ይህን ግንኙነት ማጥፋት እንደሚፈልጉ እርግጠኛ ነዎት?",

  empty: {
    title:
      "እስካሁን ምንም ግንኙነት የለም",

    noResults:
      "ምንም ግንኙነት አልተገኘም",

    start:
      "በሕይወትዎ ውስጥ አስፈላጊ የሆነን ሰው ከላይ ይጨምሩ።",

    searchAgain:
      "ሌላ የፍለጋ ቃል ይሞክሩ።",
  },

  summary: {
    kicker:
      "የግንኙነት ማጠቃለያ",

    emptyTitle:
      "ለእርስዎ አስፈላጊ በሆኑ ሰዎች ላይ ትኩረት መስጠት ይጀምሩ።",

    oneTitle:
      "አንድ ትርጉም ያለው ግንኙነት ጥሩ መጀመሪያ ነው።",

    manyTitle:
      "ጠንካራ ግንኙነቶች በተከታታይ እንክብካቤ ይገነባሉ።",

    onePerson: "ሰው",

    manyPeople: "ሰዎች",

    savedLocally:
      "በዚህ መሣሪያ ላይ ብቻ ተቀምጠዋል።",
  },
},
 reviews: {
    header: {
      eyebrow: "ግምገማ",
      title: "ግምገማዎች",
      subtitle:
        "እድገትዎን ይገምግሙ፣ ልምዶችዎን ይረዱ እና ቀጥሎ ማሻሻል ያለብዎትን ይወስኑ።",
    },

    period: {
      week: "በዚህ ሳምንት",
      month: "በዚህ ወር",
      year: "በዚህ ዓመት",
      weekShort: "ሳምንት",
      monthShort: "ወር",
      yearShort: "ዓመት",
    },

    intro: {
      title: "ራስን መገምገም አቅጣጫ ይፈጥራል።",
      description:
        "ያቀዱትን ብቻ ሳይሆን በትክክል ያደረጉትን ይመልከቱ። የእርስዎን መረጃ በመጠቀም ቀጣይ ውሳኔዎችዎን የበለጠ በዓላማ ያድርጉ።",
    },

    score: {
      eyebrow: "አጠቃላይ ግምገማ",
      title: "የእድገት ነጥብዎ",
      description:
        "በግቦችዎ እና በታቀዱ ተግባራትዎ ላይ የተመሰረተ ቀላል ማጠቃለያ።",
      progress: "እድገት",
    },

    metrics: {
      goals: "ግቦች",
      planner: "እቅድ",
      income: "ገቢ",
      expenses: "ወጪዎች",
      completed: "ተጠናቋል",
      active: "ንቁ",
      of: "ከ",
      plansCompleted: "እቅዶች ተጠናቀዋል",
      recordedIncome: "የተመዘገበ ገቢ",
      recordedSpending: "የተመዘገበ ወጪ",
    },

    goals: {
      eyebrow: "ግቦች",
      title: "የግቦች ግምገማ",
      description:
        "ተግባራትዎ አስፈላጊ ግቦችዎን ወደፊት እያስገቡ መሆናቸውን ይመልከቱ።",
      emptyTitle: "እስካሁን ግብ የለም",
      emptyDescription:
        "የረጅም ጊዜ እድገትዎን ለመገምገም መጀመሪያ ግብ ይፍጠሩ።",
    },

    finance: {
      eyebrow: "ፋይናንስ",
      title: "የፋይናንስ ግምገማ",
      description:
        "የተመዘገበውን የገንዘብ እንቅስቃሴ እና የአሁኑን ቀሪ ሂሳብ ይገምግሙ።",
      income: "ገቢ",
      expenses: "ወጪዎች",
      balance: "ቀሪ ሂሳብ",
    },

    planner: {
      eyebrow: "አፈጻጸም",
      title: "የእቅድ ግምገማ",
      description:
        "ያቀዱትን እና ያጠናቀቁትን ያነጻጽሩ።",
      completedPlans: "የተጠናቀቁ እቅዶች",
      totalPlans: "ጠቅላላ እቅዶች",
      completionRate: "የማጠናቀቂያ መጠን",
    },

    reflection: {
      eyebrow: "ራስን መገምገም",
      title: "የግል ነፀብራቅ",
      description:
        "በዚህ ጊዜ ውስጥ የተማሩትን ይጻፉ።",
      placeholder:
        "ምን ጥሩ ሆነ? ምን ጥሩ አልሆነም? በሚቀጥለው ጊዜ ምን መቀየር አለብዎት?",
      save: "ነፀብራቅን አስቀምጥ",
    },

    nextAction: {
      eyebrow: "ቀጣይ እርምጃ",
      title: "ግምገማዎን ወደ ተግባር ይቀይሩ።",
      description:
        "አንድ አስፈላጊ ማሻሻያ ይምረጡ እና ወደ ግቦችዎ ወይም እቅድዎ ያክሉት።",
      button: "አንድ ነገር አሻሽል",
    },

    actions: {
      openGoals: "ግቦችን ክፈት",
      createGoal: "ግብ ፍጠር",
      openFinance: "ፋይናንስን ክፈት",
      openPlanner: "እቅድን ክፈት",
    },

    goalStatus: {
      active: "ንቁ",
      untitled: "ርዕስ የሌለው ግብ",
    },
  },
  achievements: {
  header: {
    eyebrow: "ግምገማ · ስኬቶች",
    title: "ስኬቶች",
    description:
      "እድገትዎን ይከታተሉ፣ የስኬት ደረጃዎችን ይክፈቱ እና ምን ያህል እንደተጓዙ ይመልከቱ።",
    unlocked: "ተከፍቷል",
  },

  hero: {
    level: "ደረጃ",
    journey: "ጉዞዎ",
    title: "እድገትዎን እየገነቡ ነው።",
    description:
      "የተጠናቀቀ እያንዳንዱ ግብ ለመሆን ወደሚፈልጉት ሰው የሚወስድዎት አንድ ተጨማሪ እርምጃ ነው።",
    levelProgress: "የደረጃ {level} እድገት",
    unlockedAchievements: "ስኬቶች ተከፍተዋል",
  },

  stats: {
    unlocked: "የተከፈቱ",
    earned: "የተገኙ ስኬቶች",
    totalGoals: "ጠቅላላ ግቦች",
    goalsCreated: "የተፈጠሩ ግቦች",
    completed: "የተጠናቀቁ",
    goalsFinished: "የተጠናቀቁ ግቦች",
    progress: "እድገት",
    overallProgress: "አጠቃላይ የግብ እድገት",
  },

  nextMilestone: {
    label: "ቀጣዩ የስኬት ደረጃ",
  },

  collection: {
    label: "ስብስብ",
    title: "ስኬቶችዎ",
    description:
      "ያገኟቸው የስኬት ደረጃዎች እና የሚጠብቋቸው ተግዳሮቶች።",
    completion: "ማጠናቀቅ",
  },

  card: {
    unlocked: "ስኬቱ ተከፍቷል",
  },

  categories: {
    goals: "ግቦች",
    completion: "ማጠናቀቅ",
    progress: "እድገት",
  },

  rarity: {
    common: "የተለመደ",
    rare: "አልፎ አልፎ",
    epic: "እጅግ የላቀ",
    legendary: "አፈ ታሪክ",
  },

  firstGoal: {
    title: "የመጀመሪያ እርምጃ",
    description: "የመጀመሪያ ትርጉም ያለው ግብዎን ይፍጠሩ።",
    requirement: "1 ግብ ይፍጠሩ",
  },

  goalBuilder: {
    title: "የግብ ገንቢ",
    description:
      "አምስት ትርጉም ያላቸው ግቦችን በመፍጠር መሠረት ይገንቡ።",
    requirement: "5 ግቦችን ይፍጠሩ",
  },

  visionary: {
    title: "ራዕይ ያለው",
    description:
      "አሥር ግቦችን በመፍጠር ትልቅ ራዕይ ይግለጹ።",
    requirement: "10 ግቦችን ይፍጠሩ",
  },

  finisher: {
    title: "አጠናቃቂ",
    description: "የመጀመሪያ ግብዎን ያጠናቅቁ።",
    requirement: "1 ግብ ያጠናቅቁ",
  },

  goalMaster: {
    title: "የግብ ባለሙያ",
    description:
      "አምስት ግቦችን በማጠናቀቅ ትጋትዎን ያረጋግጡ።",
    requirement: "5 ግቦችን ያጠናቅቁ",
  },

  eliteFinisher: {
    title: "ምርጥ አጠናቃቂ",
    description:
      "በተከታታይ አፈጻጸም አሥር ግቦችን ያጠናቅቁ።",
    requirement: "10 ግቦችን ያጠናቅቁ",
  },

  momentum: {
    title: "ፍጥነት",
    description:
      "በግቦችዎ ላይ 25% አጠቃላይ እድገት ይድረሱ።",
    requirement: "25% እድገት ይድረሱ",
  },

  momentumBuilder: {
    title: "የእድገት ገንቢ",
    description:
      "አጠቃላይ እድገትዎን ከግማሽ በላይ ያሳድጉ።",
    requirement: "50% እድገት ይድረሱ",
  },

  highPerformer: {
    title: "ከፍተኛ አፈጻጸም",
    description:
      "75% አጠቃላይ እድገት ይድረሱ።",
    requirement: "75% እድገት ይድረሱ",
  },

  perfectProgress: {
    title: "ፍጹም እድገት",
    description:
      "100% አጠቃላይ የግብ እድገት ይድረሱ።",
    requirement: "100% እድገት ይድረሱ",
  },

  goalMilestones: {
    label: "የግብ እድገት",
    title: "የግብ ስኬት ደረጃዎች",
    description:
      "የግል ግቦችዎን እና እያንዳንዱ ለመጠናቀቅ ምን ያህል እንደቀረው ይመልከቱ።",
    completed: "ተጠናቋል",
    inProgress: "በሂደት ላይ",
    notStarted: "አልተጀመረም",
    untitled: "ስም የሌለው ግብ",
  },

  empty: {
    label: "ጉዞዎ እዚህ ይጀምራል",
    title: "የመጀመሪያ ስኬትዎ እየጠበቀዎት ነው።",
    description:
      "የመጀመሪያ ግብዎን ይፍጠሩ እና የስኬት ስብስብዎን መገንባት ይጀምሩ።",
  },
},

    /* =====================================================
       DAILY PLANNER — አማርኛ
       ===================================================== */

    dailyPlanner: {
      title: "የዕለት እቅድ",
      subtitle: "ቀኖችዎን በዓላማ ያቅዱ።",
      yearPlanner: "የዓመት እቅድ",
      yearTracker: "የዓመት ክትትል",
      today: "ዛሬ",
      tomorrow: "ነገ",
      previous: "ቀዳሚ",
      next: "ቀጣይ",
      jumpToToday: "ወደ ዛሬ ሂድ",
      day: "ቀን",
      days: "ቀናት",
      month: "ወር",
      months: "ወራት",
      plans: "እቅዶች",
      plan: "እቅድ",
      addPlan: "እቅድ ጨምር",
      newPlan: "አዲስ እቅድ",
      planDetails: "የእቅድ ዝርዝር",
      planOverview: "የእቅድ አጠቃላይ እይታ",
      titleLabel: "ርዕስ",
      time: "ሰዓት",
      location: "ቦታ",
      priority: "ቅድሚያ",
      notes: "ማስታወሻ",
      tasks: "ተግባራት",
      task: "ተግባር",
      addTask: "ተግባር ጨምር",
      newTask: "አዲስ ተግባር",
      habits: "ልማዶች",
      habit: "ልማድ",
      addHabit: "ልማድ ጨምር",
      newHabit: "አዲስ ልማድ",
      progress: "እድገት",
      completed: "ተጠናቋል",
      incomplete: "አልተጠናቀቀም",
      complete: "አጠናቅ",
      savePlan: "እቅድ አስቀምጥ",
      deletePlan: "እቅድ ሰርዝ",
      cancel: "ሰርዝ",
      close: "ዝጋ",
      edit: "አርትዕ",
      noPlans: "እስካሁን እቅድ የለም።",
      noTasks: "እስካሁን ተግባር የለም።",
      noHabits: "እስካሁን ልማድ የለም።",
      addFirstPlan: "ለዚህ ቀን የመጀመሪያ እቅድዎን ይጨምሩ።",
      addTaskPlaceholder: "ተግባር ያስገቡ...",
      addHabitPlaceholder: "ልማድ ያስገቡ...",
      low: "ዝቅተኛ",
      medium: "መካከለኛ",
      high: "ከፍተኛ",
      morning: "ጠዋት",
      afternoon: "ከሰዓት",
      evening: "ማታ",
      planCompleted: "እቅዱ ተጠናቋል",
      markComplete: "እንደተጠናቀቀ ምልክት አድርግ",
      markIncomplete: "እንዳልተጠናቀቀ ምልክት አድርግ",
      deleteConfirmation: "ይህን እቅድ ለመሰረዝ እርግጠኛ ነዎት?",
      taskCompleted: "ተግባሩ ተጠናቋል",
      habitCompleted: "ልማዱ ተጠናቋል",
      progressOf: "እድገት",
      monthsNames: {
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
        pagumen: "ጳጉሜን",
      },
    },

    /* =====================================================
       HEADER
       ===================================================== */

    header: {
      systemLabel: "የግል LIFE OS",
      buildYourLife: "ህይወትህን ገንባ",
      dailyDirection: "የዕለት አቅጣጫ",
      newMotivation: "አዲስ ማበረታቻ",
      profile: "መገለጫ",

      quotes: [
        {
          quote:
            "የወደፊትህ ዛሬ በምታደርገው ነገር ይፈጠራል።",
          author: "Robert Kiyosaki",
        },
        {
          quote:
            "በየቀኑ የሚወሰዱ ትንንሽ እርምጃዎች ትልቅ ውጤት ይፈጥራሉ።",
          author: "Life Growth",
        },
        {
          quote:
            "ወጥነት ውጤትን ያበዛል። መታየትህን ቀጥል።",
          author: "Life Growth",
        },
        {
          quote:
            "የህይወትህ አቅጣጫ ከፍጥነትህ ይልቅ የበለጠ አስፈላጊ ነው።",
          author: "Life Growth",
        },
        {
          quote:
            "ሙሉውን መንገድ ማየት አያስፈልግህም። ቀጣዩን እርምጃ ብቻ ውሰድ።",
          author: "Life Growth",
        },
      ],
    },

    /* =====================================================
       LANDING
       ===================================================== */

    landing: {
      personalLifeOS: "የግል Life OS",
      oneSystem: "አንድ ስርዓት",
      system: "ስርዓቱ",
      philosophyLabel: "ፍልስፍና",

      badge:
        "ህይወትህን በዓላማ ንደፍ",

      heroTitle1:
        "የምትፈልገውን",

      heroTitle2:
        "ህይወት ገንባ።",

      heroDescription:
        "Life Growth ራዕይህን፣ ግቦችህን፣ ልማዶችህን፣ እቅድህን፣ ትምህርትህን እና እድገትህን በአንድ የግል ስርዓት ያደራጃል።",

      plan: "እቅድ",
      execute: "ተግብር",
      grow: "እደግ",

      everythingTitle1:
        "የምትፈልገው ሁሉ",

      everythingTitle2:
        "ህይወትህን ለመገንባት።",

      everythingDescription:
        "በግልጽ እንድታስብ፣ በወጥነት እንድትሰራ እና በዓላማ እንድታድግ የተዘጋጀ ሙሉ የግል ስርዓት።",

      features: {
        vision: {
          title: "ራዕይ",
          description:
            "የምትፈልገውን ወደፊት እና መሆን የምትፈልገውን ሰው ግለጽ።",
        },

        goals: {
          title: "ግቦች",
          description:
            "ራዕይህን ወደሚለካ ግቦች ቀይር።",
        },

        planner: {
          title: "የዕለት እቅድ",
          description:
            "ቅድሚያዎችህን ወደ የዕለት ተግባር ቀይር።",
        },

        habits: {
          title: "ልማዶች",
          description:
            "ወጥነትን የሚያበረታቱ ልማዶችን ገንባ።",
        },

        learning: {
          title: "ትምህርት",
          description:
            "እውቀትህን፣ ክህሎቶችህን እና የመማር ጉዞህን አደራጅ።",
        },

        progress: {
          title: "እድገት",
          description:
            "ጥረትህ በህይወትህ ዘርፎች ላይ እንዴት እንደሚጨምር ተመልከት።",
        },
      },

      systemTitle:
        "ለትርጉም ያለው እድገት ቀላል ስርዓት።",

      steps: {
        plan: {
          title: "እቅድ",
          text:
            "የሚያስፈልገውን ግለጽ እና የምትሄድበትን አቅጣጫ ወስን።",
        },

        execute: {
          title: "ተግብር",
          text:
            "ቅድሚያዎችህን ወደ የዕለት ተግባር ቀይር።",
        },

        review: {
          title: "ገምግም",
          text:
            "እድገትህን መርምር እና መለወጥ ያለበትን ለይ።",
        },

        grow: {
          title: "እደግ",
          text:
            "በቀጣይነት ተሻሻል እና የተሻለ እራስህን ገንባ።",
        },
      },

      philosophyTitle1:
        "ህይወትህ",

      philosophyTitle2:
        "በአጋጣሚ",

      philosophyTitle3:
        "አይፈጠርም።",

      philosophyDescription:
        "Life Growth በአንድ ሀሳብ ላይ የተመሰረተ ነው፦ በዓላማ መኖር። አቅጣጫህን ግለጽ፣ የሚደግፍህን ስርዓት ገንባ እና ቀጣዩን ትርጉም ያለውን እርምጃ ውሰድ።",

      nextChapter:
        "ቀጣዩ ምዕራፍህ",

      finalTitle1:
        "የምትኮራበትን",

      finalTitle2:
        "ህይወት ገንባ።",

      footer:
        "ለዓላማ ያለው እድገት የተገነባ።",
    },

    /* =====================================================
       3D
       ===================================================== */

    threeD: {
      lifeGrowth: "LIFE GROWTH",
      personalLifeOS: "የግል LIFE OS",
      goals: "ግቦች",
      habits: "ልማዶች",
      today: "ዛሬ",
      progress: "እድገት",
      dailyProgress: "የዕለት እድገት",
      buildTrackGrow:
        "ገንባ • ተከታተል • እደግ",
    },

    /* =====================================================
       DASHBOARD
       ===================================================== */

    dashboard: {
      eyebrow: "አጠቃላይ እይታ",
      title: "ዳሽቦርድ",
      subtitle:
        "የህይወትህን እድገት በአንድ እይታ።",

      lifeGrowth:
        "የህይወት እድገት",

      goals: "ግቦች",
      tasks: "ተግባራት",
      habits: "ልማዶች",

      excellent:
        "በጣም ጥሩ ስራ። መገንባትህን ቀጥል።",

      good:
        "ጥሩ እድገት። ወጥነትህን ጠብቅ።",

      smallSteps:
        "ቀጥል። ትንንሽ እርምጃዎች ያስፈልጋሉ።",

      start:
        "መገንባት ጀምር።",

      averageProgress:
        "በግቦች፣ ተግባራት እና ልማዶች ያለህ አማካይ እድገት።",

      completedOf:
        "ተጠናቋል",

      goalTracking:
        "የረጅም ጊዜ ግቦችህን እድገት ተከታተል።",

      todayWork:
        "የዛሬን ስራ በትክክል ተከታተል።",

      consistency:
        "በየቀኑ ወጥነት ገንባ።",

      goalStatistics:
        "የግቦች ስታቲስቲክስ",

      totalGoals:
        "ጠቅላላ ግቦች",

      averageProgressLabel:
        "አማካይ እድገት",

      overallGoalProgress:
        "አጠቃላይ የግብ እድገት",

      progressCalculated:
        "እድገትህ ከሁሉም ግቦችህ ይሰላል።",

      yourGoals:
        "ግቦችህ",

      goalProgress:
        "የግብ እድገት",
    },
    am: {
  finance: {
    hero: {
      kicker: "እድገት · ፋይናንስ",
      title: "የተሻለ",
      titleHighlight:
        "የፋይናንስ የወደፊት ሁኔታ ይገንቡ።",
      description:
        "ገንዘብዎ የት እንደሚውል ይረዱ፣ ወጪዎን ይቆጣጠሩ እና የሚፈልጉትን ሕይወት የሚደግፉ የገንዘብ ልምዶችን ይገንቡ።",
    },

    tools: {
      kicker: "የገንዘብ አስተዳደር",
      title: "የፋይናንስ መሳሪያዎች",
      description:
        "የፋይናንስ ሕይወትዎን የተለያዩ ክፍሎች ያስተዳድሩ።",

      transactions: {
        title: "የገንዘብ ግብይቶች",
        description:
          "ገቢዎንና ወጪዎን ይመዝግቡ እና ያስተዳድሩ።",
      },

      budget: {
        title: "በጀት",
        description:
          "ወጪዎን ያቅዱ እና ገደቦችዎን ይቆጣጠሩ።",
      },

      savings: {
        title: "የቁጠባ ግቦች",
        description:
          "ግቦችን ያዘጋጁ እና የቁጠባዎን እድገት ይከታተሉ።",
      },
    },

    snapshot: {
      income: {
        label: "የተቀበሉት ገንዘብ",
        description:
          "ጠቅላላ የተመዘገበ ገቢ",
      },

      expenses: {
        label: "የወጣ ገንዘብ",
        description:
          "ጠቅላላ የተመዘገበ ወጪ",
      },

      balance: {
        label: "የአሁኑ ቀሪ ሂሳብ",
        description:
          "ገቢ ከወጪ ተቀንሶ",
      },

      savings: {
        label: "የቁጠባ ግቦች",
        saved: "የተቀመጠ",
      },
    },

    spending: {
      kicker: "ወጪ",
      title: "ወጪ በምድብ",
      description:
        "የተመዘገቡ ወጪዎችዎ የት እንደሚሄዱ ይመልከቱ።",
      ofExpenses: "ከጠቅላላ ወጪ",
    },

    savingsOverview: {
      kicker: "ቁጠባ",
      title: "የቁጠባ አጠቃላይ እይታ",
      description:
        "ወደ ቁጠባ ግቦችዎ ያለዎትን አጠቃላይ እድገት።",
      totalSaved: "ጠቅላላ የተቀመጠ",
      totalTarget: "ጠቅላላ ዒላማ",
      remaining: "የቀረ",
      progress: "አጠቃላይ እድገት",
    },

    actions: {
      manage: "ያስተዳድሩ →",
      viewAll: "ሁሉንም ይመልከቱ →",
    },

    activity: {
      kicker: "እንቅስቃሴ",
      title: "የቅርብ ጊዜ የገንዘብ ግብይቶች",
      description:
        "በቅርብ ጊዜ የተመዘገበው የፋይናንስ እንቅስቃሴዎ።",
    },

    transactions: {
      empty: {
        title:
          "እስካሁን ምንም የገንዘብ ግብይት የለም",
        description:
          "የፋይናንስ ታሪክዎን መገንባት ለመጀመር የመጀመሪያ ገቢዎን ወይም ወጪዎን ይጨምሩ።",
        button: "+ ግብይት ይጨምሩ",
      },
    },

    transaction: "የገንዘብ ግብይት",

    categories: {
      other: "ሌላ",
      food: "ምግብ",
      transport: "መጓጓዣ",
      education: "ትምህርት",
      health: "ጤና",
      shopping: "ግዢ",
      housing: "መኖሪያ ቤት",
      entertainment: "መዝናኛ",
      bills: "ክፍያዎች",
    },

    goals: {
      kicker: "የወደፊት",
      title: "የቁጠባ ግቦች",
      description:
        "የፋይናንስ ግቦችዎን ሊለካ ወደሚችል እድገት ይቀይሩ።",
      goalLabel: "የቁጠባ ግብ",
      goal: "የቁጠባ ግብ",
      target: "ዒላማ",

      empty: {
        title:
          "እስካሁን የቁጠባ ግብ የለም",
        description:
          "ግብ ይፍጠሩ እና ትርጉም ያለውን ነገር ለመገንባት ይጀምሩ።",
        button: "+ ግብ ይፍጠሩ",
      },
    },

    summary: {
      kicker: "የፋይናንስ ማጠቃለያ",

      empty: {
        title:
          "የፋይናንስ ሁኔታዎን መገንባት ይጀምሩ።",
        description:
          "የአሁኑን የፋይናንስ ሁኔታዎን ለመረዳት ገቢዎንና ወጪዎን ይመዝግቡ።",
      },

      positive: {
        title:
          "የተመዘገበው ገቢዎ ከወጪዎ ይበልጣል።",
        description:
          "ወጪዎን መከታተልዎን ይቀጥሉ እና ከተረፈው ገንዘብ አንዳንዱን ትርጉም ላላቸው የፋይናንስ ግቦች ይጠቀሙ።",
      },

      negative: {
        title:
          "የተመዘገቡ ወጪዎችዎ ከገቢዎ ይበልጣሉ።",
        description:
          "ወጪዎን ይገምግሙ እና ሊቀንሱት የሚችሉትን አላስፈላጊ ወጪ ይለዩ።",
      },

      balanced: {
        title:
          "የተመዘገበው ገቢና ወጪዎ ሚዛናዊ ነው።",
        description:
          "የተሻሉ የፋይናንስ ውሳኔዎችን ማድረግ እንዲችሉ በተከታታይ መከታተልዎን ይቀጥሉ።",
      },
    },
  },
},

    /* =====================================================
       VISION — AMHARIC
       ===================================================== */

    vision: {
      /* HERO */

      hero: {
        kicker:
          "ህይወትህን አቅድ",

        title:
          "መኖር የምትፈልገውን ህይወት ገንባ።",

        description:
          "ራዕይህ የLife Growth ስርዓትህ መሠረት ነው። ወዴት መሄድ እንደምትፈልግ፣ ማን መሆን እንደምትፈልግ እና የሚመሩህን መርሆች ግለጽ።",

        autoSave:
          "በራስ-ሰር በመቀመጥ ላይ",

        saved:
          "ራዕይ ተቀምጧል",

        complete:
          "ተጠናቋል",

        vision:
          "ራዕይ",
      },

      /* PROGRESS */

      progress: {
        eyebrow:
          "የእርስዎ አቅጣጫ",

        title:
          "የራዕይ እድገት",

        description:
          "ግልጽ አቅጣጫ ያልተደራጀ ጥረትን ወደ ዓላማ ያለው እድገት ይቀይራል።",

        areasDefined:
          "ክፍሎች ተገልጸዋል",

        continue:
          "ቀጥል →",

        complete:
          "✓ ራዕይ ተጠናቋል",
      },

      thinkDeeply:
        "በጥልቀት አስብ",

      writeHonestly:
        "በቅንነት ጻፍ። ይህ ለእርስዎ ነው።",

      fieldFooter:
        "ቁምፊዎች",

      /* SECTIONS */

      sections: {
        lifeVision: {
          number: "01",

          subtitle:
            "መድረስ ከምትፈልግበት ጀምር።",

          title:
            "የህይወት ራዕይ",

          question:
            "ህይወትህ በእጅጉ በጥሩ ሁኔታ ብትዳብር ምን ትመስላለች?",

          placeholder:
            "በእውነት መፍጠር የምትፈልገውን ህይወት ግለጽ። ባህሪህን፣ ስራህን፣ ግንኙነቶችህን፣ ጤናህን፣ ፋይናንስህን፣ እምነትህን እና የዕለት ተዕለት አኗኗርህን አስብ።",

          maxLength: 1000,
        },

        mission: {
          number: "02",

          subtitle:
            "ምክንያትህን ግለጽ።",

          title:
            "የግል ተልዕኮ",

          question:
            "ምን ዓይነት ሰው መሆን ትፈልጋለህ? ህይወትህስ ምን እንዲያበረክት ትፈልጋለህ?",

          placeholder:
            "ተልዕኮዬ ... መሆን፣ ... ማገልገል፣ ... መገንባት እና ችሎታዬን ... ለመጠቀም ነው።",

          maxLength: 700,
        },

        oneYear: {
          number: "03A",

          subtitle:
            "ራዕይህን ወደ ተግባር ቀይር።",

          title:
            "የአንድ ዓመት አቅጣጫ",

          question:
            "በሚቀጥለው ዓመት ውስጥ ምን ትርጉም ያለው ውጤት ማሳካት ትፈልጋለህ?",

          placeholder:
            "በሚቀጥለው ዓመት በዚህ ጊዜ ... አግኝቼ መሆን እፈልጋለሁ።",

          maxLength: 700,
        },

        threeYear: {
          number: "03B",

          subtitle:
            "ከዛሬ በላይ አስብ።",

          title:
            "የሶስት ዓመት አቅጣጫ",

          question:
            "በሶስት ዓመታት ውስጥ ህይወትህ፣ ባህሪህ፣ ክህሎቶችህ፣ ግንኙነቶችህ እና ስራህ ምን መምሰል አለባቸው?",

          placeholder:
            "ከሶስት ዓመታት በኋላ ህይወቴ እንዲህ መምሰል እፈልጋለሁ...",

          maxLength: 700,
        },

        fiveYear: {
          number: "03C",

          subtitle:
            "ትልቁን ምስል ንደፍ።",

          title:
            "የአምስት ዓመት አቅጣጫ",

          question:
            "ምን ዓይነት የወደፊት ህይወት በዓላማ እየገነባህ ነው?",

          placeholder:
            "ከአምስት ዓመታት በኋላ እንዲህ ያለ ሰው መሆን እፈልጋለሁ...",

          maxLength: 700,
        },

        futureSelf: {
          number: "04",

          subtitle:
            "ከስኬት በፊት ማንነት።",

          title:
            "የወደፊት ራስ",

          question:
            "ማን እየሆንክ ነው?",

          placeholder:
            "የወደፊት ራስህን ግለጽ። ይህ ሰው እንዴት ያስባል፣ ይሰራል፣ ይናገራል፣ ችግርን ይቋቋማል፣ ጊዜን ያስተዳድራል፣ ሰዎችን ያከብራል እና ውሳኔ ይሰጣል?",

          maxLength: 900,
        },
      },

      /* CORE VALUES */

      coreValues: {
        number: "05",

        eyebrow:
          "መርሆች",

        title:
          "ዋና እሴቶች",

        compass:
          "የውስጥ አቅጣጫህ",

        question:
          "ውሳኔዎችህን የትኞቹ መርሆች ሊመሩ ይገባል?",

        description:
          "እሴቶችህ ጊዜህን፣ ትኩረትህን፣ ኃይልህን እና ቁርጠኝነትህን ለምን ነገር መስጠት እንዳለብህ እንድትወስን ይረዱሃል።",

        selected:
          "የተመረጡ",

        yourValues:
          "የእርስዎ እሴቶች",

        customPlaceholder:
          "የራስህን እሴት ጨምር...",

        addValue:
          "+ እሴት ጨምር",

        values: {
          faith: "እምነት",
          family: "ቤተሰብ",
          health: "ጤና",
          learning: "ትምህርት",
          discipline: "ተግሣጽ",
          integrity: "ታማኝነት",
          growth: "እድገት",
          freedom: "ነፃነት",
          courage: "ድፍረት",
          service: "አገልግሎት",
        },
      },

      /* SUMMARY */

      summary: {
        eyebrow:
          "የራዕይ ማጠቃለያ",

        title:
          "የራዕይ ማጠቃለያ",

        defined:
          "ተገልጿል",

        complete:
          "✓ ተጠናቋል",

        lifeVision:
          "የህይወት ራዕይ",

        mission:
          "የግል ተልዕኮ",

        futureSelf:
          "የወደፊት ራስ",

        coreValues:
          "ዋና እሴቶች",

        notDefined:
          "እስካሁን አልተገለጸም።",
      },

      /* RESET */

      reset: {
        eyebrow:
          "እንደገና ጀምር",

        description:
          "አቅጣጫህ በእውነት ከተለወጠ ብቻ እንደገና ጀምር።",

        button:
          "ራዕይን አጽዳ",

        confirmation:
          "ሙሉውን ራዕይህን ማጥፋት እንደምትፈልግ እርግጠኛ ነህ?",
      },
    },
  },
};


/* =========================================================
   GET NESTED TRANSLATION
   ========================================================= */

function getNestedValue(object, path) {
  if (!object || !path) {
    return undefined;
  }

  return path.split(".").reduce(
    (current, key) => {
      if (
        current === null ||
        current === undefined
      ) {
        return undefined;
      }

      return current[key];
    },
    object
  );
}

/* =========================================================
   LANGUAGE PROVIDER
   ========================================================= */

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const savedLanguage =
        localStorage.getItem(STORAGE_KEY);

      if (
        SUPPORTED_LANGUAGES.includes(
          savedLanguage
        )
      ) {
        return savedLanguage;
      }
    } catch (error) {
      console.error(
        "Failed to read language:",
        error
      );
    }

    return "en";
  });

  /* =======================================================
     CHANGE LANGUAGE
     ======================================================= */

  const setLanguage = useCallback(
    (newLanguage) => {
      if (
        !SUPPORTED_LANGUAGES.includes(
          newLanguage
        )
      ) {
        console.warn(
          "Unsupported language:",
          newLanguage
        );

        return;
      }

      setLanguageState(newLanguage);

      try {
        localStorage.setItem(
          STORAGE_KEY,
          newLanguage
        );
      } catch (error) {
        console.error(
          "Failed to save language:",
          error
        );
      }
    },
    []
  );

  /* =======================================================
     UPDATE HTML LANGUAGE
     ======================================================= */

  useEffect(() => {
    document.documentElement.lang =
      language;

    document.documentElement.dataset.language =
      language;

    document.documentElement.setAttribute(
      "data-lang",
      language
    );
  }, [language]);

  /* =======================================================
     TRANSLATION FUNCTION
     ======================================================= */

  const t = useCallback(
    (key) => {
      if (!key) {
        return "";
      }

      const currentTranslations =
        translations[language];

      const currentValue =
        getNestedValue(
          currentTranslations,
          key
        );

      /* -----------------------------------------------
         Current language exists
         ----------------------------------------------- */

      if (
        currentValue !== undefined &&
        currentValue !== null
      ) {
        return currentValue;
      }

      /* -----------------------------------------------
         Fallback to English
         ----------------------------------------------- */

      const englishValue =
        getNestedValue(
          translations.en,
          key
        );

      if (
        englishValue !== undefined &&
        englishValue !== null
      ) {
        return englishValue;
      }

      /* -----------------------------------------------
         Final fallback
         ----------------------------------------------- */

      console.warn(
        `Missing translation: ${language}.${key}`
      );

      return key;
    },
    [language]
  );

  /* =======================================================
     CONTEXT VALUE
     ======================================================= */

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
      supportedLanguages:
        SUPPORTED_LANGUAGES,
    }),
    [
      language,
      setLanguage,
      t,
    ]
  );

  /* =======================================================
     PROVIDER
     ======================================================= */

  return (
    <LanguageContext.Provider
      value={value}
    >
      {children}
    </LanguageContext.Provider>
  );
}

/* =========================================================
   HOOK
   ========================================================= */

export function useLanguage() {
  const context =
    useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage() must be used inside <LanguageProvider>."
    );
  }

  return context;
}




/* =========================================================
   DEFAULT EXPORT
   ========================================================= */

export default LanguageContext;