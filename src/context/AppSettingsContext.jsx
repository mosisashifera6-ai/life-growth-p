import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/* =========================================================
   CONSTANTS
   ========================================================= */

const STORAGE_KEY = "lifeGrowth_appSettings";

/* =========================================================
   DEFAULT SETTINGS
   ========================================================= */

const DEFAULT_SETTINGS = {
  language: "en",
  theme: "dark",

  compactMode: false,

  showCompletedGoals: true,
  autoSave: true,

  dailyReminder: false,
  achievementAlerts: true,
};

/* =========================================================
   CONTEXT
   ========================================================= */

const AppSettingsContext =
  createContext(null);

/* =========================================================
   SAFE STORAGE READ
   ========================================================= */

const readSettings = () => {
  try {
    const saved =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (!saved) {
      return DEFAULT_SETTINGS;
    }

    const parsed =
      JSON.parse(saved);

    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed)
    ) {
      return DEFAULT_SETTINGS;
    }

    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
    };
  } catch (error) {
    console.warn(
      "Could not read application settings:",
      error
    );

    return DEFAULT_SETTINGS;
  }
};

/* =========================================================
   PROVIDER
   ========================================================= */

export function AppSettingsProvider({
  children,
}) {
  const [settings, setSettings] =
    useState(readSettings);

  /* =======================================================
     SAVE SETTINGS
     ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.warn(
        "Could not save application settings:",
        error
      );
    }
  }, [settings]);

  /* =======================================================
     APPLY THEME
     ======================================================= */

  useEffect(() => {
    const theme =
      settings.theme === "light"
        ? "light"
        : "dark";

    document.documentElement.dataset.theme =
      theme;

    document.documentElement.classList.toggle(
      "light-theme",
      theme === "light"
    );

    document.documentElement.classList.toggle(
      "dark-theme",
      theme === "dark"
    );

    document.body.dataset.theme =
      theme;
  }, [settings.theme]);

  /* =======================================================
     APPLY COMPACT MODE
     ======================================================= */

  useEffect(() => {
    document.documentElement.classList.toggle(
      "compact-mode",
      Boolean(settings.compactMode)
    );
  }, [settings.compactMode]);

  /* =======================================================
     UPDATE ONE SETTING
     ======================================================= */

  const updateSetting = (
    key,
    value
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  /* =======================================================
     UPDATE MULTIPLE SETTINGS
     ======================================================= */

  const updateSettings = (
    updates
  ) => {
    if (
      !updates ||
      typeof updates !== "object" ||
      Array.isArray(updates)
    ) {
      return;
    }

    setSettings((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  /* =======================================================
     RESET SETTINGS
     ======================================================= */

  const resetSettings = () => {
    setSettings({
      ...DEFAULT_SETTINGS,
    });
  };

  /* =======================================================
     VALUE
     ======================================================= */

  const value = useMemo(
    () => ({
      settings,

      updateSetting,

      updateSettings,

      resetSettings,

      DEFAULT_SETTINGS,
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

/* =========================================================
   HOOK
   ========================================================= */

export function useAppSettings() {
  const context =
    useContext(
      AppSettingsContext
    );

  if (!context) {
    throw new Error(
      "useAppSettings must be used inside AppSettingsProvider"
    );
  }

  return context;
}

export default AppSettingsContext;