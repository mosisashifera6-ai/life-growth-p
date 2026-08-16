import { useMemo, useState } from "react";

import "./Journal.css";

const STORAGE_KEY = "lifeGrowth_journal";

const MOODS = [
  {
    value: "Great",
    emoji: "😄",
  },
  {
    value: "Good",
    emoji: "🙂",
  },
  {
    value: "Okay",
    emoji: "😐",
  },
  {
    value: "Sad",
    emoji: "😔",
  },
  {
    value: "Bad",
    emoji: "😞",
  },
];

function Journal() {
  // =====================================================
  // LOAD JOURNALS FROM LOCAL STORAGE
  // =====================================================

  const [entries, setEntries] = useState(() => {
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
  });

  // =====================================================
  // FORM STATE
  // =====================================================

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("Good");

  // =====================================================
  // EDIT STATE
  // =====================================================

  const [editingId, setEditingId] = useState(null);

  // =====================================================
  // SEARCH
  // =====================================================

  const [search, setSearch] = useState("");

  // =====================================================
  // SAVE TO LOCAL STORAGE
  // =====================================================

  const saveEntries = (newEntries) => {
    setEntries(newEntries);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newEntries)
    );
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    setTitle("");
    setContent("");
    setMood("Good");
    setEditingId(null);
  };

  // =====================================================
  // ADD / UPDATE JOURNAL
  // =====================================================

  const handleSubmit = () => {
    const cleanTitle = title.trim();
    const cleanContent = content.trim();

    if (!cleanTitle || !cleanContent) {
      return;
    }

    // ===================================================
    // UPDATE EXISTING ENTRY
    // ===================================================

    if (editingId !== null) {
      const updatedEntries = entries.map((entry) =>
        entry.id === editingId
          ? {
              ...entry,
              title: cleanTitle,
              content: cleanContent,
              mood,
              updatedAt: new Date().toISOString(),
            }
          : entry
      );

      saveEntries(updatedEntries);
      resetForm();

      return;
    }

    // ===================================================
    // CREATE NEW ENTRY
    // ===================================================

    const newEntry = {
      id: Date.now(),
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

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (entry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setContent(entry.content);
    setMood(entry.mood || "Good");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = (entryId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this journal entry?"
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

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredEntries = useMemo(() => {
    const cleanSearch = search
      .trim()
      .toLowerCase();

    if (!cleanSearch) {
      return entries;
    }

    return entries.filter((entry) => {
      const titleMatch =
        entry.title
          ?.toLowerCase()
          .includes(cleanSearch);

      const contentMatch =
        entry.content
          ?.toLowerCase()
          .includes(cleanSearch);

      const moodMatch =
        entry.mood
          ?.toLowerCase()
          .includes(cleanSearch);

      return (
        titleMatch ||
        contentMatch ||
        moodMatch
      );
    });
  }, [entries, search]);

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalEntries = entries.length;

  const currentMood =
    entries.length > 0
      ? entries[0].mood
      : "None";

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleDateString(
      undefined,
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  // =====================================================
  // GET MOOD EMOJI
  // =====================================================

  const getMoodEmoji = (moodValue) => {
    const foundMood = MOODS.find(
      (item) =>
        item.value === moodValue
    );

    return foundMood
      ? foundMood.emoji
      : "🙂";
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="page journal-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="page-header">

        <p className="eyebrow">
          GROW
        </p>

        <h1>
          Journal
        </h1>

        <p className="dashboard-subtitle">
          Reflect on your thoughts, experiences,
          and growth.
        </p>

      </div>


      {/* =================================================
          STATISTICS
          ================================================= */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <span>
            Total Entries
          </span>

          <h2>
            {totalEntries}
          </h2>

          <p>
            Journal entries created
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Latest Mood
          </span>

          <h2>
            {currentMood === "None"
              ? "—"
              : `${getMoodEmoji(currentMood)} ${currentMood}`}
          </h2>

          <p>
            From your latest entry
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Reflection
          </span>

          <h2>
            {totalEntries > 0
              ? "Active"
              : "Start"}
          </h2>

          <p>
            Your personal reflection space
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Entries Found
          </span>

          <h2>
            {filteredEntries.length}
          </h2>

          <p>
            Matching your search
          </p>

        </div>

      </div>


      {/* =================================================
          JOURNAL FORM
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {editingId !== null
                ? "EDIT ENTRY"
                : "NEW ENTRY"}
            </p>

            <h2>
              {editingId !== null
                ? "Edit your journal"
                : "Write today's reflection"}
            </h2>

          </div>

        </div>


        <div className="journal-form">

          {/* TITLE */}

          <div className="form-group">

            <label>
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="What is on your mind?"
            />

          </div>


          {/* MOOD */}

          <div className="form-group">

            <label>
              How are you feeling?
            </label>

            <div className="mood-selector">

              {MOODS.map((item) => (

                <button
                  key={item.value}
                  type="button"
                  className={
                    mood === item.value
                      ? "mood-button active"
                      : "mood-button"
                  }
                  onClick={() =>
                    setMood(item.value)
                  }
                >
                  <span>
                    {item.emoji}
                  </span>

                  <span>
                    {item.value}
                  </span>
                </button>

              ))}

            </div>

          </div>


          {/* CONTENT */}

          <div className="form-group">

            <label>
              Reflection
            </label>

            <textarea
              value={content}
              onChange={(event) =>
                setContent(event.target.value)
              }
              placeholder="Write about your day, thoughts, lessons, gratitude, challenges..."
              rows="8"
            />

          </div>


          {/* ACTIONS */}

          <div className="journal-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update Entry"
                : "+ Save Entry"}
            </button>


            {editingId !== null && (

              <button
                type="button"
                className="secondary-button"
                onClick={resetForm}
              >
                Cancel
              </button>

            )}

          </div>

        </div>

      </div>


      {/* =================================================
          SEARCH
          ================================================= */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              YOUR JOURNAL
            </p>

            <h2>
              Past Reflections
            </h2>

          </div>

          <span>
            {filteredEntries.length}
          </span>

        </div>


        <div className="journal-search">

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search your journal..."
          />

        </div>


        {/* =================================================
            EMPTY STATE
            ================================================= */}

        {filteredEntries.length === 0 ? (

          <div className="empty-state">

            <h3>
              {entries.length === 0
                ? "Your journal is empty"
                : "No entries found"}
            </h3>

            <p>
              {entries.length === 0
                ? "Write your first reflection above."
                : "Try a different search term."}
            </p>

          </div>

        ) : (

          <div className="journal-list">

            {filteredEntries.map((entry) => (

              <article
                className="journal-entry"
                key={entry.id}
              >

                {/* ENTRY HEADER */}

                <div className="journal-entry-header">

                  <div>

                    <div className="journal-entry-title-row">

                      <span className="journal-mood">
                        {getMoodEmoji(
                          entry.mood
                        )}
                      </span>

                      <h3>
                        {entry.title}
                      </h3>

                    </div>


                    <div className="journal-entry-meta">

                      <span>
                        {formatDate(
                          entry.createdAt
                        )}
                      </span>

                      <span>
                        {entry.mood}
                      </span>

                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="journal-entry-actions">

                    <button
                      type="button"
                      className="edit-button"
                      onClick={() =>
                        handleEdit(entry)
                      }
                    >
                      Edit
                    </button>


                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDelete(entry.id)
                      }
                    >
                      ×
                    </button>

                  </div>

                </div>


                {/* CONTENT */}

                <div className="journal-entry-content">

                  <p>
                    {entry.content}
                  </p>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>


      {/* =================================================
          SUMMARY
          ================================================= */}

      <div className="dashboard-card">

        <p className="eyebrow">
          JOURNAL SUMMARY
        </p>

        <h2>
          {totalEntries === 0
            ? "Start documenting your journey."
            : totalEntries === 1
            ? "You've started your reflection journey. Keep going."
            : "Keep reflecting. Your past can teach your future."}
        </h2>

        <p>
          {totalEntries}{" "}
          {totalEntries === 1
            ? "journal entry"
            : "journal entries"}{" "}
          saved locally on this device.
        </p>

      </div>

    </div>
  );
}

export default Journal;