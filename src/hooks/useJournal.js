import { useState } from "react";

const STORAGE_KEY = "lifeGrowth_journal";

function loadEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(
      "Failed to load journal entries:",
      error
    );

    return [];
  }
}

function saveEntriesToStorage(entries) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(entries)
  );
}

export function useJournal() {
  const [entries, setEntries] = useState(loadEntries);

  // =====================================================
  // ADD ENTRY
  // =====================================================

  const addEntry = ({
    title,
    content,
    mood,
  }) => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      return false;
    }

    const newEntry = {
      id: Date.now(),
      title: cleanTitle,
      content: cleanContent,
      mood: mood || "Good",
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    setEntries((currentEntries) => {
      const updatedEntries = [
        newEntry,
        ...currentEntries,
      ];

      saveEntriesToStorage(updatedEntries);

      return updatedEntries;
    });

    return true;
  };

  // =====================================================
  // UPDATE ENTRY
  // =====================================================

  const updateEntry = (entryId, updates) => {
    setEntries((currentEntries) => {
      const updatedEntries = currentEntries.map(
        (entry) =>
          entry.id === entryId
            ? {
                ...entry,
                ...updates,
                updatedAt:
                  new Date().toISOString(),
              }
            : entry
      );

      saveEntriesToStorage(updatedEntries);

      return updatedEntries;
    });
  };

  // =====================================================
  // DELETE ENTRY
  // =====================================================

  const deleteEntry = (entryId) => {
    setEntries((currentEntries) => {
      const updatedEntries =
        currentEntries.filter(
          (entry) => entry.id !== entryId
        );

      saveEntriesToStorage(updatedEntries);

      return updatedEntries;
    });
  };

  // =====================================================
  // CLEAR ALL
  // =====================================================

  const clearEntries = () => {
    setEntries([]);

    localStorage.removeItem(STORAGE_KEY);
  };

  // =====================================================
  // RETURN
  // =====================================================

  return {
    entries,
    addEntry,
    updateEntry,
    deleteEntry,
    clearEntries,
  };
}