import { useMemo, useState } from "react";

import "./Journal.css";
import { useLanguage } from "../context/LanguageContext";

const STORAGE_KEY = "lifeGrowth_journal";

/* =========================================================
   MOODS
   ========================================================= */

const MOODS = [
  {
    value: "Great",
    emoji: "😄",
    key: "journal.moods.great",
    fallback: "Great",
  },
  {
    value: "Good",
    emoji: "🙂",
    key: "journal.moods.good",
    fallback: "Good",
  },
  {
    value: "Okay",
    emoji: "😐",
    key: "journal.moods.okay",
    fallback: "Okay",
  },
  {
    value: "Sad",
    emoji: "😔",
    key: "journal.moods.sad",
    fallback: "Sad",
  },
  {
    value: "Bad",
    emoji: "😞",
    key: "journal.moods.bad",
    fallback: "Bad",
  },
];

/* =========================================================
   JOURNAL
   ========================================================= */

function Journal() {
  const { t } = useLanguage();

  /* =======================================================
     TRANSLATION HELPER
     ======================================================= */

  const translate = (key, fallback = "") => {
    try {
      const result = t(key);

      if (!result || result === key) {
        return fallback;
      }

      return result;
    } catch {
      return fallback;
    }
  };

  /* =======================================================
     LOAD ENTRIES
     ======================================================= */

  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Failed to load journal entries:", error);
      return [];
    }
  });

  /* =======================================================
     FORM
     ======================================================= */

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("Good");

  /* =======================================================
     EDIT
     ======================================================= */

  const [editingId, setEditingId] = useState(null);

  /* =======================================================
     SEARCH
     ======================================================= */

  const [search, setSearch] = useState("");

  /* =======================================================
     SAVE
     ======================================================= */

  const saveEntries = (newEntries) => {
    setEntries(newEntries);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newEntries)
      );
    } catch (error) {
      console.error("Failed to save journal entries:", error);
    }
  };

  /* =======================================================
     RESET FORM
     ======================================================= */

  const resetForm = () => {
    setTitle("");
    setContent("");
    setMood("Good");
    setEditingId(null);
  };

  /* =======================================================
     MOOD
     ======================================================= */

  const getMoodObject = (moodValue) => {
    return (
      MOODS.find((item) => item.value === moodValue) ||
      MOODS.find((item) => item.value === "Good")
    );
  };

  const getMoodLabel = (moodValue) => {
    const moodObject = getMoodObject(moodValue);

    return translate(
      moodObject.key,
      moodObject.fallback
    );
  };

  const getMoodEmoji = (moodValue) => {
    return getMoodObject(moodValue)?.emoji || "🙂";
  };

  /* =======================================================
     DATE FORMAT
     ======================================================= */

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    try {
      return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(new Date(date));
    } catch {
      return "";
    }
  };

  /* =======================================================
     SUBMIT
     ======================================================= */

  const handleSubmit = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      return;
    }

    /* UPDATE */

    if (editingId !== null) {
      const updatedEntries = entries.map((entry) => {
        if (entry.id !== editingId) {
          return entry;
        }

        return {
          ...entry,
          title: cleanTitle,
          content: cleanContent,
          mood,
          updatedAt: new Date().toISOString(),
        };
      });

      saveEntries(updatedEntries);
      resetForm();

      return;
    }

    /* CREATE */

    const newEntry = {
      id:
        typeof crypto !== "undefined" &&
        crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now(),

      title: cleanTitle,
      content: cleanContent,
      mood,

      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    saveEntries([
      newEntry,
      ...entries,
    ]);

    resetForm();
  };

  /* =======================================================
     EDIT
     ======================================================= */

  const handleEdit = (entry) => {
    setEditingId(entry.id);
    setTitle(entry.title || "");
    setContent(entry.content || "");
    setMood(entry.mood || "Good");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     DELETE
     ======================================================= */

  const handleDelete = (entryId) => {
    const confirmed = window.confirm(
      translate(
        "journal.deleteConfirm",
        "Are you sure you want to delete this journal entry?"
      )
    );

    if (!confirmed) {
      return;
    }

    const updatedEntries = entries.filter(
      (entry) => entry.id !== entryId
    );

    saveEntries(updatedEntries);

    if (editingId === entryId) {
      resetForm();
    }
  };

  /* =======================================================
     SEARCH
     ======================================================= */

  const filteredEntries = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return entries;
    }

    return entries.filter((entry) => {
      const titleMatch = String(entry.title || "")
        .toLowerCase()
        .includes(query);

      const contentMatch = String(entry.content || "")
        .toLowerCase()
        .includes(query);

      const moodMatch = String(entry.mood || "")
        .toLowerCase()
        .includes(query);

      const translatedMoodMatch = getMoodLabel(entry.mood)
        .toLowerCase()
        .includes(query);

      return (
        titleMatch ||
        contentMatch ||
        moodMatch ||
        translatedMoodMatch
      );
    });
  }, [entries, search]);

  /* =======================================================
     STATISTICS
     ======================================================= */

  const totalEntries = entries.length;

  const latestMood =
    entries.length > 0
      ? entries[0]?.mood || "Good"
      : null;

  const hasEntries = totalEntries > 0;

  /* =======================================================
     FORM CHARACTER COUNT
     ======================================================= */

  const contentLength = content.length;

  /* =======================================================
     UI
     ======================================================= */

  return (
    <div className="page journal-page">

      {/* ===================================================
          HERO
          =================================================== */}

      <section className="journal-hero">

        <div className="journal-hero-content">

          <div className="journal-hero-icon">
            📖
          </div>

          <div>

            <div className="journal-eyebrow">
              <span className="journal-eyebrow-dot" />

              {translate(
                "journal.kicker",
                "PERSONAL REFLECTION"
              )}
            </div>

            <h1>
              {translate(
                "journal.title",
                "Journal"
              )}
            </h1>

            <p>
              {translate(
                "journal.subtitle",
                "A quiet space to reflect, learn, and grow."
              )}
            </p>

          </div>

        </div>

        <div className="journal-hero-decoration">
          <span />
          <span />
          <span />
        </div>

      </section>


      {/* ===================================================
          STATS
          =================================================== */}

      <section
        className="journal-stats"
        aria-label={translate(
          "journal.stats.ariaLabel",
          "Journal statistics"
        )}
      >

        {/* TOTAL */}

        <div className="journal-stat-card">

          <div className="journal-stat-icon">
            📝
          </div>

          <div className="journal-stat-content">

            <span>
              {translate(
                "journal.stats.totalEntries",
                "Total Entries"
              )}
            </span>

            <strong>
              {totalEntries}
            </strong>

            <small>
              {translate(
                "journal.stats.entriesCreated",
                "Entries created"
              )}
            </small>

          </div>

        </div>


        {/* LATEST MOOD */}

        <div className="journal-stat-card">

          <div className="journal-stat-icon mood-stat-icon">
            {latestMood
              ? getMoodEmoji(latestMood)
              : "🙂"}
          </div>

          <div className="journal-stat-content">

            <span>
              {translate(
                "journal.stats.latestMood",
                "Latest Mood"
              )}
            </span>

            <strong className="journal-stat-mood">
              {latestMood
                ? getMoodLabel(latestMood)
                : "—"}
            </strong>

            <small>
              {translate(
                "journal.stats.latestMoodDescription",
                "From your latest entry"
              )}
            </small>

          </div>

        </div>


        {/* REFLECTION */}

        <div className="journal-stat-card">

          <div className="journal-stat-icon">
            ✨
          </div>

          <div className="journal-stat-content">

            <span>
              {translate(
                "journal.stats.reflection",
                "Reflection"
              )}
            </span>

            <strong>
              {hasEntries
                ? translate(
                    "journal.stats.active",
                    "Active"
                  )
                : translate(
                    "journal.stats.start",
                    "Start"
                  )}
            </strong>

            <small>
              {translate(
                "journal.stats.reflectionDescription",
                "Your personal space"
              )}
            </small>

          </div>

        </div>


        {/* SEARCH RESULTS */}

        <div className="journal-stat-card">

          <div className="journal-stat-icon">
            🔎
          </div>

          <div className="journal-stat-content">

            <span>
              {translate(
                "journal.stats.entriesFound",
                "Entries Found"
              )}
            </span>

            <strong>
              {filteredEntries.length}
            </strong>

            <small>
              {translate(
                "journal.stats.searchResults",
                "Matching your search"
              )}
            </small>

          </div>

        </div>

      </section>


      {/* ===================================================
          EDITOR
          =================================================== */}

      <section className="journal-editor-card">

        <div className="journal-section-heading">

          <div>

            <div className="journal-section-label">
              <span />
              {editingId !== null
                ? translate(
                    "journal.editEntry",
                    "EDIT ENTRY"
                  )
                : translate(
                    "journal.newEntry",
                    "NEW ENTRY"
                  )}
            </div>

            <h2>
              {editingId !== null
                ? translate(
                    "journal.editTitle",
                    "Edit your reflection"
                  )
                : translate(
                    "journal.writeToday",
                    "Write today's reflection"
                  )}
            </h2>

            <p>
              {editingId !== null
                ? translate(
                    "journal.editDescription",
                    "Update your thoughts and save your changes."
                  )
                : translate(
                    "journal.writeDescription",
                    "Capture what happened, what you learned, and what matters to you."
                  )}
            </p>

          </div>

          <div className="journal-editor-badge">
            ✦
          </div>

        </div>


        <div className="journal-form">

          {/* TITLE */}

          <div className="journal-form-group">

            <label htmlFor="journal-title">
              {translate(
                "journal.form.title",
                "Title"
              )}
            </label>

            <input
              id="journal-title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder={translate(
                "journal.form.titlePlaceholder",
                "Give this reflection a meaningful title..."
              )}
              autoComplete="off"
              maxLength={120}
            />

            <div className="journal-input-hint">
              {title.length}/120
            </div>

          </div>


          {/* MOOD */}

          <div className="journal-form-group">

            <label>
              {translate(
                "journal.form.moodQuestion",
                "How are you feeling?"
              )}
            </label>

            <div className="journal-mood-grid">

              {MOODS.map((item) => {

                const isActive =
                  mood === item.value;

                return (
                  <button
                    key={item.value}
                    type="button"
                    className={
                      isActive
                        ? "journal-mood-button active"
                        : "journal-mood-button"
                    }
                    onClick={() =>
                      setMood(item.value)
                    }
                    aria-pressed={isActive}
                  >

                    <span className="journal-mood-emoji">
                      {item.emoji}
                    </span>

                    <span className="journal-mood-name">
                      {translate(
                        item.key,
                        item.fallback
                      )}
                    </span>

                    {isActive && (
                      <span className="journal-mood-check">
                        ✓
                      </span>
                    )}

                  </button>
                );
              })}

            </div>

          </div>


          {/* CONTENT */}

          <div className="journal-form-group">

            <div className="journal-label-row">

              <label htmlFor="journal-content">
                {translate(
                  "journal.form.reflection",
                  "Reflection"
                )}
              </label>

              <span>
                {contentLength}{" "}
                {translate(
                  "journal.form.characters",
                  "characters"
                )}
              </span>

            </div>

            <textarea
              id="journal-content"
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
              placeholder={translate(
                "journal.form.reflectionPlaceholder",
                "Write about your day, thoughts, lessons, gratitude, challenges, or anything you want to remember..."
              )}
              rows={9}
            />

          </div>


          {/* ACTIONS */}

          <div className="journal-form-actions">

            <button
              type="button"
              className="journal-primary-button"
              onClick={handleSubmit}
              disabled={
                !title.trim() ||
                !content.trim()
              }
            >

              <span>
                {editingId !== null
                  ? "✓"
                  : "+"}
              </span>

              {editingId !== null
                ? translate(
                    "journal.actions.update",
                    "Update Entry"
                  )
                : translate(
                    "journal.actions.save",
                    "Save Entry"
                  )}

            </button>


            {editingId !== null && (
              <button
                type="button"
                className="journal-secondary-button"
                onClick={resetForm}
              >
                {translate(
                  "common.cancel",
                  "Cancel"
                )}
              </button>
            )}

          </div>

        </div>

      </section>


      {/* ===================================================
          ENTRIES
          =================================================== */}

      <section className="journal-entries-card">

        <div className="journal-section-heading entries-heading">

          <div>

            <div className="journal-section-label">
              <span />
              {translate(
                "journal.yourJournal",
                "YOUR JOURNAL"
              )}
            </div>

            <h2>
              {translate(
                "journal.pastReflections",
                "Past Reflections"
              )}
            </h2>

          </div>

          <div className="journal-entry-count">
            {filteredEntries.length}
          </div>

        </div>


        {/* SEARCH */}

        <div className="journal-search-wrapper">

          <span className="journal-search-icon">
            🔎
          </span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder={translate(
              "journal.searchPlaceholder",
              "Search your journal..."
            )}
            aria-label={translate(
              "journal.searchPlaceholder",
              "Search your journal..."
            )}
          />

          {search && (
            <button
              type="button"
              className="journal-search-clear"
              onClick={() => setSearch("")}
              aria-label={translate(
                "journal.clearSearch",
                "Clear search"
              )}
            >
              ×
            </button>
          )}

        </div>


        {/* EMPTY */}

        {filteredEntries.length === 0 ? (

          <div className="journal-empty-state">

            <div className="journal-empty-icon">
              {entries.length === 0
                ? "📖"
                : "🔎"}
            </div>

            <h3>
              {entries.length === 0
                ? translate(
                    "journal.empty.title",
                    "Your journal is empty"
                  )
                : translate(
                    "journal.empty.noResults",
                    "No entries found"
                  )}
            </h3>

            <p>
              {entries.length === 0
                ? translate(
                    "journal.empty.start",
                    "Write your first reflection above and begin documenting your journey."
                  )
                : translate(
                    "journal.empty.searchAgain",
                    "Try a different search term."
                  )}
            </p>

          </div>

        ) : (

          <div className="journal-list">

            {filteredEntries.map((entry) => (

              <article
                className="journal-entry"
                key={entry.id}
              >

                {/* ENTRY TOP */}

                <div className="journal-entry-top">

                  <div className="journal-entry-main">

                    <div className="journal-entry-title-row">

                      <div
                        className="journal-entry-mood"
                        aria-label={getMoodLabel(
                          entry.mood
                        )}
                      >
                        {getMoodEmoji(entry.mood)}
                      </div>

                      <div>

                        <h3>
                          {entry.title}
                        </h3>

                        <div className="journal-entry-meta">

                          <span>
                            📅{" "}
                            {formatDate(
                              entry.createdAt
                            )}
                          </span>

                          <span className="journal-meta-dot">
                            •
                          </span>

                          <span>
                            {getMoodLabel(
                              entry.mood
                            )}
                          </span>

                        </div>

                      </div>

                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="journal-entry-actions">

                    <button
                      type="button"
                      className="journal-edit-button"
                      onClick={() =>
                        handleEdit(entry)
                      }
                    >
                      ✎{" "}
                      {translate(
                        "common.edit",
                        "Edit"
                      )}
                    </button>

                    <button
                      type="button"
                      className="journal-delete-button"
                      onClick={() =>
                        handleDelete(entry.id)
                      }
                      aria-label={translate(
                        "common.delete",
                        "Delete"
                      )}
                      title={translate(
                        "common.delete",
                        "Delete"
                      )}
                    >
                      🗑
                    </button>

                  </div>

                </div>


                {/* CONTENT */}

                <div className="journal-entry-content">

                  <p>
                    {entry.content}
                  </p>

                </div>


                {/* UPDATED */}

                {entry.updatedAt && (
                  <div className="journal-entry-footer">

                    <span>
                      ↻{" "}
                      {translate(
                        "journal.updated",
                        "Updated"
                      )}{" "}
                      {formatDate(
                        entry.updatedAt
                      )}
                    </span>

                  </div>
                )}

              </article>

            ))}

          </div>

        )}

      </section>


      {/* ===================================================
          SUMMARY
          =================================================== */}

      <section className="journal-summary-card">

        <div className="journal-summary-icon">
          🌱
        </div>

        <div>

          <div className="journal-section-label">
            <span />
            {translate(
              "journal.summary.kicker",
              "JOURNAL SUMMARY"
            )}
          </div>

          <h2>
            {totalEntries === 0
              ? translate(
                  "journal.summary.emptyTitle",
                  "Start documenting your journey."
                )
              : totalEntries === 1
              ? translate(
                  "journal.summary.oneTitle",
                  "You've started your reflection journey. Keep going."
                )
              : translate(
                  "journal.summary.manyTitle",
                  "Keep reflecting. Your past can teach your future."
                )}
          </h2>

          <p>
            {totalEntries}{" "}
            {totalEntries === 1
              ? translate(
                  "journal.summary.oneEntry",
                  "journal entry"
                )
              : translate(
                  "journal.summary.manyEntries",
                  "journal entries"
                )}{" "}
            {translate(
              "journal.summary.savedLocally",
              "saved locally on this device."
            )}
          </p>

        </div>

      </section>

    </div>
  );
}

export default Journal;