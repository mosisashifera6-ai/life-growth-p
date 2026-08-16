import "./Projects.css";
import { useMemo, useState } from "react";
import { useProjects } from "../hooks/useProjects";

const CATEGORIES = [
  "Personal",
  "Career",
  "Education",
  "Health",
  "Finance",
  "Creative",
  "Technology",
  "Other",
];

const PRIORITIES = [
  "Low",
  "Medium",
  "High",
];

const STATUSES = [
  "Planning",
  "In Progress",
  "Completed",
  "On Hold",
];

function Projects() {
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    addMilestone,
    toggleMilestone,
    deleteMilestone,
    addTask,
    toggleTask,
    deleteTask,
    setManualProgress,
    completeProject,
    reopenProject,
  } = useProjects();

  // =========================================================
  // FORM
  // =========================================================

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");
  const [category, setCategory] =
    useState("Personal");
  const [priority, setPriority] =
    useState("Medium");
  const [status, setStatus] =
    useState("Planning");
  const [deadline, setDeadline] =
    useState("");

  const [editingId, setEditingId] =
    useState(null);

  // =========================================================
  // SEARCH / FILTER
  // =========================================================

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [priorityFilter, setPriorityFilter] =
    useState("All");

  const [categoryFilter, setCategoryFilter] =
    useState("All");

  // =========================================================
  // DETAILS
  // =========================================================

  const [selectedProjectId, setSelectedProjectId] =
    useState(null);

  // =========================================================
  // INPUTS
  // =========================================================

  const [milestoneInputs, setMilestoneInputs] =
    useState({});

  const [taskInputs, setTaskInputs] =
    useState({});

  // =========================================================
  // STATS
  // =========================================================

  const stats = useMemo(() => {
    const total = projects.length;

    const completed = projects.filter(
      (project) =>
        project.status === "Completed"
    ).length;

    const active = projects.filter(
      (project) =>
        project.status !== "Completed"
    ).length;

    const average =
      total > 0
        ? Math.round(
            projects.reduce(
              (sum, project) =>
                sum +
                Number(project.progress || 0),
              0
            ) / total
          )
        : 0;

    return {
      total,
      completed,
      active,
      average,
    };
  }, [projects]);

  // =========================================================
  // FILTERED PROJECTS
  // =========================================================

  const filteredProjects = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.name
          .toLowerCase()
          .includes(query) ||
        project.description
          .toLowerCase()
          .includes(query) ||
        project.category
          .toLowerCase()
          .includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        project.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        project.priority === priorityFilter;

      const matchesCategory =
        categoryFilter === "All" ||
        project.category === categoryFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCategory
      );
    });
  }, [
    projects,
    search,
    statusFilter,
    priorityFilter,
    categoryFilter,
  ]);

  // =========================================================
  // FORM RESET
  // =========================================================

  const clearForm = () => {
    setName("");
    setDescription("");
    setCategory("Personal");
    setPriority("Medium");
    setStatus("Planning");
    setDeadline("");
    setEditingId(null);
  };

  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) return;

    if (editingId) {
      updateProject(editingId, {
        name: cleanName,
        description: description.trim(),
        category,
        priority,
        status,
        deadline,
      });
    } else {
      const project = addProject({
        name: cleanName,
        description:
          description.trim(),
        category,
        priority,
        status,
        deadline,
        progress: 0,
      });

      setSelectedProjectId(
        project.id
      );
    }

    clearForm();
  };

  // =========================================================
  // EDIT
  // =========================================================

  const handleEdit = (project) => {
    setEditingId(project.id);
    setName(project.name);
    setDescription(
      project.description || ""
    );
    setCategory(
      project.category || "Personal"
    );
    setPriority(
      project.priority || "Medium"
    );
    setStatus(
      project.status || "Planning"
    );
    setDeadline(
      project.deadline || ""
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================================
  // DELETE
  // =========================================================

  const handleDelete = (project) => {
    const confirmed = window.confirm(
      `Delete "${project.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    deleteProject(project.id);

    if (
      selectedProjectId ===
      project.id
    ) {
      setSelectedProjectId(null);
    }

    if (editingId === project.id) {
      clearForm();
    }
  };

  // =========================================================
  // MILESTONE
  // =========================================================

  const handleMilestoneInput = (
    projectId,
    value
  ) => {
    setMilestoneInputs((current) => ({
      ...current,
      [projectId]: value,
    }));
  };

  const handleAddMilestone = (
    projectId
  ) => {
    const value =
      milestoneInputs[projectId] || "";

    if (!value.trim()) return;

    addMilestone(
      projectId,
      value.trim()
    );

    setMilestoneInputs((current) => ({
      ...current,
      [projectId]: "",
    }));
  };

  const handleMilestoneKeyDown = (
    event,
    projectId
  ) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    handleAddMilestone(projectId);
  };

  // =========================================================
  // TASK
  // =========================================================

  const handleTaskInput = (
    projectId,
    value
  ) => {
    setTaskInputs((current) => ({
      ...current,
      [projectId]: value,
    }));
  };

  const handleAddTask = (
    projectId
  ) => {
    const value =
      taskInputs[projectId] || "";

    if (!value.trim()) return;

    addTask(
      projectId,
      value.trim()
    );

    setTaskInputs((current) => ({
      ...current,
      [projectId]: "",
    }));
  };

  const handleTaskKeyDown = (
    event,
    projectId
  ) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    handleAddTask(projectId);
  };

  // =========================================================
  // DATE
  // =========================================================

  const formatDate = (date) => {
    if (!date) return "";

    const parsed = new Date(
      `${date}T00:00:00`
    );

    if (Number.isNaN(parsed.getTime())) {
      return date;
    }

    return parsed.toLocaleDateString(
      undefined,
      {
        month: "short",
        day: "numeric",
        year: "numeric",
      }
    );
  };

  // =========================================================
  // DEADLINE STATE
  // =========================================================

  const deadlineState = (date) => {
    if (!date) return "none";

    const today = new Date();

    today.setHours(
      0,
      0,
      0,
      0
    );

    const target = new Date(
      `${date}T00:00:00`
    );

    if (target < today) {
      return "overdue";
    }

    const days = Math.ceil(
      (target - today) /
        (1000 * 60 * 60 * 24)
    );

    if (days <= 7) {
      return "soon";
    }

    return "normal";
  };

  // =========================================================
  // OPEN DETAILS
  // =========================================================

  const openDetails = (id) => {
    setSelectedProjectId(id);
  };

  const selectedProject =
    projects.find(
      (project) =>
        project.id ===
        selectedProjectId
    );

  // =========================================================
  // UI
  // =========================================================

  return (
    <div className="projects-page">

      {/* =====================================================
          HERO
          ===================================================== */}

      <section className="projects-hero">

        <div className="projects-hero-content">

          <div className="projects-kicker">
            <span />
            PROJECT MANAGEMENT
          </div>

          <h1>
            Build ideas into
            <span> real progress.</span>
          </h1>

          <p>
            Organize meaningful work,
            break ambitious goals into
            actionable steps, and keep
            every project moving forward.
          </p>

        </div>

        <div className="projects-hero-orb">
          <div>
            <strong>
              {stats.average}%
            </strong>

            <span>
              PROGRESS
            </span>
          </div>
        </div>

      </section>


      {/* =====================================================
          STATS
          ===================================================== */}

      <section className="project-stats">

        <StatCard
          label="TOTAL PROJECTS"
          value={stats.total}
          description="Projects you're building"
          icon="◈"
        />

        <StatCard
          label="ACTIVE"
          value={stats.active}
          description="Currently in progress"
          icon="◉"
        />

        <StatCard
          label="COMPLETED"
          value={stats.completed}
          description="Projects finished"
          icon="✓"
        />

        <StatCard
          label="AVERAGE PROGRESS"
          value={`${stats.average}%`}
          description="Across all projects"
          icon="↗"
        />

      </section>


      {/* =====================================================
          CREATE PROJECT
          ===================================================== */}

      <section className="project-builder dashboard-card">

        <div className="project-builder-header">

          <div>

            <p className="eyebrow">
              {editingId
                ? "EDIT PROJECT"
                : "NEW PROJECT"}
            </p>

            <h2>
              {editingId
                ? "Refine your project"
                : "Create a project"}
            </h2>

            <p>
              Give your idea a clear
              direction and a practical
              path forward.
            </p>

          </div>

          {editingId && (
            <button
              type="button"
              className="text-button"
              onClick={clearForm}
            >
              Cancel editing
            </button>
          )}

        </div>


        <form
          className="project-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group full">

            <label htmlFor="project-name">
              Project name
            </label>

            <input
              id="project-name"
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value
                )
              }
              placeholder="Example: Build my portfolio"
              maxLength={150}
            />

          </div>


          <div className="form-group full">

            <label htmlFor="project-description">
              Description
            </label>

            <textarea
              id="project-description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder="What do you want to accomplish?"
              rows={4}
              maxLength={1000}
            />

          </div>


          <div className="project-form-grid">

            <div className="form-group">

              <label>
                Category
              </label>

              <select
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value
                  )
                }
              >
                {CATEGORIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                Priority
              </label>

              <select
                value={priority}
                onChange={(event) =>
                  setPriority(
                    event.target.value
                  )
                }
              >
                {PRIORITIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                Status
              </label>

              <select
                value={status}
                onChange={(event) =>
                  setStatus(
                    event.target.value
                  )
                }
              >
                {STATUSES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                Target date
              </label>

              <input
                type="date"
                value={deadline}
                onChange={(event) =>
                  setDeadline(
                    event.target.value
                  )
                }
              />

            </div>

          </div>


          <div className="project-form-actions">

            <button
              type="submit"
              className="primary-button"
              disabled={!name.trim()}
            >
              {editingId
                ? "Save Changes"
                : "+ Create Project"}
            </button>

          </div>

        </form>

      </section>


      {/* =====================================================
          PROJECT MANAGEMENT
          ===================================================== */}

      <section className="projects-management">

        <div className="projects-section-header">

          <div>

            <p className="eyebrow">
              YOUR WORK
            </p>

            <h2>
              Projects
            </h2>

            <p>
              Manage the work that moves
              your goals forward.
            </p>

          </div>

          <div className="project-count">
            {filteredProjects.length}
            <span>
              {filteredProjects.length === 1
                ? " project"
                : " projects"}
            </span>
          </div>

        </div>


        {/* ===================================================
            FILTER BAR
            =================================================== */}

        <div className="project-toolbar dashboard-card">

          <div className="project-search">

            <span>
              ⌕
            </span>

            <input
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search projects..."
            />

          </div>


          <div className="project-filters">

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Status
              </option>

              {STATUSES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>


            <select
              value={priorityFilter}
              onChange={(event) =>
                setPriorityFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Priorities
              </option>

              {PRIORITIES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>


            <select
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(
                  event.target.value
                )
              }
            >
              <option value="All">
                All Areas
              </option>

              {CATEGORIES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>

          </div>

        </div>


        {/* ===================================================
            EMPTY
            =================================================== */}

        {filteredProjects.length === 0 ? (

          <div className="project-empty dashboard-card">

            <div className="project-empty-icon">
              ◈
            </div>

            <h3>
              {projects.length === 0
                ? "Your project space is empty."
                : "No projects match your filters."}
            </h3>

            <p>
              {projects.length === 0
                ? "Create your first project and turn an idea into something tangible."
                : "Try changing your search or filters."}
            </p>

          </div>

        ) : (

          <div className="projects-grid">

            {filteredProjects.map(
              (project) => {

                const milestones =
                  project.milestones ||
                  [];

                const tasks =
                  project.tasks || [];

                const completedMilestones =
                  milestones.filter(
                    (item) =>
                      item.completed
                  ).length;

                const completedTasks =
                  tasks.filter(
                    (item) =>
                      item.completed
                  ).length;

                const totalItems =
                  milestones.length +
                  tasks.length;

                const completedItems =
                  completedMilestones +
                  completedTasks;

                const isCompleted =
                  project.status ===
                  "Completed";

                return (

                  <article
                    className={`project-card dashboard-card ${
                      isCompleted
                        ? "completed"
                        : ""
                    }`}
                    key={project.id}
                  >

                    {/* CARD HEADER */}

                    <div className="project-card-header">

                      <div className="project-card-tags">

                        <span className="category-tag">
                          {project.category}
                        </span>

                        <span
                          className={`priority-tag priority-${project.priority.toLowerCase()}`}
                        >
                          {project.priority}
                        </span>

                      </div>


                      <div className="project-card-actions">

                        <button
                          type="button"
                          onClick={() =>
                            handleEdit(
                              project
                            )
                          }
                          title="Edit project"
                        >
                          ✎
                        </button>

                        <button
                          type="button"
                          className="delete-button"
                          onClick={() =>
                            handleDelete(
                              project
                            )
                          }
                          title="Delete project"
                        >
                          ×
                        </button>

                      </div>

                    </div>


                    {/* TITLE */}

                    <button
                      type="button"
                      className="project-title-button"
                      onClick={() =>
                        openDetails(
                          project.id
                        )
                      }
                    >
                      <h3>
                        {project.name}
                      </h3>
                    </button>


                    {/* DESCRIPTION */}

                    {project.description && (
                      <p className="project-description">
                        {
                          project.description
                        }
                      </p>
                    )}


                    {/* META */}

                    <div className="project-meta">

                      <span
                        className={`status-badge status-${project.status
                          .toLowerCase()
                          .replace(
                            /\s+/g,
                            "-"
                          )}`}
                      >
                        <i />
                        {
                          project.status
                        }
                      </span>


                      {project.deadline && (
                        <span
                          className={`project-deadline ${deadlineState(
                            project.deadline
                          )}`}
                        >
                          ◷{" "}
                          {formatDate(
                            project.deadline
                          )}
                        </span>
                      )}

                    </div>


                    {/* PROGRESS */}

                    <div className="project-progress">

                      <div className="project-progress-heading">

                        <span>
                          PROGRESS
                        </span>

                        <strong>
                          {
                            project.progress ||
                            0
                          }%
                        </strong>

                      </div>

                      <div className="project-progress-track">

                        <div
                          className="project-progress-fill"
                          style={{
                            width: `${
                              project.progress ||
                              0
                            }%`,
                          }}
                        />

                      </div>

                    </div>


                    {/* WORK SUMMARY */}

                    <div className="project-work-summary">

                      <div>
                        <strong>
                          {completedTasks}
                        </strong>

                        <span>
                          /{tasks.length}
                          {" "}tasks
                        </span>
                      </div>

                      <div>
                        <strong>
                          {
                            completedMilestones
                          }
                        </strong>

                        <span>
                          /{milestones.length}
                          {" "}milestones
                        </span>
                      </div>

                    </div>


                    {/* QUICK ACTION */}

                    <div className="project-card-footer">

                      <button
                        type="button"
                        className="details-button"
                        onClick={() =>
                          openDetails(
                            project.id
                          )
                        }
                      >
                        Open project
                        <span>
                          →
                        </span>
                      </button>

                      {isCompleted ? (

                        <button
                          type="button"
                          className="reopen-button"
                          onClick={() =>
                            reopenProject(
                              project.id
                            )
                          }
                        >
                          ↻ Reopen
                        </button>

                      ) : (

                        <button
                          type="button"
                          className="complete-button"
                          onClick={() =>
                            completeProject(
                              project.id
                            )
                          }
                        >
                          ✓ Complete
                        </button>

                      )}

                    </div>

                  </article>
                );
              }
            )}

          </div>
        )}

      </section>


      {/* =====================================================
          DETAILS PANEL
          ===================================================== */}

      {selectedProject && (

        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (
              event.target ===
              event.currentTarget
            ) {
              setSelectedProjectId(
                null
              );
            }
          }}
        >

          <aside className="project-details-panel">

            <div className="project-details-header">

              <div>

                <p className="eyebrow">
                  PROJECT DETAILS
                </p>

                <h2>
                  {selectedProject.name}
                </h2>

              </div>

              <button
                type="button"
                className="close-details"
                onClick={() =>
                  setSelectedProjectId(
                    null
                  )
                }
              >
                ×
              </button>

            </div>


            {/* PROGRESS */}

            <div className="details-progress">

              <div>

                <span>
                  Overall progress
                </span>

                <strong>
                  {
                    selectedProject.progress ||
                    0
                  }%
                </strong>

              </div>

              <div className="project-progress-track">

                <div
                  className="project-progress-fill"
                  style={{
                    width: `${
                      selectedProject.progress ||
                      0
                    }%`,
                  }}
                />

              </div>

            </div>


            {/* MILESTONES */}

            <section className="details-section">

              <div className="details-section-heading">

                <div>

                  <p className="eyebrow">
                    BREAK DOWN
                  </p>

                  <h3>
                    Milestones
                  </h3>

                </div>

                <span>
                  {
                    selectedProject.milestones.filter(
                      (item) =>
                        item.completed
                    ).length
                  }
                  /
                  {
                    selectedProject
                      .milestones
                      .length
                  }
                </span>

              </div>


              {selectedProject
                .milestones.length ===
              0 ? (

                <p className="details-empty">
                  No milestones yet.
                </p>

              ) : (

                <div className="details-list">

                  {selectedProject.milestones.map(
                    (milestone) => (

                      <div
                        className={`detail-item ${
                          milestone.completed
                            ? "completed"
                            : ""
                        }`}
                        key={
                          milestone.id
                        }
                      >

                        <button
                          type="button"
                          className={`detail-check ${
                            milestone.completed
                              ? "checked"
                              : ""
                          }`}
                          onClick={() =>
                            toggleMilestone(
                              selectedProject.id,
                              milestone.id
                            )
                          }
                        >
                          {milestone.completed
                            ? "✓"
                            : ""}
                        </button>

                        <span>
                          {
                            milestone.title
                          }
                        </span>

                        <button
                          type="button"
                          className="detail-delete"
                          onClick={() =>
                            deleteMilestone(
                              selectedProject.id,
                              milestone.id
                            )
                          }
                        >
                          ×
                        </button>

                      </div>

                    )
                  )}

                </div>
              )}


              <div className="detail-add">

                <input
                  value={
                    milestoneInputs[
                      selectedProject.id
                    ] || ""
                  }
                  onChange={(event) =>
                    handleMilestoneInput(
                      selectedProject.id,
                      event.target.value
                    )
                  }
                  onKeyDown={(event) =>
                    handleMilestoneKeyDown(
                      event,
                      selectedProject.id
                    )
                  }
                  placeholder="Add a milestone..."
                />

                <button
                  type="button"
                  onClick={() =>
                    handleAddMilestone(
                      selectedProject.id
                    )
                  }
                >
                  + Add
                </button>

              </div>

            </section>


            {/* TASKS */}

            <section className="details-section">

              <div className="details-section-heading">

                <div>

                  <p className="eyebrow">
                    ACTION
                  </p>

                  <h3>
                    Tasks
                  </h3>

                </div>

                <span>
                  {
                    selectedProject.tasks.filter(
                      (item) =>
                        item.completed
                    ).length
                  }
                  /
                  {
                    selectedProject.tasks
                      .length
                  }
                </span>

              </div>


              {selectedProject.tasks
                .length === 0 ? (

                <p className="details-empty">
                  No tasks yet.
                </p>

              ) : (

                <div className="details-list">

                  {selectedProject.tasks.map(
                    (task) => (

                      <div
                        className={`detail-item ${
                          task.completed
                            ? "completed"
                            : ""
                        }`}
                        key={task.id}
                      >

                        <button
                          type="button"
                          className={`detail-check ${
                            task.completed
                              ? "checked"
                              : ""
                          }`}
                          onClick={() =>
                            toggleTask(
                              selectedProject.id,
                              task.id
                            )
                          }
                        >
                          {task.completed
                            ? "✓"
                            : ""}
                        </button>

                        <span>
                          {task.title}
                        </span>

                        <button
                          type="button"
                          className="detail-delete"
                          onClick={() =>
                            deleteTask(
                              selectedProject.id,
                              task.id
                            )
                          }
                        >
                          ×
                        </button>

                      </div>

                    )
                  )}

                </div>
              )}


              <div className="detail-add">

                <input
                  value={
                    taskInputs[
                      selectedProject.id
                    ] || ""
                  }
                  onChange={(event) =>
                    handleTaskInput(
                      selectedProject.id,
                      event.target.value
                    )
                  }
                  onKeyDown={(event) =>
                    handleTaskKeyDown(
                      event,
                      selectedProject.id
                    )
                  }
                  placeholder="Add a task..."
                />

                <button
                  type="button"
                  onClick={() =>
                    handleAddTask(
                      selectedProject.id
                    )
                  }
                >
                  + Add
                </button>

              </div>

            </section>


            {/* MANUAL PROGRESS */}

            {selectedProject.tasks
              .length === 0 &&
              selectedProject.milestones
                .length === 0 && (

                <section className="manual-detail-progress">

                  <div>

                    <span>
                      Manual progress
                    </span>

                    <strong>
                      {
                        selectedProject.progress ||
                        0
                      }%
                    </strong>

                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={
                      selectedProject.progress ||
                      0
                    }
                    onChange={(event) =>
                      setManualProgress(
                        selectedProject.id,
                        event.target.value
                      )
                    }
                  />

                </section>
              )}


            <div className="details-bottom-actions">

              {selectedProject.status ===
              "Completed" ? (

                <button
                  type="button"
                  className="reopen-button large"
                  onClick={() =>
                    reopenProject(
                      selectedProject.id
                    )
                  }
                >
                  ↻ Reopen Project
                </button>

              ) : (

                <button
                  type="button"
                  className="complete-button large"
                  onClick={() =>
                    completeProject(
                      selectedProject.id
                    )
                  }
                >
                  ✓ Mark Project Complete
                </button>

              )}

            </div>

          </aside>

        </div>
      )}

    </div>
  );
}


// =============================================================
// STAT CARD
// =============================================================

function StatCard({
  label,
  value,
  description,
  icon,
}) {
  return (
    <div className="project-stat-card">

      <div className="project-stat-icon">
        {icon}
      </div>

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

      <small>
        {description}
      </small>

    </div>
  );
}

export default Projects;