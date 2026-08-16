import { useMemo, useState } from "react";

import "./Relationships.css";

const STORAGE_KEY = "lifeGrowth_relationships";

const RELATIONSHIP_TYPES = [
  "Family",
  "Friend",
  "Partner",
  "Mentor",
  "Colleague",
  "Other",
];

function Relationships() {
  // =====================================================
  // LOAD FROM LOCAL STORAGE
  // =====================================================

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

  // =====================================================
  // FORM STATE
  // =====================================================

  const [name, setName] = useState("");
  const [type, setType] = useState("Family");
  const [notes, setNotes] = useState("");

  // =====================================================
  // EDIT STATE
  // =====================================================

  const [editingId, setEditingId] = useState(null);

  // =====================================================
  // SEARCH
  // =====================================================

  const [search, setSearch] = useState("");

  // =====================================================
  // SAVE
  // =====================================================

  const saveRelationships = (newRelationships) => {
    setRelationships(newRelationships);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(newRelationships)
    );
  };

  // =====================================================
  // RESET FORM
  // =====================================================

  const resetForm = () => {
    setName("");
    setType("Family");
    setNotes("");
    setEditingId(null);
  };

  // =====================================================
  // ADD / UPDATE
  // =====================================================

  const handleSubmit = () => {
    const cleanName = name.trim();
    const cleanNotes = notes.trim();

    if (!cleanName) {
      return;
    }

    // UPDATE
    if (editingId !== null) {
      const updatedRelationships =
        relationships.map((person) =>
          person.id === editingId
            ? {
                ...person,
                name: cleanName,
                type,
                notes: cleanNotes,
                updatedAt: new Date().toISOString(),
              }
            : person
        );

      saveRelationships(updatedRelationships);
      resetForm();

      return;
    }

    // CREATE
    const newRelationship = {
      id: Date.now(),
      name: cleanName,
      type,
      notes: cleanNotes,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    saveRelationships([
      newRelationship,
      ...relationships,
    ]);

    resetForm();
  };

  // =====================================================
  // EDIT
  // =====================================================

  const handleEdit = (person) => {
    setEditingId(person.id);
    setName(person.name);
    setType(person.type || "Family");
    setNotes(person.notes || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================================
  // DELETE
  // =====================================================

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this relationship?"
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

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredRelationships = useMemo(() => {
    const cleanSearch = search
      .trim()
      .toLowerCase();

    if (!cleanSearch) {
      return relationships;
    }

    return relationships.filter((person) => {
      return (
        person.name
          ?.toLowerCase()
          .includes(cleanSearch) ||
        person.type
          ?.toLowerCase()
          .includes(cleanSearch) ||
        person.notes
          ?.toLowerCase()
          .includes(cleanSearch)
      );
    });
  }, [relationships, search]);

  // =====================================================
  // STATISTICS
  // =====================================================

  const totalRelationships =
    relationships.length;

  const familyCount = relationships.filter(
    (person) => person.type === "Family"
  ).length;

  const friendsCount = relationships.filter(
    (person) => person.type === "Friend"
  ).length;

  const mentorsCount = relationships.filter(
    (person) => person.type === "Mentor"
  ).length;

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="page relationships-page">

      {/* HEADER */}

      <div className="page-header">

        <p className="eyebrow">
          GROW
        </p>

        <h1>
          Relationships
        </h1>

        <p className="dashboard-subtitle">
          Build meaningful relationships and stay
          connected with the people who matter.
        </p>

      </div>


      {/* STATISTICS */}

      <div className="dashboard-grid">

        <div className="dashboard-card">

          <span>
            Total People
          </span>

          <h2>
            {totalRelationships}
          </h2>

          <p>
            People in your network
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Family
          </span>

          <h2>
            {familyCount}
          </h2>

          <p>
            Family relationships
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Friends
          </span>

          <h2>
            {friendsCount}
          </h2>

          <p>
            Friends
          </p>

        </div>


        <div className="dashboard-card">

          <span>
            Mentors
          </span>

          <h2>
            {mentorsCount}
          </h2>

          <p>
            Mentors and guides
          </p>

        </div>

      </div>


      {/* FORM */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              {editingId !== null
                ? "EDIT RELATIONSHIP"
                : "NEW RELATIONSHIP"}
            </p>

            <h2>
              {editingId !== null
                ? "Edit relationship"
                : "Add someone important"}
            </h2>

          </div>

        </div>


        <div className="relationship-form">

          <div className="form-group">

            <label>
              Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Example: John"
            />

          </div>


          <div className="form-group">

            <label>
              Relationship
            </label>

            <select
              value={type}
              onChange={(event) =>
                setType(event.target.value)
              }
            >

              {RELATIONSHIP_TYPES.map(
                (relationshipType) => (
                  <option
                    key={relationshipType}
                    value={relationshipType}
                  >
                    {relationshipType}
                  </option>
                )
              )}

            </select>

          </div>


          <div className="form-group">

            <label>
              Notes
            </label>

            <textarea
              value={notes}
              onChange={(event) =>
                setNotes(event.target.value)
              }
              placeholder="Important things to remember about this person..."
              rows="5"
            />

          </div>


          <div className="relationship-form-actions">

            <button
              type="button"
              className="primary-button"
              onClick={handleSubmit}
            >
              {editingId !== null
                ? "✓ Update Relationship"
                : "+ Add Relationship"}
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


      {/* PEOPLE LIST */}

      <div className="dashboard-card large-card">

        <div className="section-header">

          <div>

            <p className="eyebrow">
              YOUR PEOPLE
            </p>

            <h2>
              Relationships
            </h2>

          </div>

          <span>
            {filteredRelationships.length}
          </span>

        </div>


        {/* SEARCH */}

        <div className="relationship-search">

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search relationships..."
          />

        </div>


        {/* EMPTY */}

        {filteredRelationships.length === 0 ? (

          <div className="empty-state">

            <h3>
              {relationships.length === 0
                ? "No relationships yet"
                : "No relationships found"}
            </h3>

            <p>
              {relationships.length === 0
                ? "Add someone important to your life above."
                : "Try a different search term."}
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

                  {/* INFO */}

                  <div className="relationship-info">

                    <div className="relationship-avatar">
                      {person.name
                        .charAt(0)
                        .toUpperCase()}
                    </div>


                    <div>

                      <h3>
                        {person.name}
                      </h3>

                      <div className="relationship-meta">

                        <span>
                          {person.type}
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
                      className="edit-button"
                      onClick={() =>
                        handleEdit(person)
                      }
                    >
                      Edit
                    </button>


                    <button
                      type="button"
                      className="delete-button"
                      onClick={() =>
                        handleDelete(person.id)
                      }
                      aria-label="Delete relationship"
                    >
                      ×
                    </button>

                  </div>

                </article>

              )
            )}

          </div>

        )}

      </div>


      {/* SUMMARY */}

      <div className="dashboard-card">

        <p className="eyebrow">
          RELATIONSHIP SUMMARY
        </p>

        <h2>
          {totalRelationships === 0
            ? "Start investing in the people who matter."
            : totalRelationships === 1
            ? "One meaningful connection is a good beginning."
            : "Strong relationships are built through consistent care."}
        </h2>

        <p>
          {totalRelationships}{" "}
          {totalRelationships === 1
            ? "person"
            : "people"}{" "}
          saved locally on this device.
        </p>

      </div>

    </div>
  );
}

export default Relationships;