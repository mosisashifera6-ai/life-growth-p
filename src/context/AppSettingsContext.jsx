import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "lifeGrowth_settings";

const DEFAULT_SETTINGS = {
  theme: "dark",
  language: "en",

  compactMode: false,
  showCompletedGoals: true,
  dailyReminder: true,
  achievementAlerts: true,
  autoSave: true,
};

const AppSettingsContext = createContext(null);

export function AppSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return DEFAULT_SETTINGS;
      }

      const parsed = JSON.parse(saved);

      return {
        ...DEFAULT_SETTINGS,
        ...parsed,
      };
    } catch (error) {
      console.error(
        "Failed to load LIFE GROWTH settings:",
        error
      );

      return DEFAULT_SETTINGS;
    }
  });

  /*
   * SAVE SETTINGS
   */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error(
        "Failed to save LIFE GROWTH settings:",
        error
      );
    }
  }, [settings]);


  /*
   * APPLY THEME GLOBALLY
   */

  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute(
      "data-theme",
      settings.theme
    );

    root.classList.remove(
      "theme-dark",
      "theme-light"
    );

    root.classList.add(
      `theme-${settings.theme}`
    );

    document.body.classList.remove(
      "theme-dark",
      "theme-light"
    );

    document.body.classList.add(
      `theme-${settings.theme}`
    );
  }, [settings.theme]);


  /*
   * APPLY LANGUAGE TO HTML
   */

  useEffect(() => {
    const languageMap = {
      en: "en",
      om: "om",
      am: "am",
    };

    document.documentElement.lang =
      languageMap[settings.language] || "en";
  }, [settings.language]);


  /*
   * COMPACT MODE
   */

  useEffect(() => {
    document.documentElement.classList.toggle(
      "compact-mode",
      settings.compactMode
    );
  }, [settings.compactMode]);


  /*
   * UPDATE SETTING
   */

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };


  /*
   * THEME
   */

  const setTheme = (theme) => {
    updateSetting("theme", theme);
  };


  /*
   * LANGUAGE
   */

  const setLanguage = (language) => {
    if (!["en", "om", "am"].includes(language)) {
      return;
    }

    updateSetting("language", language);
  };


  /*
   * RESET
   */

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };


  const value = useMemo(
    () => ({
      settings,

      theme: settings.theme,

      language: settings.language,

      updateSetting,

      setTheme,

      setLanguage,

      resetSettings,
    }),
    [settings]
  );


  return (
    <AppSettingsContext.Provider
      value={value}
    >
      {children}
    </AppSettingsContext.Provider>
  );
}


export function useAppSettings() {
  const context = useContext(
    AppSettingsContext
  );

  if (!context) {
    throw new Error(
      "useAppSettings must be used inside AppSettingsProvider"
    );
  }

  return context;
}