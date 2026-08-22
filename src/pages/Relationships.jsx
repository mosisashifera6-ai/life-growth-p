import { useMemo, useState } from "react";

import "./Relationships.css";
import { useLanguage } from "../context/LanguageContext";

const STORAGE_KEY = "lifeGrowth_relationships";

/* =========================================================
   RELATIONSHIP TYPES
   ========================================================= */

const RELATIONSHIP_TYPES = [
  {
    value: "Family",
    key: "relationships.types.family",
    fallback: "Family",
    emoji: "👨‍👩‍👧‍👦",
  },
  {
    value: "Friend",
    key: "relationships.types.friend",
    fallback: "Friend",
    emoji: "🤝",
  },
  {
    value: "Partner",
    key: "relationships.types.partner",
    fallback: "Partner",
    emoji: "❤️",
  },
  {
    value: "Mentor",
    key: "relationships.types.mentor",
    fallback: "Mentor",
    emoji: "🧭",
  },
  {
    value: "Colleague",
    key: "relationships.types.colleague",
    fallback: "Colleague",
    emoji: "💼",
  },
  {
    value: "Other",
    key: "relationships.types.other",
    fallback: "Other",
    emoji: "👤",
  },
];

/* =========================================================
   COMPONENT
   ========================================================= */

function Relationships() {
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
     LOAD RELATIONSHIPS
     ======================================================= */

  const [relationships, setRelationships] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (!saved) {
        return [];
      }

      const parsed = JSON.parse(saved);

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error(
        "Failed to load relationships:",
        error
      );

      return [];
    }
  });

  /* =======================================================
     FORM STATE
     ======================================================= */

  const [name, setName] = useState("");
  const [type, setType] = useState("Family");
  const [notes, setNotes] = useState("");

  /* =======================================================
     EDIT STATE
     ======================================================= */

  const [editingId, setEditingId] = useState(null);

  /* =======================================================
     SEARCH
     ======================================================= */

  const [search, setSearch] = useState("");

  /* =======================================================
     SAVE
     ======================================================= */

  const saveRelationships = (newRelationships) => {
    setRelationships(newRelationships);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newRelationships)
      );
    } catch (error) {
      console.error(
        "Failed to save relationships:",
        error
      );
    }
  };

  /* =======================================================
     RESET
     ======================================================= */

  const resetForm = () => {
    setName("");
    setType("Family");
    setNotes("");
    setEditingId(null);
  };

  /* =======================================================
     TYPE HELPERS
     ======================================================= */

  const getTypeObject = (typeValue) => {
    return (
      RELATIONSHIP_TYPES.find(
        (item) => item.value === typeValue
      ) || RELATIONSHIP_TYPES[0]
    );
  };

  const getTypeLabel = (typeValue) => {
    const typeObject = getTypeObject(typeValue);

    return translate(
      typeObject.key,
      typeObject.fallback
    );
  };

  const getTypeEmoji = (typeValue) => {
    return getTypeObject(typeValue)?.emoji || "👤";
  };

  /* =======================================================
     INITIAL
     ======================================================= */

  const getInitial = (personName) => {
    if (!personName) {
      return "?";
    }

    return personName
      .trim()
      .charAt(0)
      .toUpperCase();
  };

  /* =======================================================
     SUBMIT
     ======================================================= */

  const handleSubmit = () => {
    const cleanName = name.trim();
    const cleanNotes = notes.trim();

    if (!cleanName) {
      return;
    }

    /* UPDATE */

    if (editingId !== null) {
      const updatedRelationships =
        relationships.map((person) =>
          person.id === editingId
            ? {
                ...person,
                name: cleanName,
                type,
                notes: cleanNotes,
                updatedAt:
                  new Date().toISOString(),
              }
            : person
        );

      saveRelationships(updatedRelationships);
      resetForm();

      return;
    }

    /* CREATE */

    const newRelationship = {
      id:
        typeof crypto !== "undefined" &&
        crypto.randomUUID
          ? crypto.randomUUID()
          : Date.now(),

      name: cleanName,
      type,
      notes: cleanNotes,

      createdAt:
        new Date().toISOString(),

      updatedAt: null,
    };

    saveRelationships([
      newRelationship,
      ...relationships,
    ]);

    resetForm();
  };

  /* =======================================================
     EDIT
     ======================================================= */

  const handleEdit = (person) => {
    setEditingId(person.id);
    setName(person.name || "");
    setType(person.type || "Family");
    setNotes(person.notes || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /* =======================================================
     DELETE
     ======================================================= */

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      translate(
        "relationships.deleteConfirm",
        "Are you sure you want to delete this relationship?"
      )
    );

    if (!confirmed) {
      return;
    }

    const updatedRelationships =
      relationships.filter(
        (person) => person.id !== id
      );

    saveRelationships(updatedRelationships);

    if (editingId === id) {
      resetForm();
    }
  };

  /* =======================================================
     SEARCH
     ======================================================= */

  const filteredRelationships = useMemo(() => {
    const cleanSearch = search
      .trim()
      .toLowerCase();

    if (!cleanSearch) {
      return relationships;
    }

    return relationships.filter((person) => {
      const nameMatch = String(
        person.name || ""
      )
        .toLowerCase()
        .includes(cleanSearch);

      const typeMatch = String(
        person.type || ""
      )
        .toLowerCase()
        .includes(cleanSearch);

      const translatedTypeMatch =
        getTypeLabel(person.type)
          .toLowerCase()
          .includes(cleanSearch);

      const notesMatch = String(
        person.notes || ""
      )
        .toLowerCase()
        .includes(cleanSearch);

      return (
        nameMatch ||
        typeMatch ||
        translatedTypeMatch ||
        notesMatch
      );
    });
  }, [relationships, search]);

  /* =======================================================
     STATISTICS
     ======================================================= */

  const totalRelationships =
    relationships.length;

  const familyCount =
    relationships.filter(
      (person) =>
        person.type === "Family"
    ).length;

  const friendsCount =
    relationships.filter(
      (person) =>
        person.type === "Friend"
    ).length;

  const mentorsCount =
    relationships.filter(
      (person) =>
        person.type === "Mentor"
    ).length;

  /* =======================================================
     UI
     ======================================================= */

  return (
    <div className="page relationships-page">

      {/* ===================================================
          HERO
          =================================================== */}

      <section className="relationships-hero">

        <div className="relationships-hero-content">

          <div className="relationships-hero-icon">
            🤝
          </div>

          <div>

            <div className="relationships-eyebrow">

              <span className="relationships-eyebrow-dot" />

              {translate(
                "relationships.kicker",
                "CONNECTION & GROWTH"
              )}

            </div>

            <h1>
              {translate(
                "relationships.title",
                "Relationships"
              )}
            </h1>

            <p>
              {translate(
                "relationships.subtitle",
                "Build meaningful relationships and stay connected with the people who matter."
              )}
            </p>

          </div>

        </div>

        <div className="relationships-hero-decoration">
          <span />
          <span />
          <span />
        </div>

      </section>


      {/* ===================================================
          STATISTICS
          =================================================== */}

      <section
        className="relationships-stats"
        aria-label={translate(
          "relationships.stats.ariaLabel",
          "Relationship statistics"
        )}
      >

        {/* TOTAL */}

        <div className="relationship-stat-card">

          <div className="relationship-stat-icon">
            👥
          </div>

          <div className="relationship-stat-content">

            <span>
              {translate(
                "relationships.stats.total",
                "Total People"
              )}
            </span>

            <strong>
              {totalRelationships}
            </strong>

            <small>
              {translate(
                "relationships.stats.totalDescription",
                "People in your network"
              )}
            </small>

          </div>

        </div>


        {/* FAMILY */}

        <div className="relationship-stat-card">

          <div className="relationship-stat-icon family-icon">
            👨‍👩‍👧‍👦
          </div>

          <div className="relationship-stat-content">

            <span>
              {translate(
                "relationships.stats.family",
                "Family"
              )}
            </span>

            <strong>
              {familyCount}
            </strong>

            <small>
              {translate(
                "relationships.stats.familyDescription",
                "Family relationships"
              )}
            </small>

          </div>

        </div>


        {/* FRIENDS */}

        <div className="relationship-stat-card">

          <div className="relationship-stat-icon friend-icon">
            🤝
          </div>

          <div className="relationship-stat-content">

            <span>
              {translate(
                "relationships.stats.friends",
                "Friends"
              )}
            </span>

            <strong>
              {friendsCount}
            </strong>

            <small>
              {translate(
                "relationships.stats.friendsDescription",
                "Friends in your life"
              )}
            </small>

          </div>

        </div>


        {/* MENTORS */}

        <div className="relationship-stat-card">

          <div className="relationship-stat-icon mentor-icon">
            🧭
          </div>

          <div className="relationship-stat-content">

            <span>
              {translate(
                "relationships.stats.mentors",
                "Mentors"
              )}
            </span>

            <strong>
              {mentorsCount}
            </strong>

            <small>
              {translate(
                "relationships.stats.mentorsDescription",
                "Mentors and guides"
              )}
            </small>

          </div>

        </div>

      </section>


      {/* ===================================================
          FORM
          =================================================== */}

      <section className="relationships-editor-card">

        <div className="relationships-section-heading">

          <div>

            <div className="relationships-section-label">

              <span />

              {editingId !== null
                ? translate(
                    "relationships.editRelationship",
                    "EDIT RELATIONSHIP"
                  )
                : translate(
                    "relationships.newRelationship",
                    "NEW RELATIONSHIP"
                  )}

            </div>

            <h2>
              {editingId !== null
                ? translate(
                    "relationships.editTitle",
                    "Edit relationship"
                  )
                : translate(
                    "relationships.addTitle",
                    "Add someone important"
                  )}
            </h2>

            <p>
              {editingId !== null
                ? translate(
                    "relationships.editDescription",
                    "Update this person's information and save your changes."
                  )
                : translate(
                    "relationships.addDescription",
                    "Keep track of the people who support, inspire, and matter to you."
                  )}
            </p>

          </div>

          <div className="relationships-editor-badge">
            ✦
          </div>

        </div>


        <div className="relationship-form">

          {/* NAME */}

          <div className="relationship-form-group">

            <label htmlFor="relationship-name">
              {translate(
                "relationships.form.name",
                "Name"
              )}
            </label>

            <input
              id="relationship-name"
              type="text"
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value
                )
              }
              placeholder={translate(
                "relationships.form.namePlaceholder",
                "Example: John"
              )}
              autoComplete="off"
              maxLength={100}
            />

          </div>


          {/* RELATIONSHIP TYPE */}

          <div className="relationship-form-group">

            <label htmlFor="relationship-type">
              {translate(
                "relationships.form.type",
                "Relationship"
              )}
            </label>

            <div className="relationship-select-wrapper">

              <span className="relationship-select-icon">
                {getTypeEmoji(type)}
              </span>

              <select
                id="relationship-type"
                value={type}
                onChange={(event) =>
                  setType(
                    event.target.value
                  )
                }
              >

                {RELATIONSHIP_TYPES.map(
                  (relationshipType) => (
                    <option
                      key={
                        relationshipType.value
                      }
                      value={
                        relationshipType.value
                      }
                    >
                      {relationshipType.emoji}{" "}
                      {translate(
                        relationshipType.key,
                        relationshipType.fallback
                      )}
                    </option>
                  )
                )}

              </select>

            </div>

          </div>


          {/* NOTES */}

          <div className="relationship-form-group">

            <div className="relationship-label-row">

              <label htmlFor="relationship-notes">
                {translate(
                  "relationships.form.notes",
                  "Notes"
                )}
              </label>

              <span>
                {notes.length}/500
              </span>

            </div>

            <textarea
              id="relationship-notes"
              value={notes}
              onChange={(event) =>
                setNotes(
                  event.target.value
                )
              }
              placeholder={translate(
                "relationships.form.notesPlaceholder",
                "Important things to remember about this person..."
              )}
              rows={5}
              maxLength={500}
            />

          </div>


          {/* ACTIONS */}

          <div className="relationship-form-actions">

            <button
              type="button"
              className="relationship-primary-button"
              onClick={handleSubmit}
              disabled={!name.trim()}
            >

              <span>
                {editingId !== null
                  ? "✓"
                  : "+"}
              </span>

              {editingId !== null
                ? translate(
                    "relationships.actions.update",
                    "Update Relationship"
                  )
                : translate(
                    "relationships.actions.add",
                    "Add Relationship"
                  )}

            </button>


            {editingId !== null && (
              <button
                type="button"
                className="relationship-secondary-button"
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
          PEOPLE LIST
          =================================================== */}

      <section className="relationships-list-card">

        <div className="relationships-section-heading people-heading">

          <div>

            <div className="relationships-section-label">

              <span />

              {translate(
                "relationships.yourPeople",
                "YOUR PEOPLE"
              )}

            </div>

            <h2>
              {translate(
                "relationships.peopleTitle",
                "People who matter"
              )}
            </h2>

            <p>
              {translate(
                "relationships.peopleDescription",
                "Your personal network in one place."
              )}
            </p>

          </div>

          <div className="relationship-count">
            {filteredRelationships.length}
          </div>

        </div>


        {/* SEARCH */}

        <div className="relationship-search">

          <span className="relationship-search-icon">
            🔎
          </span>

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
            placeholder={translate(
              "relationships.searchPlaceholder",
              "Search relationships..."
            )}
            aria-label={translate(
              "relationships.searchPlaceholder",
              "Search relationships..."
            )}
          />

          {search && (
            <button
              type="button"
              className="relationship-search-clear"
              onClick={() =>
                setSearch("")
              }
              aria-label={translate(
                "relationships.clearSearch",
                "Clear search"
              )}
            >
              ×
            </button>
          )}

        </div>


        {/* EMPTY */}

        {filteredRelationships.length === 0 ? (

          <div className="relationships-empty-state">

            <div className="relationships-empty-icon">
              {relationships.length === 0
                ? "🤝"
                : "🔎"}
            </div>

            <h3>
              {relationships.length === 0
                ? translate(
                    "relationships.empty.title",
                    "No relationships yet"
                  )
                : translate(
                    "relationships.empty.noResults",
                    "No relationships found"
                  )}
            </h3>

            <p>
              {relationships.length === 0
                ? translate(
                    "relationships.empty.start",
                    "Add someone important to your life above."
                  )
                : translate(
                    "relationships.empty.searchAgain",
                    "Try a different search term."
                  )}
            </p>

          </div>

        ) : (

          <div className="relationship-list">

            {filteredRelationships.map(
              (person) => (

                <article
                  className="relationship-item"
                  key={person.id}
                >

                  {/* PERSON INFO */}

                  <div className="relationship-info">

                    <div className="relationship-avatar">

                      {getInitial(
                        person.name
                      )}

                    </div>


                    <div className="relationship-person-content">

                      <div className="relationship-name-row">

                        <h3>
                          {person.name}
                        </h3>

                        <span className="relationship-type-badge">

                          <span>
                            {getTypeEmoji(
                              person.type
                            )}
                          </span>

                          {getTypeLabel(
                            person.type
                          )}

                        </span>

                      </div>


                      {person.notes && (
                        <p>
                          {person.notes}
                        </p>
                      )}

                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="relationship-actions">

                    <button
                      type="button"
                      className="relationship-edit-button"
                      onClick={() =>
                        handleEdit(person)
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
                      className="relationship-delete-button"
                      onClick={() =>
                        handleDelete(
                          person.id
                        )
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

                </article>

              )
            )}

          </div>

        )}

      </section>


      {/* ===================================================
          SUMMARY
          =================================================== */}

      <section className="relationships-summary-card">

        <div className="relationships-summary-icon">
          ❤️
        </div>

        <div>

          <div className="relationships-section-label">

            <span />

            {translate(
              "relationships.summary.kicker",
              "RELATIONSHIP SUMMARY"
            )}

          </div>

          <h2>

            {totalRelationships === 0
              ? translate(
                  "relationships.summary.emptyTitle",
                  "Start investing in the people who matter."
                )
              : totalRelationships === 1
              ? translate(
                  "relationships.summary.oneTitle",
                  "One meaningful connection is a good beginning."
                )
              : translate(
                  "relationships.summary.manyTitle",
                  "Strong relationships are built through consistent care."
                )}

          </h2>

          <p>

            {totalRelationships}{" "}

            {totalRelationships === 1
              ? translate(
                  "relationships.summary.onePerson",
                  "person"
                )
              : translate(
                  "relationships.summary.manyPeople",
                  "people"
                )}{" "}

            {translate(
              "relationships.summary.savedLocally",
              "saved locally on this device."
            )}

          </p>

        </div>

      </section>

    </div>
  );
}

export default Relationships;