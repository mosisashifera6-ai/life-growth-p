import { useState } from "react";
import { useAppSettings } from "../context/AppSettingsContext";
import "./Settings.css";

/* =========================================================
   TRANSLATIONS
   ========================================================= */

const translations = {
  /* =======================================================
     ENGLISH
     ======================================================= */

  en: {
    system: "SYSTEM",
    preferences: "PREFERENCES",
    settings: "Settings",
    subtitle: "Customize your LIFE GROWTH experience.",

    appearance: "APPEARANCE",
    interface: "Interface",
    interfaceDescription:
      "Customize how LIFE GROWTH looks and feels.",
    theme: "Theme",
    themeDescription:
      "Choose the appearance of the application.",
    dark: "Dark",
    light: "Light",

    language: "Language",
    languageDescription:
      "Choose the language used throughout LIFE GROWTH.",
    english: "English",
    oromo: "Afaan Oromoo",
    amharic: "Amharic",

    planner: "PLANNER",
    planningPreferences: "Planning Preferences",
    planningDescription:
      "Customize how your goals and daily plans are displayed.",
    completedGoals: "Show completed goals",
    completedGoalsDescription:
      "Show completed goals in your goal lists.",
    automaticSaving: "Automatic saving",
    automaticSavingDescription:
      "Automatically save your changes in this browser.",

    notifications: "NOTIFICATIONS",
    remindersAlerts: "Reminders & Alerts",
    notificationsDescription:
      "Choose which notifications you want to receive.",
    dailyReminder: "Daily reminder",
    dailyReminderDescription:
      "Remind you about your daily plan.",
    achievementAlerts: "Achievement alerts",
    achievementAlertsDescription:
      "Show a notification when you unlock an achievement.",

    dataStorage: "DATA & STORAGE",
    yourData: "Your Data",
    dataDescription:
      "See where your LIFE GROWTH data is stored.",
    localStorage: "Local storage",
    localStorageDescription:
      "Your data is stored locally in this browser.",
    offline: "OFFLINE",
    storageType: "Storage type",
    sync: "Sync",
    privacy: "Privacy",
    browserStorage: "Browser LocalStorage",
    notConnected: "Not connected",
    localFirst: "Local-first",

    danger: "DANGER ZONE",
    resetDelete: "Reset & Delete",
    dangerDescription:
      "These actions can change or permanently delete data stored in this browser.",
    resetPreferences: "Reset preferences",
    resetDescription:
      "Restore all application settings to their default values.",
    reset: "Reset",
    deleteData: "Delete data",
    deleteDescription:
      "Delete LIFE GROWTH data stored in this browser.",
    delete: "Delete",

    systemStatus: "SYSTEM STATUS",
    ready: "Everything is ready.",
    systemDescription:
      "LIFE GROWTH is running locally on this device.",
    storage: "Storage",
    mode: "Mode",
    local: "Local",

    journey: "Your data. Your journey.",
    journeyDescription:
      "Your goals, plans, habits and growth remain under your control.",
    personalGrowth: "Personal Growth System",
    localFirstApp: "Local-first application",

    compactMode: "Compact mode",
    compactDescription:
      "Reduce spacing to display more information.",

    saved: "Saved",
    settingsReset: "Settings have been reset.",

    confirmReset:
      "Are you sure you want to reset all application settings to their defaults?",

    confirmDelete:
      "This will permanently delete LIFE GROWTH data stored in this browser. This action cannot be undone. Do you want to continue?",
  },

  /* =======================================================
     AFAAN OROMOO
     ======================================================= */

  om: {
    system: "SIRNA",
    preferences: "FILANNOO",
    settings: "Qindaa'ina",
    subtitle:
      "Muuxannoo LIFE GROWTH kee dhuunfachiisi.",

    appearance: "MUL'ATA",
    interface: "Fuula",
    interfaceDescription:
      "Akka LIFE GROWTH mul'atu fi itti fayyadamtu qindeessi.",
    theme: "Bifa",
    themeDescription:
      "Bifa application kee filadhu.",
    dark: "Dukkanaa",
    light: "Ifaa",

    language: "Afaan",
    languageDescription:
      "Afaan application kee filadhu.",
    english: "English",
    oromo: "Afaan Oromoo",
    amharic: "Amharic",

    planner: "KAROORA",
    planningPreferences: "Filannoo Karooraa",
    planningDescription:
      "Akka galma fi karoora guyyaa kee mul'atu qindeessi.",
    completedGoals:
      "Galma xumuraman agarsiisi",
    completedGoalsDescription:
      "Galma xumuraman tarree galmaa keessatti mul'isi.",
    automaticSaving: "Ofumaan kuusuu",
    automaticSavingDescription:
      "Jijjiirama kee ofumaan browser keessatti kuusi.",

    notifications: "BEKSISA",
    remindersAlerts:
      "Yaadachiisa fi Beeksisa",
    notificationsDescription:
      "Beeksisa ati argachuu barbaaddu filadhu.",
    dailyReminder: "Yaadachiisa guyyaa",
    dailyReminderDescription:
      "Karoora guyyaa kee akka hin daganne si yaadachiisa.",
    achievementAlerts:
      "Beeksisa milkaa'inaa",
    achievementAlertsDescription:
      "Yeroo achievement argattu beeksisa agarsiisi.",

    dataStorage: "DATAA FI KUUSAA",
    yourData: "Daataa Kee",
    dataDescription:
      "Daataan LIFE GROWTH kee eessa akka kuufamu ilaali.",
    localStorage: "Local storage",
    localStorageDescription:
      "Daataan kee browser kana keessatti kuufama.",
    offline: "OFFLINE",
    storageType: "Gosa kuusaa",
    sync: "Wal-simsiisa",
    privacy: "Iccitii",
    browserStorage: "Browser LocalStorage",
    notConnected: "Wal hin qabamne",
    localFirst: "Local-first",

    danger: "BALAA",
    resetDelete: "Deebisuu fi Haquu",
    dangerDescription:
      "Tarkaanfiiwwan kun daataa browser keessatti kuufame jijjiiruu ykn haquu danda'u.",
    resetPreferences:
      "Filannoo deebisi",
    resetDescription:
      "Qindaa'ina hunda gara duraanii deebisi.",
    reset: "Deebisi",
    deleteData: "Daataa haqii",
    deleteDescription:
      "Daataa LIFE GROWTH browser kana keessatti kuufame haqi.",
    delete: "Haqi",

    systemStatus: "HAALA SIRNAA",
    ready: "Sirni kee qophaa'eera.",
    systemDescription:
      "LIFE GROWTH kee naannoo kana irratti hojjechaa jira.",
    storage: "Kuusaa",
    mode: "Haala",
    local: "Local",

    journey:
      "Daataan kee. Imalli kee.",
    journeyDescription:
      "Galma, karoora, amala fi guddinni kee to'annoo kee jala jira.",
    personalGrowth:
      "Sirna Guddina Dhuunfaa",
    localFirstApp:
      "Application local-first",

    compactMode: "Haala gabaabaa",
    compactDescription:
      "Fageenya hir'isuun odeeffannoo dabalataa agarsiisi.",

    saved: "Kuufame",
    settingsReset:
      "Qindaa'inni deebifame.",

    confirmReset:
      "Qindaa'ina application hunda gara duraanii deebisuu barbaaddaa?",

    confirmDelete:
      "Kun daataa LIFE GROWTH browser kana keessatti kuufame ni haqa. Tarkaanfiin kun deebisuu hin danda'amu. Itti fufuu barbaaddaa?",
  },

  /* =======================================================
     AMHARIC
     ======================================================= */

  am: {
    system: "ስርዓት",
    preferences: "ምርጫዎች",
    settings: "ቅንብሮች",
    subtitle:
      "የLIFE GROWTH ተሞክሮዎን ያበጁ።",

    appearance: "ገጽታ",
    interface: "በይነገጽ",
    interfaceDescription:
      "LIFE GROWTH እንዴት እንደሚታይ እና እንደሚሰራ ያስተካክሉ።",
    theme: "ገጽታ",
    themeDescription:
      "የመተግበሪያውን ገጽታ ይምረጡ።",
    dark: "ጨለማ",
    light: "ብርሃን",

    language: "ቋንቋ",
    languageDescription:
      "በLIFE GROWTH ውስጥ የሚጠቀሙትን ቋንቋ ይምረጡ።",
    english: "English",
    oromo: "Afaan Oromoo",
    amharic: "አማርኛ",

    planner: "ዕቅድ",
    planningPreferences:
      "የዕቅድ ምርጫዎች",
    planningDescription:
      "ግቦችዎ እና ዕለታዊ ዕቅዶችዎ እንዴት እንደሚታዩ ያስተካክሉ።",
    completedGoals:
      "የተጠናቀቁ ግቦችን አሳይ",
    completedGoalsDescription:
      "የተጠናቀቁ ግቦችን በግቦች ዝርዝር ውስጥ ያሳዩ።",
    automaticSaving:
      "በራስ-ሰር ማስቀመጥ",
    automaticSavingDescription:
      "ለውጦችዎን በራስ-ሰር በዚህ browser ውስጥ ያስቀምጡ።",

    notifications: "ማሳወቂያዎች",
    remindersAlerts:
      "ማስታወሻዎች እና ማሳወቂያዎች",
    notificationsDescription:
      "የትኞቹን ማሳወቂያዎች መቀበል እንደሚፈልጉ ይምረጡ።",
    dailyReminder:
      "ዕለታዊ ማስታወሻ",
    dailyReminderDescription:
      "ዕለታዊ ዕቅድዎን እንዳይረሱ ያስታውስዎታል።",
    achievementAlerts:
      "የስኬት ማሳወቂያዎች",
    achievementAlertsDescription:
      "ስኬት ሲከፈት ማሳወቂያ ያሳዩ።",

    dataStorage:
      "ዳታ እና ማከማቻ",
    yourData: "የእርስዎ ዳታ",
    dataDescription:
      "የLIFE GROWTH ዳታዎ የት እንደሚቀመጥ ይመልከቱ።",
    localStorage: "Local storage",
    localStorageDescription:
      "ዳታዎ በዚህ browser ውስጥ በአካባቢው ይቀመጣል።",
    offline: "OFFLINE",
    storageType:
      "የማከማቻ አይነት",
    sync: "ማመሳሰል",
    privacy: "ግላዊነት",
    browserStorage:
      "Browser LocalStorage",
    notConnected: "አልተገናኘም",
    localFirst: "Local-first",

    danger: "አደገኛ ክፍል",
    resetDelete:
      "ዳግም ማስጀመር እና መሰረዝ",
    dangerDescription:
      "እነዚህ እርምጃዎች በbrowser ውስጥ የተቀመጠ ዳታን ሊቀይሩ ወይም ሊሰርዙ ይችላሉ።",
    resetPreferences:
      "ምርጫዎችን ዳግም አስጀምር",
    resetDescription:
      "ሁሉንም ቅንብሮች ወደ ነባሪው ይመልሱ።",
    reset: "ዳግም አስጀምር",
    deleteData: "ዳታ ሰርዝ",
    deleteDescription:
      "በዚህ browser ውስጥ የተቀመጠውን LIFE GROWTH ዳታ ይሰርዙ።",
    delete: "ሰርዝ",

    systemStatus:
      "የስርዓት ሁኔታ",
    ready: "ሁሉም ነገር ዝግጁ ነው።",
    systemDescription:
      "LIFE GROWTH በዚህ መሳሪያ ላይ በአካባቢው እየሰራ ነው።",
    storage: "ማከማቻ",
    mode: "ሁነታ",
    local: "Local",

    journey:
      "ዳታዎ። ጉዞዎ።",
    journeyDescription:
      "ግቦችዎ፣ ዕቅዶችዎ፣ ልማዶችዎ እና እድገትዎ በእርስዎ ቁጥጥር ስር ናቸው።",
    personalGrowth:
      "የግል እድገት ስርዓት",
    localFirstApp:
      "Local-first application",

    compactMode: "አጭር ሁነታ",
    compactDescription:
      "ተጨማሪ መረጃ ለማሳየት ክፍተቶችን ይቀንሱ።",

    saved: "ተቀምጧል",
    settingsReset:
      "ቅንብሮች ዳግም ተጀምረዋል።",

    confirmReset:
      "ሁሉንም የመተግበሪያ ቅንብሮች ወደ ነባሪው መመለስ ይፈልጋሉ?",

    confirmDelete:
      "ይህ በዚህ browser ውስጥ የተቀመጠውን LIFE GROWTH ዳታ ሁሉ ይሰርዛል። ይህ እርምጃ መመለስ አይችልም። መቀጠል ይፈልጋሉ?",
  },
};

/* =========================================================
   APPLICATION DATA KEYS
   ========================================================= */

const APPLICATION_DATA_KEYS = [
  "lifeGrowth_goals",
  "lifeGrowth_dailyPlanner",
  "lifeGrowth_projects",
  "lifeGrowth_habits",
  "lifeGrowth_tasks",
  "lifeGrowth_learning",
  "lifeGrowth_journal",
  "lifeGrowth_relationships",
  "lifeGrowth_finance",
  "lifeGrowth_transactions",
  "lifeGrowth_budget",
  "lifeGrowth_savingsGoals",
  "lifeGrowth_progress",
  "lifeGrowth_reviews",
  "lifeGrowth_vision",
  "lifeGrowth_achievements",
  "lifeGrowth_yearTracker",
  "yearTracker_tasks",
  "yearTracker_status",
];

/* =========================================================
   SETTINGS PAGE
   ========================================================= */

function Settings() {
  const {
    settings,
    updateSetting,
    resetSettings,
  } = useAppSettings();

  const [savedMessage, setSavedMessage] =
    useState("");

  /* =======================================================
     SAFE SETTINGS
     ======================================================= */

  const safeSettings = {
    language:
      settings?.language || "en",

    theme:
      settings?.theme === "light"
        ? "light"
        : "dark",

    compactMode:
      Boolean(settings?.compactMode),

    showCompletedGoals:
      settings?.showCompletedGoals !== false,

    autoSave:
      settings?.autoSave !== false,

    dailyReminder:
      Boolean(settings?.dailyReminder),

    achievementAlerts:
      settings?.achievementAlerts !== false,
  };

  /* =======================================================
     LANGUAGE
     ======================================================= */

  const language =
    translations[safeSettings.language]
      ? safeSettings.language
      : "en";

  const t = translations[language];

  /* =======================================================
     SAVED MESSAGE
     ======================================================= */

  const showSavedMessage = (
    message = t.saved
  ) => {
    setSavedMessage(message);

    window.setTimeout(() => {
      setSavedMessage("");
    }, 1600);
  };

  /* =======================================================
     CHANGE SETTING
     ======================================================= */

  const changeSetting = (
    key,
    value
  ) => {
    updateSetting(key, value);

    /*
     * Language needs a slightly different
     * feedback handling because t changes
     * immediately after the update.
     */
    if (key === "language") {
      const nextTranslation =
        translations[value] ||
        translations.en;

      setSavedMessage(
        nextTranslation.saved
      );

      window.setTimeout(() => {
        setSavedMessage("");
      }, 1600);

      return;
    }

    showSavedMessage();
  };

  /* =======================================================
     TOGGLE
     ======================================================= */

  const Toggle = ({
    checked,
    onChange,
    label,
  }) => {
    return (
      <button
        type="button"
        className={`settings-toggle ${
          checked ? "active" : ""
        }`}
        onClick={() =>
          onChange(!checked)
        }
        aria-label={label}
        aria-pressed={checked}
      >
        <span className="toggle-knob" />
      </button>
    );
  };

  /* =======================================================
     RESET SETTINGS
     ======================================================= */

  const handleReset = () => {
    const confirmed =
      window.confirm(
        t.confirmReset
      );

    if (!confirmed) {
      return;
    }

    resetSettings();

    setSavedMessage(
      translations.en.settingsReset
    );

    window.setTimeout(() => {
      setSavedMessage("");
    }, 1800);
  };

  /* =======================================================
     DELETE APPLICATION DATA
     ======================================================= */

  const handleDeleteData = () => {
    const confirmed =
      window.confirm(
        t.confirmDelete
      );

    if (!confirmed) {
      return;
    }

    try {
      APPLICATION_DATA_KEYS.forEach(
        (key) => {
          localStorage.removeItem(key);
        }
      );

      /*
       * Settings are intentionally preserved.
       * Therefore language/theme will remain.
       */

      window.location.reload();
    } catch (error) {
      console.error(
        "Failed to delete application data:",
        error
      );
    }
  };

  /* =======================================================
     RENDER
     ======================================================= */

  return (
    <div className="settings-page">

      {/* ===================================================
          HEADER
          =================================================== */}

      <header className="settings-page-header">
        <div>
          <p className="settings-eyebrow">
            {t.system}
            {" · "}
            {t.preferences}
          </p>

          <h1>
            {t.settings}
          </h1>

          <p className="settings-subtitle">
            {t.subtitle}
          </p>
        </div>

        {savedMessage && (
          <div
            className="settings-saved"
            role="status"
            aria-live="polite"
          >
            <span>✓</span>
            {savedMessage}
          </div>
        )}
      </header>

      <div className="settings-layout">

        {/* =================================================
            MAIN
            ================================================= */}

        <main className="settings-main">

          {/* =================================================
              APPEARANCE
              ================================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon purple">
                ◐
              </div>

              <div>
                <p className="settings-section-label">
                  {t.appearance}
                </p>

                <h2>
                  {t.interface}
                </h2>

                <p>
                  {t.interfaceDescription}
                </p>
              </div>

            </div>

            <div className="settings-options">

              {/* THEME */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  ◑
                </div>

                <div className="setting-row-content">
                  <strong>
                    {t.theme}
                  </strong>

                  <span>
                    {t.themeDescription}
                  </span>
                </div>

                <div className="theme-selector">

                  <button
                    type="button"
                    className={`theme-option ${
                      safeSettings.theme ===
                      "dark"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      changeSetting(
                        "theme",
                        "dark"
                      )
                    }
                    aria-pressed={
                      safeSettings.theme ===
                      "dark"
                    }
                  >
                    <span className="theme-preview dark-preview" />
                    {t.dark}
                  </button>

                  <button
                    type="button"
                    className={`theme-option ${
                      safeSettings.theme ===
                      "light"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      changeSetting(
                        "theme",
                        "light"
                      )
                    }
                    aria-pressed={
                      safeSettings.theme ===
                      "light"
                    }
                  >
                    <span className="theme-preview light-preview" />
                    {t.light}
                  </button>

                </div>

              </div>

              {/* LANGUAGE */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  文
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.language}
                  </strong>

                  <span>
                    {t.languageDescription}
                  </span>

                </div>

                <div className="language-selector">

                  <button
                    type="button"
                    className={`language-option ${
                      safeSettings.language ===
                      "en"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      changeSetting(
                        "language",
                        "en"
                      )
                    }
                    aria-pressed={
                      safeSettings.language ===
                      "en"
                    }
                  >
                    <span>🇬🇧</span>
                    {t.english}
                  </button>

                  <button
                    type="button"
                    className={`language-option ${
                      safeSettings.language ===
                      "om"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      changeSetting(
                        "language",
                        "om"
                      )
                    }
                    aria-pressed={
                      safeSettings.language ===
                      "om"
                    }
                  >
                    <span>🇪🇹</span>
                    {t.oromo}
                  </button>

                  <button
                    type="button"
                    className={`language-option ${
                      safeSettings.language ===
                      "am"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      changeSetting(
                        "language",
                        "am"
                      )
                    }
                    aria-pressed={
                      safeSettings.language ===
                      "am"
                    }
                  >
                    <span>🇪🇹</span>
                    {t.amharic}
                  </button>

                </div>

              </div>

              {/* COMPACT MODE */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  ⊞
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.compactMode}
                  </strong>

                  <span>
                    {t.compactDescription}
                  </span>

                </div>

                <Toggle
                  checked={
                    safeSettings.compactMode
                  }
                  onChange={(value) =>
                    changeSetting(
                      "compactMode",
                      value
                    )
                  }
                  label={t.compactMode}
                />

              </div>

            </div>
          </section>

          {/* =================================================
              PLANNER
              ================================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon blue">
                ◫
              </div>

              <div>

                <p className="settings-section-label">
                  {t.planner}
                </p>

                <h2>
                  {t.planningPreferences}
                </h2>

                <p>
                  {t.planningDescription}
                </p>

              </div>

            </div>

            <div className="settings-options">

              {/* COMPLETED GOALS */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  ✓
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.completedGoals}
                  </strong>

                  <span>
                    {t.completedGoalsDescription}
                  </span>

                </div>

                <Toggle
                  checked={
                    safeSettings.showCompletedGoals
                  }
                  onChange={(value) =>
                    changeSetting(
                      "showCompletedGoals",
                      value
                    )
                  }
                  label={
                    t.completedGoals
                  }
                />

              </div>

              {/* AUTO SAVE */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  ⟳
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.automaticSaving}
                  </strong>

                  <span>
                    {t.automaticSavingDescription}
                  </span>

                </div>

                <Toggle
                  checked={
                    safeSettings.autoSave
                  }
                  onChange={(value) =>
                    changeSetting(
                      "autoSave",
                      value
                    )
                  }
                  label={
                    t.automaticSaving
                  }
                />

              </div>

            </div>
          </section>

          {/* =================================================
              NOTIFICATIONS
              ================================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon orange">
                ◉
              </div>

              <div>

                <p className="settings-section-label">
                  {t.notifications}
                </p>

                <h2>
                  {t.remindersAlerts}
                </h2>

                <p>
                  {t.notificationsDescription}
                </p>

              </div>

            </div>

            <div className="settings-options">

              {/* DAILY REMINDER */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  ◷
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.dailyReminder}
                  </strong>

                  <span>
                    {t.dailyReminderDescription}
                  </span>

                </div>

                <Toggle
                  checked={
                    safeSettings.dailyReminder
                  }
                  onChange={(value) =>
                    changeSetting(
                      "dailyReminder",
                      value
                    )
                  }
                  label={
                    t.dailyReminder
                  }
                />

              </div>

              {/* ACHIEVEMENT ALERTS */}

              <div className="setting-row">

                <div className="setting-row-icon">
                  🏆
                </div>

                <div className="setting-row-content">

                  <strong>
                    {t.achievementAlerts}
                  </strong>

                  <span>
                    {t.achievementAlertsDescription}
                  </span>

                </div>

                <Toggle
                  checked={
                    safeSettings.achievementAlerts
                  }
                  onChange={(value) =>
                    changeSetting(
                      "achievementAlerts",
                      value
                    )
                  }
                  label={
                    t.achievementAlerts
                  }
                />

              </div>

            </div>
          </section>

          {/* =================================================
              DATA & STORAGE
              ================================================= */}

          <section className="settings-card">

            <div className="settings-card-header">

              <div className="settings-section-icon green">
                ◈
              </div>

              <div>

                <p className="settings-section-label">
                  {t.dataStorage}
                </p>

                <h2>
                  {t.yourData}
                </h2>

                <p>
                  {t.dataDescription}
                </p>

              </div>

            </div>

            <div className="storage-status">

              <div className="storage-status-icon">
                ✓
              </div>

              <div className="storage-status-content">

                <strong>
                  {t.localStorage}
                </strong>

                <span>
                  {t.localStorageDescription}
                </span>

              </div>

              <span className="storage-badge">
                {t.offline}
              </span>

            </div>

            <div className="data-info-grid">

              <div>
                <span>
                  {t.storageType}
                </span>

                <strong>
                  {t.browserStorage}
                </strong>
              </div>

              <div>
                <span>
                  {t.sync}
                </span>

                <strong>
                  {t.notConnected}
                </strong>
              </div>

              <div>
                <span>
                  {t.privacy}
                </span>

                <strong>
                  {t.localFirst}
                </strong>
              </div>

            </div>
          </section>

          {/* =================================================
              DANGER ZONE
              ================================================= */}

          <section className="settings-card danger-card">

            <div className="settings-card-header">

              <div className="settings-section-icon red">
                !
              </div>

              <div>

                <p className="settings-section-label danger-label">
                  {t.danger}
                </p>

                <h2>
                  {t.resetDelete}
                </h2>

                <p>
                  {t.dangerDescription}
                </p>

              </div>

            </div>

            {/* RESET */}

            <div className="danger-actions">

              <div className="danger-action-info">

                <strong>
                  {t.resetPreferences}
                </strong>

                <span>
                  {t.resetDescription}
                </span>

              </div>

              <button
                type="button"
                className="secondary-danger-button"
                onClick={handleReset}
              >
                {t.reset}
              </button>

            </div>

            <div className="danger-divider" />

            {/* DELETE */}

            <div className="danger-actions">

              <div className="danger-action-info">

                <strong>
                  {t.deleteData}
                </strong>

                <span>
                  {t.deleteDescription}
                </span>

              </div>

              <button
                type="button"
                className="danger-button"
                onClick={handleDeleteData}
              >
                {t.delete}
              </button>

            </div>

          </section>

        </main>

        {/* =================================================
            SIDEBAR
            ================================================= */}

        <aside className="settings-sidebar">

          {/* SYSTEM STATUS */}

          <div className="settings-side-card">

            <div className="side-card-header">

              <span className="status-dot" />

              <span>
                {t.systemStatus}
              </span>

            </div>

            <h3>
              {t.ready}
            </h3>

            <p>
              {t.systemDescription}
            </p>

            <div className="system-status-row">

              <span>
                {t.storage}
              </span>

              <strong>
                {t.local}
              </strong>

            </div>

            <div className="system-status-row">

              <span>
                {t.mode}
              </span>

              <strong>
                {t.offline}
              </strong>

            </div>

          </div>

          {/* LIFE GROWTH */}

          <div className="settings-side-card">

            <div className="side-card-header">

              <span>✦</span>

              <span>
                LIFE GROWTH
              </span>

            </div>

            <h3>
              {t.journey}
            </h3>

            <p>
              {t.journeyDescription}
            </p>

          </div>

          {/* VERSION */}

          <div className="settings-version">

            <span>
              LIFE GROWTH
            </span>

            <strong>
              {t.personalGrowth}
            </strong>

            <small>
              {t.localFirstApp}
            </small>

          </div>

        </aside>

      </div>
    </div>
  );
}

export default Settings;