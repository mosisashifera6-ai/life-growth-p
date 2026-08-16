import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const LanguageContext = createContext(null);

const STORAGE_KEY = "lifeGrowth_language";

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const translations = {
  /* =======================================================
     ENGLISH
     ======================================================= */

  en: {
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
      search: "Search",
      loading: "Loading...",
      noData: "No data yet",
      today: "Today",
      completed: "Completed",
      active: "Active",
      progress: "Progress",
      total: "Total",
    },

    landing: {
      personalLifeOS: "Personal Life OS",
      oneSystem: "ONE SYSTEM",
      system: "THE SYSTEM",
      philosophyLabel: "PHILOSOPHY",
      badge: "A PERSONAL OPERATING SYSTEM FOR YOUR LIFE",

      heroTitle1: "Build the life",
      heroTitle2: "you actually want.",

      heroDescription:
        "Plan your future, execute your priorities, build powerful habits, and measure your growth — all inside one intentional system.",

      plan: "PLAN",
      execute: "EXECUTE",
      grow: "GROW",

      everythingTitle1: "Everything you need.",
      everythingTitle2: "One connected system.",

      everythingDescription:
        "Life Growth brings your goals, habits, planning, learning, relationships, finances and progress into one focused environment.",

      systemTitle:
        "Turn intention into consistent action.",

      philosophyTitle1: "Your life",
      philosophyTitle2: "doesn't change",
      philosophyTitle3: "by accident.",

      philosophyDescription:
        "Small decisions repeated consistently become the architecture of your future.",

      nextChapter: "YOUR NEXT CHAPTER",

      finalTitle1: "Start building",
      finalTitle2: "your better life.",

      footer:
        "Plan intentionally. Execute consistently. Grow continuously.",

      features: {
        vision: {
          title: "Vision",
          description:
            "Define the direction and future you want to create.",
        },

        goals: {
          title: "Goals",
          description:
            "Turn your vision into measurable objectives.",
        },

        planner: {
          title: "Daily Planner",
          description:
            "Transform priorities into focused daily action.",
        },

        habits: {
          title: "Habits",
          description:
            "Build routines that compound into long-term growth.",
        },

        learning: {
          title: "Learning",
          description:
            "Track knowledge, skills and continuous development.",
        },

        progress: {
          title: "Progress",
          description:
            "Review your journey and understand your growth.",
        },
      },

      steps: {
        plan: {
          title: "Plan",
          text:
            "Clarify what matters and decide where you are going.",
        },

        execute: {
          title: "Execute",
          text:
            "Turn your priorities into focused daily actions.",
        },

        review: {
          title: "Review",
          text:
            "Measure what happened and learn from your results.",
        },

        grow: {
          title: "Grow",
          text:
            "Improve the system and become better over time.",
        },
      },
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
       PAGE NAMES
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
            "Consistency compounds. Keep showing up.",
          author: "Life Growth",
        },
      ],
    },

    /* =====================================================
       DASHBOARD
       ===================================================== */

    dashboard: {
      overview: "OVERVIEW",
      title: "Dashboard",
      subtitle: "Your life growth at a glance.",

      lifeGrowth: "Life Growth",
      goals: "Goals",
      tasks: "Tasks",
      habits: "Habits",

      excellent:
        "Excellent work. Keep building.",

      good:
        "Good progress. Stay consistent.",

      keepGoing:
        "Keep going. Small steps matter.",

      start:
        "Start building.",

      averageDescription:
        "Your average progress across goals, tasks and habits.",

      goalsDescription:
        "Track your long-term goal completion.",

      tasksDescription:
        "Stay on top of today's work.",

      habitsDescription:
        "Build consistency every day.",

      completedOf: "completed",

      goalStatistics: "Goal Statistics",
      totalGoals: "Total Goals",
      active: "Active",
      completed: "Completed",
      averageProgress: "Average Progress",

      overallGoalProgress:
        "Overall Goal Progress",

      overallGoalDescription:
        "Your progress is calculated from all your goals.",

      yourGoals: "YOUR GOALS",
      goalProgress: "Goal Progress",
      noGoals:
        "You haven't created any goals yet.",
    },

    /* =====================================================
       VISION
       ===================================================== */

    vision: {
      eyebrow: "DIRECTION",
      title: "Vision",
      subtitle:
        "Define the future you want to build.",

      lifeVision: "Life Vision",

      lifeVisionDescription:
        "Create a clear picture of the person and life you want to become.",

      placeholder:
        "Write your vision here...",

      saveVision: "Save Vision",

      saved:
        "Your vision has been saved.",

      empty:
        "Your vision has not been defined yet.",

      editVision: "Edit Vision",
    },

    /* =====================================================
       GOALS
       ===================================================== */

    goalsPage: {
      eyebrow: "PLAN",
      title: "Goals",
      subtitle:
        "Turn your vision into measurable progress.",

      addGoal: "Add Goal",
      newGoal: "New Goal",

      goalTitle: "Goal title",
      description: "Description",
      category: "Category",
      deadline: "Deadline",
      status: "Status",
      progress: "Progress",

      createGoal: "Create Goal",
      updateGoal: "Update Goal",

      active: "Active",
      completed: "Completed",

      noGoals:
        "No goals yet. Create your first goal.",
    },

    /* =====================================================
       DAILY PLANNER
       ===================================================== */

    dailyPlanner: {
      eyebrow: "DAILY EXECUTION",
      title: "Daily Planner",
      subtitle:
        "Plan today. Execute with intention.",

      today: "Today",
      tomorrow: "Tomorrow",

      plans: "Plans",
      planDetails: "Plan Details",

      addPlan: "Add Plan",
      createPlan: "Create Plan",

      titleLabel: "Title",
      descriptionLabel: "Description",
      timeLabel: "Time",
      priorityLabel: "Priority",

      high: "High",
      medium: "Medium",
      low: "Low",

      completed: "Completed",
      pending: "Pending",

      savePlan: "Save Plan",
      deletePlan: "Delete Plan",

      noPlans:
        "No plans for this day yet.",
    },

    /* =====================================================
       PROJECTS
       ===================================================== */

    projects: {
      eyebrow: "EXECUTION",
      title: "Projects",
      subtitle:
        "Manage meaningful work from idea to completion.",

      newProject: "New Project",
      projectName: "Project name",
      description: "Description",
      status: "Status",
      progress: "Progress",

      active: "Active",
      completed: "Completed",

      noProjects:
        "No projects yet.",
    },

    /* =====================================================
       LEARNING
       ===================================================== */

    learning: {
      eyebrow: "GROW",
      title: "Learning",
      subtitle:
        "Build knowledge and valuable skills.",

      addLearning: "Add Learning",
      subject: "Subject",
      skill: "Skill",
      notes: "Notes",

      noLearning:
        "No learning items yet.",
    },

    /* =====================================================
       JOURNAL
       ===================================================== */

    journal: {
      eyebrow: "REFLECTION",
      title: "Journal",
      subtitle:
        "Reflect, understand and grow.",

      newEntry: "New Entry",
      titleLabel: "Title",
      entry: "Journal Entry",
      saveEntry: "Save Entry",

      noEntries:
        "No journal entries yet.",
    },

    /* =====================================================
       RELATIONSHIPS
       ===================================================== */

    relationships: {
      eyebrow: "PEOPLE",
      title: "Relationships",
      subtitle:
        "Invest intentionally in meaningful relationships.",

      addRelationship: "Add Relationship",
      name: "Name",
      type: "Relationship",
      notes: "Notes",

      noRelationships:
        "No relationships added yet.",
    },

    /* =====================================================
       FINANCE
       ===================================================== */

    finance: {
      eyebrow: "MONEY",
      title: "Finance",
      subtitle:
        "Understand and manage your financial life.",

      overview: "Overview",
      transactions: "Transactions",
      budget: "Budget",
      savings: "Savings Goals",
      accounts: "Accounts",
      analytics: "Analytics",

      income: "Income",
      expenses: "Expenses",
      balance: "Balance",

      addTransaction: "Add Transaction",

      noTransactions:
        "No transactions yet.",
    },

    /* =====================================================
       PROGRESS
       ===================================================== */

    progress: {
      eyebrow: "REVIEW",
      title: "Progress",
      subtitle:
        "See how consistently you are moving forward.",

      overallProgress: "Overall Progress",
      goals: "Goals",
      habits: "Habits",
      tasks: "Tasks",

      noProgress:
        "There is not enough data yet.",
    },

    /* =====================================================
       REVIEWS
       ===================================================== */

    reviews: {
      eyebrow: "REFLECTION",
      title: "Reviews",
      subtitle:
        "Review your days, weeks and months.",

      daily: "Daily",
      weekly: "Weekly",
      monthly: "Monthly",

      review: "Review",
      notes: "Notes",

      noReviews:
        "No reviews yet.",
    },

    /* =====================================================
       ACHIEVEMENTS
       ===================================================== */

    achievements: {
      eyebrow: "MILESTONES",
      title: "Achievements",
      subtitle:
        "Celebrate the progress you have earned.",

      unlocked: "Unlocked",
      locked: "Locked",

      noAchievements:
        "No achievements yet.",
    },

    /* =====================================================
       SETTINGS
       ===================================================== */

    settings: {
      eyebrow: "SYSTEM",
      title: "Settings",
      subtitle:
        "Customize your Life Growth experience.",

      language: "Language",
      appearance: "Appearance",
      notifications: "Notifications",

      english: "English",
      afaanOromoo: "Afaan Oromoo",
      amharic: "አማርኛ",

      saveSettings: "Save Settings",
    },
  },

  /* =========================================================
     AFAAN OROMOO
     ========================================================= */

  om: {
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
      search: "Barbaadi",
      loading: "Fe'amaa jira...",
      noData: "Odeeffannoon hin jiru",
      today: "Har'a",
      completed: "Xumurame",
      active: "Hojii irra",
      progress: "Adeemsa",
      total: "Waliigala",
    },

    landing: {
      personalLifeOS: "Life OS Dhuunfaa",
      oneSystem: "SIRNA TOKKO",
      system: "SIRNICHAA",
      philosophyLabel: "YAADA",
      badge: "SIRNA JIREENYAA KEE DHOOLLEESSU",

      heroTitle1: "Jireenya",
      heroTitle2: "barbaaddu ijaari.",

      heroDescription:
        "Fuuldura kee karoorsi, wantoota murteessoo hojiitti hiiki, amala gaarii ijaari, guddina kees sirna tokko keessatti hordofi.",

      plan: "KAROORI",
      execute: "HOJII IRRA OOLCHI",
      grow: "GUDDADHU",

      everythingTitle1: "Wanti si barbaachisu hundi.",
      everythingTitle2: "Sirna tokko keessatti.",

      everythingDescription:
        "Life Growth kaayyoo, amala, karoora, barnoota, hariiroo, maallaqa fi guddina kee bakka tokko keessatti walitti qaba.",

      systemTitle:
        "Yaada kee gara hojii itti fufiinsa qabuutti jijjiiri.",

      philosophyTitle1: "Jireenyi kee",
      philosophyTitle2: "tasuma hin jijjiiramu",
      philosophyTitle3: "ofumaan.",

      philosophyDescription:
        "Murtiiwwan xixiqqoo yeroo hunda irra deddeebi'aman fuuldura kee ijaaru.",

      nextChapter: "BOQONNAA KEESSAN ITTI AANU",

      finalTitle1: "Jireenya kee",
      finalTitle2: "fooyya'aa ijaari.",

      footer:
        "Kaayyeffadhu. Itti fufiinsaan hojjedhu. Guddadhu.",

      features: {
        vision: {
          title: "Mul'ata",
          description:
            "Kallattii fi jireenya gara fuulduraa barbaaddu murteessi.",
        },

        goals: {
          title: "Kaayyoo",
          description:
            "Mul'ata kee gara kaayyoo safaramuutti jijjiiri.",
        },

        planner: {
          title: "Karoora Guyyaa",
          description:
            "Wantoota murteessoo gara hojii guyyaa ifaatti jijjiiri.",
        },

        habits: {
          title: "Amala",
          description:
            "Amala yeroo dheeraa guddina fidu ijaari.",
        },

        learning: {
          title: "Barnoota",
          description:
            "Beekumsa, dandeettii fi guddina kee hordofi.",
        },

        progress: {
          title: "Guddina",
          description:
            "Imala kee ilaaliitii guddina kee hubadhu.",
        },
      },

      steps: {
        plan: {
          title: "Karoorsi",
          text:
            "Wanti siif barbaachisaa ta'e adda baasiitii kallattii murteessi.",
        },

        execute: {
          title: "Hojii Irra Oolchi",
          text:
            "Kaayyoo kee gara hojii guyyaa ifaatti jijjiiri.",
        },

        review: {
          title: "Irra Deebi'i",
          text:
            "Waan raawwatame madaaliitii irraa baradhu.",
        },

        grow: {
          title: "Guddadhu",
          text:
            "Sirna kee fooyyeessuun yeroo hunda guddadhu.",
        },
      },
    },

    sidebar: {
      brand: "LIFE GROWTH",
      subtitle: "Life OS Dhuunfaa",

      openMenu: "Marii bani",
      closeMenu: "Marii cufi",

      sections: {
        plan: "KAROORA",
        do: "HOJII",
        grow: "GUDDINA",
        review: "IRRA DEEBII",
        system: "SIRNA",
      },

      vision: "Mul'ata",
      goals: "Kaayyoo",
      dashboard: "Daashboordii",
      dailyPlanner: "Karoora Guyyaa",
      projects: "Pirojektoota",
      learning: "Barnoota",
      journal: "Kitaaba Yaadaa",
      relationships: "Hariiroo",
      finance: "Maallaqa",
      progress: "Guddina",
      reviews: "Irra Deebii",
      achievements: "Milkaa'inoota",
      settings: "Qindaa'ina",
    },

    pages: {
      dashboard: "Daashboordii",
      vision: "Mul'ata",
      goals: "Kaayyoo",
      dailyPlanner: "Karoora Guyyaa",
      projects: "Pirojektoota",
      learning: "Barnoota",
      journal: "Kitaaba Yaadaa",
      relationships: "Hariiroo",
      finance: "Maallaqa",
      progress: "Guddina",
      reviews: "Irra Deebii",
      achievements: "Milkaa'inoota",
      settings: "Qindaa'ina",
    },

    header: {
      systemLabel: "LIFE OS DHUUNFAA",
      buildYourLife: "JIREENYA KEE IJAARI",
      dailyDirection: "KALLATTII GUYYAA",
      newMotivation: "Jajjabina haaraa",
      profile: "Profaayilii",

      quotes: [
        {
          quote:
            "Fuuldurri kee waan har'a hojjettu irraa ijaarama.",
          author: "Robert Kiyosaki",
        },
        {
          quote:
            "Tarkaanfiin xiqqaan guyyaa guyyaan bu'aa guddaa fida.",
          author: "Life Growth",
        },
        {
          quote:
            "Itti fufiinsi bu'aa walitti qaba.",
          author: "Life Growth",
        },
        {
          quote:
            "Tarkaanfii itti aanu qofa fudhadhu.",
          author: "Life Growth",
        },
      ],
    },

    dashboard: {
      overview: "CUUNFAA",
      title: "Daashboordii",
      subtitle:
        "Guddina jireenyaa kee bakka tokko irraa ilaali.",

      lifeGrowth: "Guddina Jireenyaa",
      goals: "Kaayyoo",
      tasks: "Hojiiwwan",
      habits: "Amaloota",

      excellent:
        "Hojii gaarii. Itti fufi.",

      good:
        "Guddinni gaarii dha. Itti fufi.",

      keepGoing:
        "Itti fufi. Tarkaanfiin xiqqaan barbaachisaa dha.",

      start:
        "Ijaaruu jalqabi.",

      averageDescription:
        "Guddina giddugaleessaa kaayyoo, hojii fi amala kee.",

      goalsDescription:
        "Xumura kaayyoo yeroo dheeraa hordofi.",

      tasksDescription:
        "Hojii har'aa kee sirnaan hordofi.",

      habitsDescription:
        "Guyyaa guyyaan itti fufiinsa ijaari.",

      completedOf: "xumurame",

      goalStatistics: "Istaatistiksii Kaayyoo",
      totalGoals: "Kaayyoo Waliigalaa",
      active: "Hojii Irra",
      completed: "Xumurame",
      averageProgress: "Guddina Giddugaleessaa",

      overallGoalProgress:
        "Guddina Kaayyoo Waliigalaa",

      overallGoalDescription:
        "Guddinni kee kaayyoo kee hunda irraa shallagama.",

      yourGoals: "KAA'YYOO KEE",
      goalProgress: "Guddina Kaayyoo",
      noGoals:
        "Ammaaf kaayyoon hin uumamne.",
    },

    vision: {
      eyebrow: "KALLATTII",
      title: "Mul'ata",
      subtitle:
        "Fuuldura ijaaruu barbaaddu ifatti ibsi.",

      lifeVision: "Mul'ata Jireenyaa",

      lifeVisionDescription:
        "Nama fi jireenya gara fuulduraatti ta'uu barbaaddu ifatti ibsi.",

      placeholder:
        "Mul'ata kee asitti barreessi...",

      saveVision: "Mul'ata Olkaa'i",

      saved:
        "Mul'atni kee olkaa'ameera.",

      empty:
        "Mul'atni kee ammallee hin murtoofne.",

      editVision: "Mul'ata Gulaali",
    },

    goalsPage: {
      eyebrow: "KAROORA",
      title: "Kaayyoo",
      subtitle:
        "Mul'ata kee gara guddina safaramuutti jijjiiri.",

      addGoal: "Kaayyoo Dabali",
      newGoal: "Kaayyoo Haaraa",

      goalTitle: "Maqaa kaayyoo",
      description: "Ibsa",
      category: "Ramaddii",
      deadline: "Guyyaa Xumuraa",
      status: "Haala",
      progress: "Guddina",

      createGoal: "Kaayyoo Uumi",
      updateGoal: "Kaayyoo Haaromsi",

      active: "Hojii Irra",
      completed: "Xumurame",

      noGoals:
        "Kaayyoon hin jiru. Kaayyoo kee isa jalqabaa uumi.",
    },

    dailyPlanner: {
      eyebrow: "HOJII GUYYAA",
      title: "Karoora Guyyaa",
      subtitle:
        "Har'a karoorsi. Kaayyummaan hojjadhu.",

      today: "Har'a",
      tomorrow: "Boru",

      plans: "Karoora",
      planDetails: "Bal'ina Karooraa",

      addPlan: "Karoora Dabali",
      createPlan: "Karoora Uumi",

      titleLabel: "Mata-duree",
      descriptionLabel: "Ibsa",
      timeLabel: "Yeroo",
      priorityLabel: "Dursa",

      high: "Ol'aanaa",
      medium: "Giddugaleessa",
      low: "Gad-aanaa",

      completed: "Xumurame",
      pending: "Eeggataa",

      savePlan: "Karoora Olkaa'i",
      deletePlan: "Karoora Haqi",

      noPlans:
        "Guyyaa kanaaf karooraan hin jiru.",
    },

    projects: {
      eyebrow: "HOJII",
      title: "Pirojektoota",
      subtitle:
        "Hojiiwwan barbaachisoo yaada irraa hanga xumuraatti bulchi.",

      newProject: "Pirojektii Haaraa",
      projectName: "Maqaa pirojektii",
      description: "Ibsa",
      status: "Haala",
      progress: "Guddina",

      active: "Hojii Irra",
      completed: "Xumurame",

      noProjects:
        "Pirojektiin hin jiru.",
    },

    learning: {
      eyebrow: "GUDDINA",
      title: "Barnoota",
      subtitle:
        "Beekumsa fi dandeettii gatii qabu ijaari.",

      addLearning: "Barnoota Dabali",
      subject: "Mata-duree",
      skill: "Dandeettii",
      notes: "Yaadannoo",

      noLearning:
        "Wantoonni barnootaa hin jiran.",
    },

    journal: {
      eyebrow: "YAADA",
      title: "Kitaaba Yaadaa",
      subtitle:
        "Yaadi, hubadhu, guddadhu.",

      newEntry: "Galmee Haaraa",
      titleLabel: "Mata-duree",
      entry: "Galmee",
      saveEntry: "Galmee Olkaa'i",

      noEntries:
        "Galmeen hin jiru.",
    },

    relationships: {
      eyebrow: "NAMOOTA",
      title: "Hariiroo",
      subtitle:
        "Hariiroo gatii qabu irratti xiyyeeffadhu.",

      addRelationship: "Hariiroo Dabali",
      name: "Maqaa",
      type: "Gosa Hariiroo",
      notes: "Yaadannoo",

      noRelationships:
        "Hariiroon hin jiru.",
    },

    finance: {
      eyebrow: "MAALLAQA",
      title: "Maallaqa",
      subtitle:
        "Jireenya maallaqaa kee hubadhu fi bulchi.",

      overview: "Cuunfaa",
      transactions: "Daldalawwan",
      budget: "Baajata",
      savings: "Kaayyoo Qusannaa",
      accounts: "Herrega",
      analytics: "Xiinxala",

      income: "Galii",
      expenses: "Baasi",
      balance: "Haftee",

      addTransaction: "Daldala Dabali",

      noTransactions:
        "Daldalli hin jiru.",
    },

    progress: {
      eyebrow: "IRRA DEEBII",
      title: "Guddina",
      subtitle:
        "Itti fufiinsaan gara fuulduraatti deemaa akka jirtu ilaali.",

      overallProgress: "Guddina Waliigalaa",
      goals: "Kaayyoo",
      habits: "Amaloota",
      tasks: "Hojiiwwan",

      noProgress:
        "Odeeffannoon gahaan ammaaf hin jiru.",
    },

    reviews: {
      eyebrow: "XIINXALA",
      title: "Irra Deebii",
      subtitle:
        "Guyyaa, torbee fi ji'a kee irra deebi'ii ilaali.",

      daily: "Guyyaa",
      weekly: "Torbee",
      monthly: "Ji'a",

      review: "Irra Deebii",
      notes: "Yaadannoo",

      noReviews:
        "Irra deebiin hin jiru.",
    },

    achievements: {
      eyebrow: "MILKAA'INA",
      title: "Milkaa'inoota",
      subtitle:
        "Guddina argatte kabaji.",

      unlocked: "Baname",
      locked: "Cufame",

      noAchievements:
        "Milkaa'inni hin jiru.",
    },

    settings: {
      eyebrow: "SIRNA",
      title: "Qindaa'ina",
      subtitle:
        "Muuxannoo Life Growth kee qindeessi.",

      language: "Afaan",
      appearance: "Mul'ata",
      notifications: "Beeksisa",

      english: "English",
      afaanOromoo: "Afaan Oromoo",
      amharic: "አማርኛ",

      saveSettings: "Qindaa'ina Olkaa'i",
    },
  },

  /* =========================================================
     AMHARIC
     ========================================================= */

  am: {
    common: {
      language: "ቋንቋ",
      home: "መነሻ",
      openLifeOS: "Life OS ክፈት",
      startBuilding: "መገንባት ጀምር",
      exploreLifeOS: "Life OS ይመልከቱ",
      enterLifeGrowth: "Life Growth ይግቡ",
      save: "አስቀምጥ",
      cancel: "ሰርዝ",
      delete: "ሰርዝ",
      edit: "አርትዕ",
      add: "ጨምር",
      close: "ዝጋ",
      search: "ፈልግ",
      loading: "በመጫን ላይ...",
      noData: "መረጃ የለም",
      today: "ዛሬ",
      completed: "ተጠናቋል",
      active: "በሂደት ላይ",
      progress: "እድገት",
      total: "ጠቅላላ",
    },

    landing: {
      personalLifeOS: "የግል ሕይወት OS",
      oneSystem: "አንድ ስርዓት",
      system: "ስርዓቱ",
      philosophyLabel: "ፍልስፍና",
      badge: "ለሕይወትዎ የግል ኦፕሬቲንግ ሲስተም",

      heroTitle1: "የሚፈልጉትን",
      heroTitle2: "ሕይወት ይገንቡ።",

      heroDescription:
        "ወደፊትዎን ያቅዱ፣ ቅድሚያዎችዎን ይፈጽሙ፣ ጠንካራ ልምዶችን ይገንቡ እና እድገትዎን በአንድ ስርዓት ይከታተሉ።",

      plan: "እቅድ",
      execute: "ፈጽም",
      grow: "እደግ",

      everythingTitle1: "የሚያስፈልግዎት ሁሉ።",
      everythingTitle2: "በአንድ ስርዓት።",

      everythingDescription:
        "Life Growth ግቦችዎን፣ ልምዶችዎን፣ እቅድዎን፣ ትምህርትዎን፣ ግንኙነቶችዎን፣ ፋይናንስዎን እና እድገትዎን በአንድ ቦታ ያገናኛል።",

      systemTitle:
        "ሀሳብን ወደ ተከታታይ ተግባር ይቀይሩ።",

      philosophyTitle1: "ሕይወትዎ",
      philosophyTitle2: "በአጋጣሚ",
      philosophyTitle3: "አይለወጥም።",

      philosophyDescription:
        "በተደጋጋሚ የሚደረጉ ትንንሽ ውሳኔዎች የወደፊትዎን ይገነባሉ።",

      nextChapter: "ቀጣዩ ምዕራፍ",

      finalTitle1: "የተሻለ",
      finalTitle2: "ሕይወት ይገንቡ።",

      footer:
        "በዓላማ ያቅዱ። በተከታታይ ይፈጽሙ። በቀጣይነት ያድጉ።",

      features: {
        vision: {
          title: "ራዕይ",
          description:
            "መሄድ የሚፈልጉበትን አቅጣጫ ይግለጹ።",
        },

        goals: {
          title: "ግቦች",
          description:
            "ራዕይዎን ወደ ሊለካ የሚችል ግብ ይቀይሩ።",
        },

        planner: {
          title: "የዕለት እቅድ",
          description:
            "ቅድሚያዎችን ወደ ዕለታዊ ተግባር ይቀይሩ።",
        },

        habits: {
          title: "ልምዶች",
          description:
            "የረጅም ጊዜ እድገትን የሚያመጡ ልምዶችን ይገንቡ።",
        },

        learning: {
          title: "ትምህርት",
          description:
            "እውቀትዎን እና ችሎታዎን ይከታተሉ።",
        },

        progress: {
          title: "እድገት",
          description:
            "ጉዞዎን ይገምግሙ እና እድገትዎን ይረዱ።",
        },
      },

      steps: {
        plan: {
          title: "ያቅዱ",
          text:
            "አስፈላጊውን ይለዩ እና አቅጣጫዎን ይወስኑ።",
        },

        execute: {
          title: "ይፈጽሙ",
          text:
            "ቅድሚያዎችዎን ወደ ዕለታዊ ተግባር ይቀይሩ።",
        },

        review: {
          title: "ይገምግሙ",
          text:
            "የተከናወነውን ይለኩ እና ከውጤቱ ይማሩ።",
        },

        grow: {
          title: "ያድጉ",
          text:
            "ስርዓቱን ያሻሽሉ እና በጊዜ ሂደት ይሻሻሉ።",
        },
      },
    },

    sidebar: {
      brand: "LIFE GROWTH",
      subtitle: "የግል ሕይወት OS",

      openMenu: "ምናሌ ክፈት",
      closeMenu: "ምናሌ ዝጋ",

      sections: {
        plan: "እቅድ",
        do: "ተግባር",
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
      journal: "ጆርናል",
      relationships: "ግንኙነቶች",
      finance: "ፋይናንስ",
      progress: "እድገት",
      reviews: "ግምገማዎች",
      achievements: "ስኬቶች",
      settings: "ቅንብሮች",
    },

    pages: {
      dashboard: "ዳሽቦርድ",
      vision: "ራዕይ",
      goals: "ግቦች",
      dailyPlanner: "የዕለት እቅድ",
      projects: "ፕሮጀክቶች",
      learning: "ትምህርት",
      journal: "ጆርናል",
      relationships: "ግንኙነቶች",
      finance: "ፋይናንስ",
      progress: "እድገት",
      reviews: "ግምገማዎች",
      achievements: "ስኬቶች",
      settings: "ቅንብሮች",
    },

    header: {
      systemLabel: "የግል ሕይወት OS",
      buildYourLife: "ሕይወትዎን ይገንቡ",
      dailyDirection: "የዕለቱ አቅጣጫ",
      newMotivation: "አዲስ ማበረታቻ",
      profile: "መገለጫ",

      quotes: [
        {
          quote:
            "የወደፊትዎ የሚፈጠረው ዛሬ በሚያደርጉት ነገር ነው።",
          author: "Robert Kiyosaki",
        },
        {
          quote:
            "በየቀኑ የሚወሰዱ ትንንሽ እርምጃዎች ትልቅ ውጤት ያመጣሉ።",
          author: "Life Growth",
        },
        {
          quote:
            "ትክክለኛውን አቅጣጫ ማወቅ ከፍጥነት ይሻላል።",
          author: "Life Growth",
        },
      ],
    },

    dashboard: {
      overview: "አጠቃላይ እይታ",
      title: "ዳሽቦርድ",
      subtitle:
        "የሕይወትዎን እድገት በአንድ ቦታ ይመልከቱ።",

      lifeGrowth: "የሕይወት እድገት",
      goals: "ግቦች",
      tasks: "ተግባራት",
      habits: "ልምዶች",

      excellent:
        "በጣም ጥሩ ስራ። መገንባትዎን ይቀጥሉ።",

      good:
        "ጥሩ እድገት። በተከታታይ ይቀጥሉ።",

      keepGoing:
        "ይቀጥሉ። ትንንሽ እርምጃዎች ወሳኝ ናቸው።",

      start:
        "መገንባት ይጀምሩ።",

      averageDescription:
        "ከግቦች፣ ተግባራት እና ልምዶች የተገኘ አማካይ እድገት።",

      goalsDescription:
        "የረጅም ጊዜ ግቦችዎን አፈጻጸም ይከታተሉ።",

      tasksDescription:
        "የዛሬን ስራ በተገቢው ይከታተሉ።",

      habitsDescription:
        "በየቀኑ ተከታታይነትን ይገንቡ።",

      completedOf: "ተጠናቋል",

      goalStatistics: "የግብ ስታቲስቲክስ",
      totalGoals: "ጠቅላላ ግቦች",
      active: "በሂደት ላይ",
      completed: "ተጠናቋል",
      averageProgress: "አማካይ እድገት",

      overallGoalProgress:
        "አጠቃላይ የግብ እድገት",

      overallGoalDescription:
        "እድገትዎ ከሁሉም ግቦችዎ ይሰላል።",

      yourGoals: "ግቦችዎ",
      goalProgress: "የግብ እድገት",
      noGoals:
        "እስካሁን ምንም ግብ አልፈጠሩም።",
    },

    vision: {
      eyebrow: "አቅጣጫ",
      title: "ራዕይ",
      subtitle:
        "መገንባት የሚፈልጉትን የወደፊት ሕይወት ይግለጹ።",

      lifeVision: "የሕይወት ራዕይ",

      lifeVisionDescription:
        "መሆን የሚፈልጉትን ሰው እና ሕይወት ግልጽ ምስል ይፍጠሩ።",

      placeholder:
        "ራዕይዎን እዚህ ይጻፉ...",

      saveVision: "ራዕይ አስቀምጥ",

      saved:
        "ራዕይዎ ተቀምጧል።",

      empty:
        "ራዕይዎ እስካሁን አልተገለጸም።",

      editVision: "ራዕይ አርትዕ",
    },

    goalsPage: {
      eyebrow: "እቅድ",
      title: "ግቦች",
      subtitle:
        "ራዕይዎን ወደ ሊለካ የሚችል እድገት ይቀይሩ።",

      addGoal: "ግብ ጨምር",
      newGoal: "አዲስ ግብ",

      goalTitle: "የግብ ርዕስ",
      description: "መግለጫ",
      category: "ምድብ",
      deadline: "የመጨረሻ ቀን",
      status: "ሁኔታ",
      progress: "እድገት",

      createGoal: "ግብ ፍጠር",
      updateGoal: "ግብ አዘምን",

      active: "በሂደት ላይ",
      completed: "ተጠናቋል",

      noGoals:
        "እስካሁን ግብ የለም። የመጀመሪያ ግብዎን ይፍጠሩ።",
    },

    dailyPlanner: {
      eyebrow: "ዕለታዊ ተግባር",
      title: "የዕለት እቅድ",
      subtitle:
        "ዛሬን ያቅዱ። በዓላማ ይስሩ።",

      today: "ዛሬ",
      tomorrow: "ነገ",

      plans: "እቅዶች",
      planDetails: "የእቅድ ዝርዝሮች",

      addPlan: "እቅድ ጨምር",
      createPlan: "እቅድ ፍጠር",

      titleLabel: "ርዕስ",
      descriptionLabel: "መግለጫ",
      timeLabel: "ሰዓት",
      priorityLabel: "ቅድሚያ",

      high: "ከፍተኛ",
      medium: "መካከለኛ",
      low: "ዝቅተኛ",

      completed: "ተጠናቋል",
      pending: "በመጠባበቅ ላይ",

      savePlan: "እቅድ አስቀምጥ",
      deletePlan: "እቅድ ሰርዝ",

      noPlans:
        "ለዚህ ቀን እስካሁን እቅድ የለም።",
    },

    projects: {
      eyebrow: "ተግባር",
      title: "ፕሮጀክቶች",
      subtitle:
        "ጠቃሚ ስራዎችን ከሀሳብ እስከ ማጠናቀቅ ያስተዳድሩ።",

      newProject: "አዲስ ፕሮጀክት",
      projectName: "የፕሮጀክት ስም",
      description: "መግለጫ",
      status: "ሁኔታ",
      progress: "እድገት",

      active: "በሂደት ላይ",
      completed: "ተጠናቋል",

      noProjects:
        "እስካሁን ፕሮጀክት የለም።",
    },

    learning: {
      eyebrow: "እድገት",
      title: "ትምህርት",
      subtitle:
        "እውቀትን እና ጠቃሚ ችሎታዎችን ይገንቡ።",

      addLearning: "ትምህርት ጨምር",
      subject: "ርዕስ",
      skill: "ችሎታ",
      notes: "ማስታወሻ",

      noLearning:
        "እስካሁን የትምህርት ነገር የለም።",
    },

    journal: {
      eyebrow: "ማሰላሰል",
      title: "ጆርናል",
      subtitle:
        "ያስቡ፣ ይረዱ፣ ያድጉ።",

      newEntry: "አዲስ መዝገብ",
      titleLabel: "ርዕስ",
      entry: "የጆርናል መዝገብ",
      saveEntry: "መዝገብ አስቀምጥ",

      noEntries:
        "እስካሁን የጆርናል መዝገብ የለም።",
    },

    relationships: {
      eyebrow: "ሰዎች",
      title: "ግንኙነቶች",
      subtitle:
        "በጠቃሚ ግንኙነቶች ላይ በዓላማ ይስሩ።",

      addRelationship: "ግንኙነት ጨምር",
      name: "ስም",
      type: "የግንኙነት አይነት",
      notes: "ማስታወሻ",

      noRelationships:
        "እስካሁን ግንኙነት አልተጨመረም።",
    },

    finance: {
      eyebrow: "ገንዘብ",
      title: "ፋይናንስ",
      subtitle:
        "የገንዘብ ሕይወትዎን ይረዱ እና ያስተዳድሩ።",

      overview: "አጠቃላይ እይታ",
      transactions: "ግብይቶች",
      budget: "በጀት",
      savings: "የቁጠባ ግቦች",
      accounts: "ሂሳቦች",
      analytics: "ትንተና",

      income: "ገቢ",
      expenses: "ወጪ",
      balance: "ቀሪ",

      addTransaction: "ግብይት ጨምር",

      noTransactions:
        "እስካሁን ግብይት የለም።",
    },

    progress: {
      eyebrow: "ግምገማ",
      title: "እድገት",
      subtitle:
        "ወደፊት ምን ያህል በተከታታይ እየሄዱ እንደሆነ ይመልከቱ።",

      overallProgress: "አጠቃላይ እድገት",
      goals: "ግቦች",
      habits: "ልምዶች",
      tasks: "ተግባራት",

      noProgress:
        "እስካሁን በቂ መረጃ የለም።",
    },

    reviews: {
      eyebrow: "ማሰላሰል",
      title: "ግምገማዎች",
      subtitle:
        "ቀኖችዎን፣ ሳምንታትዎን እና ወራትዎን ይገምግሙ።",

      daily: "ዕለታዊ",
      weekly: "ሳምንታዊ",
      monthly: "ወርሃዊ",

      review: "ግምገማ",
      notes: "ማስታወሻ",

      noReviews:
        "እስካሁን ግምገማ የለም።",
    },

    achievements: {
      eyebrow: "ደረጃዎች",
      title: "ስኬቶች",
      subtitle:
        "ያገኙትን እድገት ያክብሩ።",

      unlocked: "ተከፍቷል",
      locked: "ተዘግቷል",

      noAchievements:
        "እስካሁን ስኬት የለም።",
    },

    settings: {
      eyebrow: "ስርዓት",
      title: "ቅንብሮች",
      subtitle:
        "የLife Growth ልምድዎን ያብጁ።",

      language: "ቋንቋ",
      appearance: "ገጽታ",
      notifications: "ማሳወቂያዎች",

      english: "English",
      afaanOromoo: "Afaan Oromoo",
      amharic: "አማርኛ",

      saveSettings: "ቅንብሮችን አስቀምጥ",
    },
  },
};


/* =========================================================
   SAFE NESTED TRANSLATION
   ========================================================= */

function getNestedValue(object, path) {
  return path
    .split(".")
    .reduce(
      (current, key) =>
        current?.[key],
      object
    );
}


/* =========================================================
   PROVIDER
   ========================================================= */

export function LanguageProvider({
  children,
}) {
  const [language, setLanguageState] =
    useState(() => {
      const saved =
        localStorage.getItem(
          STORAGE_KEY
        );

      return translations[saved]
        ? saved
        : "en";
    });


  const setLanguage = (newLanguage) => {
    if (!translations[newLanguage]) {
      return;
    }

    setLanguageState(newLanguage);

    localStorage.setItem(
      STORAGE_KEY,
      newLanguage
    );
  };


  const t = (key) => {
    const value = getNestedValue(
      translations[language],
      key
    );

    if (
      value !== undefined &&
      value !== null
    ) {
      return value;
    }

    // fallback to English
    const fallback =
      getNestedValue(
        translations.en,
        key
      );

    return (
      fallback ??
      key
    );
  };


  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t,
    }),
    [language]
  );


  useEffect(() => {
    document.documentElement.lang =
      language === "om"
        ? "om"
        : language === "am"
        ? "am"
        : "en";
  }, [language]);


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
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}