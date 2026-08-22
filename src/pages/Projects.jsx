import "./Projects.css";
import { useMemo, useState } from "react";
import { useProjects } from "../hooks/useProjects";
import { useLanguage } from "../context/LanguageContext";

/* =========================================================
   PROJECT CONSTANTS
   Keep internal values in English so existing project data
   and useProjects() logic continue working.
   ========================================================= */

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

/* =========================================================
   TRANSLATION HELPERS
   ========================================================= */

const PROJECT_TRANSLATIONS = {
  en: {
    // Hero
    projectManagement: "PROJECT MANAGEMENT",
    heroTitle: "Build ideas into",
    heroTitleAccent: " real progress.",
    heroDescription:
      "Organize meaningful work, break ambitious goals into actionable steps, and keep every project moving forward.",
    progress: "PROGRESS",

    // Stats
    totalProjects: "TOTAL PROJECTS",
    totalProjectsDescription: "Projects you're building",
    active: "ACTIVE",
    activeDescription: "Currently in progress",
    completed: "COMPLETED",
    completedDescription: "Projects finished",
    averageProgress: "AVERAGE PROGRESS",
    averageProgressDescription: "Across all projects",

    // Builder
    editProject: "EDIT PROJECT",
    newProject: "NEW PROJECT",
    refineProject: "Refine your project",
    createProject: "Create a project",
    refineDescription:
      "Give your idea a clear direction and a practical path forward.",
    createDescription:
      "Give your idea a clear direction and a practical path forward.",
    cancelEditing: "Cancel editing",

    // Form
    projectName: "Project name",
    projectDescription: "Description",
    category: "Category",
    priority: "Priority",
    status: "Status",
    targetDate: "Target date",
    projectNamePlaceholder:
      "Example: Build my portfolio",
    projectDescriptionPlaceholder:
      "What do you want to accomplish?",
    saveChanges: "Save Changes",
    createProjectButton: "+ Create Project",

    // Work
    yourWork: "YOUR WORK",
    projects: "Projects",
    projectsDescription:
      "Manage the work that moves your goals forward.",
    project: " project",
    projectsPlural: " projects",

    // Search/filter
    searchProjects: "Search projects...",
    allStatus: "All Status",
    allPriorities: "All Priorities",
    allAreas: "All Areas",

    // Empty
    emptyTitle:
      "Your project space is empty.",
    emptyDescription:
      "Create your first project and turn an idea into something tangible.",
    noMatchTitle:
      "No projects match your filters.",
    noMatchDescription:
      "Try changing your search or filters.",

    // Card
    editProjectTitle: "Edit project",
    deleteProjectTitle: "Delete project",
    tasks: "tasks",
    milestones: "milestones",
    openProject: "Open project",
    reopen: "↻ Reopen",
    complete: "✓ Complete",

    // Details
    projectDetails: "PROJECT DETAILS",
    overallProgress: "Overall progress",
    breakDown: "BREAK DOWN",
    action: "ACTION",
    noMilestones: "No milestones yet.",
    noTasks: "No tasks yet.",
    addMilestonePlaceholder:
      "Add a milestone...",
    addTaskPlaceholder:
      "Add a task...",
    add: "+ Add",
    manualProgress: "Manual progress",
    reopenProject: "↻ Reopen Project",
    markProjectComplete:
      "✓ Mark Project Complete",

    // Confirm
    deleteConfirm:
      'Delete "{name}"? This action cannot be undone.',
  },

  om: {
    // Hero
    projectManagement: "TO'ANNAA PIRSAA",
    heroTitle: "Yaada kee gara",
    heroTitleAccent: " guddina dhugaatti jijjiiri.",
    heroDescription:
      "Hojiiwwan bu'aa qaban qindeessi, galmawwan guguddaa gara tarkaanfiiwwan raawwatamuu danda'anitti qoodi, pirojektii kee hundaa fuulduratti tarkaanfachiisi.",
    progress: "GUDDINA",

    // Stats
    totalProjects: "PIROJEKTIIWWAN WALITTI",
    totalProjectsDescription:
      "Pirojektiiwwan ati ijaaramaa jirtu",
    active: "HOJII IRRA JIRA",
    activeDescription:
      "Amma irratti hojjetamaa jiru",
    completed: "XUMURAME",
    completedDescription:
      "Pirojektiiwwan xumuraman",
    averageProgress: "GUDDINA GIDDU-GALEESSAA",
    averageProgressDescription:
      "Pirojektiiwwan hunda keessatti",

    // Builder
    editProject: "PIROJEKTII SIRREESSI",
    newProject: "PIROJEKTII HAARAA",
    refineProject: "Pirojektii kee sirreessi",
    createProject: "Pirojektii uumi",
    refineDescription:
      "Yaada kee kallattii ifaa fi karaa hojii irra oolu kenni.",
    createDescription:
      "Yaada kee kallattii ifaa fi karaa hojii irra oolu kenni.",
    cancelEditing: "Sirreessuu dhiisi",

    // Form
    projectName: "Maqaa pirojektii",
    projectDescription: "Ibsa",
    category: "Ramaddii",
    priority: "Dursa",
    status: "Haala",
    targetDate: "Guyyaa galmaa",
    projectNamePlaceholder:
      "Fakkeenya: Portfolio koo ijaari",
    projectDescriptionPlaceholder:
      "Maal galmaan gahuu barbaadda?",
    saveChanges: "Jijjiirama Olkaa'i",
    createProjectButton: "+ Pirojektii Uumi",

    // Work
    yourWork: "HOJII KEE",
    projects: "Pirojektiiwwan",
    projectsDescription:
      "Hojii galmawwan kee gara fuulduraatti tarkaanfachiisu qindeessi.",
    project: " pirojektii",
    projectsPlural: " pirojektii",

    // Search/filter
    searchProjects: "Pirojektii barbaadi...",
    allStatus: "Haala Hunda",
    allPriorities: "Dursa Hunda",
    allAreas: "Naannoo Hunda",

    // Empty
    emptyTitle:
      "Iddoon pirojektii kee duwwaa dha.",
    emptyDescription:
      "Pirojektii kee isa jalqabaa uumi; yaada gara wanta qabatamaatti jijjiiri.",
    noMatchTitle:
      "Pirojektiin tokko illee ulaagaalee kee hin guutu.",
    noMatchDescription:
      "Barbaacha ykn filannoo kee jijjiiri.",

    // Card
    editProjectTitle: "Pirojektii sirreessi",
    deleteProjectTitle: "Pirojektii haqi",
    tasks: "hojii",
    milestones: "milestone",
    openProject: "Pirojektii bani",
    reopen: "↻ Deebi'ii bani",
    complete: "✓ Xumuri",

    // Details
    projectDetails: "BAL'INA PIROJEKTII",
    overallProgress: "Guddina waliigalaa",
    breakDown: "QOODI",
    action: "TARKAANFII",
    noMilestones: "Ammaaf milestone hin jiru.",
    noTasks: "Ammaaf hojii hin jiru.",
    addMilestonePlaceholder:
      "Milestone dabali...",
    addTaskPlaceholder:
      "Hojii dabali...",
    add: "+ Dabali",
    manualProgress: "Guddina harkaan",
    reopenProject: "↻ Pirojektii deebi'ii bani",
    markProjectComplete:
      "✓ Pirojektii Xumurame Godhi",

    // Confirm
    deleteConfirm:
      '"{name}" haqxaa? Tarkaanfiin kun deebifamuu hin danda\'u.',
  },

  am: {
    // Hero
    projectManagement: "የፕሮጀክት አስተዳደር",
    heroTitle: "ሀሳቦችን ወደ",
    heroTitleAccent: " እውነተኛ እድገት ይቀይሩ።",
    heroDescription:
      "ጠቃሚ ስራዎችን ያደራጁ፣ ትልልቅ ግቦችን ወደ ሊፈጸሙ የሚችሉ ደረጃዎች ይከፋፍሉ፣ እና እያንዳንዱን ፕሮጀክት ወደፊት ያራምዱ።",
    progress: "እድገት",

    // Stats
    totalProjects: "ጠቅላላ ፕሮጀክቶች",
    totalProjectsDescription:
      "እየገነቧቸው ያሉ ፕሮጀክቶች",
    active: "ንቁ",
    activeDescription:
      "በአሁኑ ጊዜ በሂደት ላይ ያሉ",
    completed: "የተጠናቀቁ",
    completedDescription:
      "የተጠናቀቁ ፕሮጀክቶች",
    averageProgress: "አማካይ እድገት",
    averageProgressDescription:
      "በሁሉም ፕሮጀክቶች ላይ",

    // Builder
    editProject: "ፕሮጀክት አርትዕ",
    newProject: "አዲስ ፕሮጀክት",
    refineProject: "ፕሮጀክትዎን ያሻሽሉ",
    createProject: "ፕሮጀክት ይፍጠሩ",
    refineDescription:
      "ለሀሳብዎ ግልጽ አቅጣጫ እና ተግባራዊ መንገድ ይስጡ።",
    createDescription:
      "ለሀሳብዎ ግልጽ አቅጣጫ እና ተግባራዊ መንገድ ይስጡ።",
    cancelEditing: "አርትዖት ይተዉ",

    // Form
    projectName: "የፕሮጀክት ስም",
    projectDescription: "መግለጫ",
    category: "ምድብ",
    priority: "ቅድሚያ",
    status: "ሁኔታ",
    targetDate: "የመጨረሻ ቀን",
    projectNamePlaceholder:
      "ምሳሌ፦ ፖርትፎሊዮዬን መገንባት",
    projectDescriptionPlaceholder:
      "ምን ማሳካት ይፈልጋሉ?",
    saveChanges: "ለውጦችን አስቀምጥ",
    createProjectButton: "+ ፕሮጀክት ፍጠር",

    // Work
    yourWork: "ስራዎ",
    projects: "ፕሮጀክቶች",
    projectsDescription:
      "ግቦችዎን ወደፊት የሚያራምዱ ስራዎችን ያስተዳድሩ።",
    project: " ፕሮጀክት",
    projectsPlural: " ፕሮጀክቶች",

    // Search/filter
    searchProjects: "ፕሮጀክቶችን ይፈልጉ...",
    allStatus: "ሁሉም ሁኔታዎች",
    allPriorities: "ሁሉም ቅድሚያዎች",
    allAreas: "ሁሉም አካባቢዎች",

    // Empty
    emptyTitle:
      "የፕሮጀክት ቦታዎ ባዶ ነው።",
    emptyDescription:
      "የመጀመሪያዎን ፕሮጀክት ይፍጠሩ እና ሀሳብዎን ወደ ተጨባጭ ነገር ይቀይሩ።",
    noMatchTitle:
      "ምንም ፕሮጀክት ከማጣሪያዎ ጋር አይዛመድም።",
    noMatchDescription:
      "ፍለጋዎን ወይም ማጣሪያዎቹን ለመቀየር ይሞክሩ።",

    // Card
    editProjectTitle: "ፕሮጀክት አርትዕ",
    deleteProjectTitle: "ፕሮጀክት ሰርዝ",
    tasks: "ተግባራት",
    milestones: "ደረጃዎች",
    openProject: "ፕሮጀክት ክፈት",
    reopen: "↻ እንደገና ክፈት",
    complete: "✓ አጠናቅቅ",

    // Details
    projectDetails: "የፕሮጀክት ዝርዝሮች",
    overallProgress: "አጠቃላይ እድገት",
    breakDown: "ክፍል ክፍል",
    action: "ተግባር",
    noMilestones:
      "እስካሁን ምንም ደረጃ የለም።",
    noTasks:
      "እስካሁን ምንም ተግባር የለም።",
    addMilestonePlaceholder:
      "ደረጃ ይጨምሩ...",
    addTaskPlaceholder:
      "ተግባር ይጨምሩ...",
    add: "+ ጨምር",
    manualProgress: "በእጅ እድገት",
    reopenProject:
      "↻ ፕሮጀክቱን እንደገና ክፈት",
    markProjectComplete:
      "✓ ፕሮጀክቱን እንደተጠናቀቀ ምልክት አድርግ",

    // Confirm
    deleteConfirm:
      '"{name}" ሰርዘው? ይህ እርምጃ መመለስ አይችልም።',
  },
};

/* =========================================================
   CATEGORY TRANSLATIONS
   ========================================================= */

const CATEGORY_TRANSLATIONS = {
  en: {
    Personal: "Personal",
    Career: "Career",
    Education: "Education",
    Health: "Health",
    Finance: "Finance",
    Creative: "Creative",
    Technology: "Technology",
    Other: "Other",
  },

  om: {
    Personal: "Dhuunfaa",
    Career: "Hojii",
    Education: "Barnoota",
    Health: "Fayyaa",
    Finance: "Maallaqa",
    Creative: "Kalaqa",
    Technology: "Teknooloojii",
    Other: "Kan biraa",
  },

  am: {
    Personal: "ግል",
    Career: "ሙያ",
    Education: "ትምህርት",
    Health: "ጤና",
    Finance: "ፋይናንስ",
    Creative: "ፈጠራ",
    Technology: "ቴክኖሎጂ",
    Other: "ሌላ",
  },
};

/* =========================================================
   PRIORITY TRANSLATIONS
   ========================================================= */

const PRIORITY_TRANSLATIONS = {
  en: {
    Low: "Low",
    Medium: "Medium",
    High: "High",
  },

  om: {
    Low: "Xiqqaa",
    Medium: "Giddugaleessa",
    High: "Olaanaa",
  },

  am: {
    Low: "ዝቅተኛ",
    Medium: "መካከለኛ",
    High: "ከፍተኛ",
  },
};

/* =========================================================
   STATUS TRANSLATIONS
   ========================================================= */

const STATUS_TRANSLATIONS = {
  en: {
    Planning: "Planning",
    "In Progress": "In Progress",
    Completed: "Completed",
    "On Hold": "On Hold",
  },

  om: {
    Planning: "Karoora",
    "In Progress": "Hojii irra jira",
    Completed: "Xumurame",
    "On Hold": "Yeroo muraasaaf dhaabbate",
  },

  am: {
    Planning: "እቅድ ላይ",
    "In Progress": "በሂደት ላይ",
    Completed: "የተጠናቀቀ",
    "On Hold": "ተቋርጧል",
  },
};

/* =========================================================
   PROJECTS
   ========================================================= */

function Projects() {
  const { t: contextT, language } = useLanguage();

  /*
   * Support both:
   * - existing translation context t()
   * - this page's complete project translations
   */
  const currentLanguage =
    language || "en";

  const localT = (key) => {
    const dictionary =
      PROJECT_TRANSLATIONS[
        currentLanguage
      ] ||
      PROJECT_TRANSLATIONS.en;

    return (
      dictionary[key] ||
      PROJECT_TRANSLATIONS.en[key] ||
      key
    );
  };

  const translateCategory = (value) => {
    return (
      CATEGORY_TRANSLATIONS[
        currentLanguage
      ]?.[value] ||
      CATEGORY_TRANSLATIONS.en[value] ||
      value
    );
  };

  const translatePriority = (value) => {
    return (
      PRIORITY_TRANSLATIONS[
        currentLanguage
      ]?.[value] ||
      PRIORITY_TRANSLATIONS.en[value] ||
      value
    );
  };

  const translateStatus = (value) => {
    return (
      STATUS_TRANSLATIONS[
        currentLanguage
      ]?.[value] ||
      STATUS_TRANSLATIONS.en[value] ||
      value
    );
  };

  /*
   * Optional fallback to global t() if your
   * LanguageContext already contains a matching key.
   *
   * We intentionally use localT for all project strings
   * so this page remains completely self-contained.
   */
  void contextT;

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
        (project.name || "")
          .toLowerCase()
          .includes(query) ||
        (project.description || "")
          .toLowerCase()
          .includes(query) ||
        (project.category || "")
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

      if (project?.id) {
        setSelectedProjectId(
          project.id
        );
      }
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
    const message =
      localT("deleteConfirm").replace(
        "{name}",
        project.name
      );

    const confirmed =
      window.confirm(message);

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
      currentLanguage === "am"
        ? "am-ET"
        : currentLanguage === "om"
        ? "om-ET"
        : "en-US",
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
            {localT("projectManagement")}
          </div>

          <h1>
            {localT("heroTitle")}
            <span>
              {localT("heroTitleAccent")}
            </span>
          </h1>

          <p>
            {localT("heroDescription")}
          </p>

        </div>

        <div className="projects-hero-orb">
          <div>
            <strong>
              {stats.average}%
            </strong>

            <span>
              {localT("progress")}
            </span>
          </div>
        </div>

      </section>


      {/* =====================================================
          STATS
          ===================================================== */}

      <section className="project-stats">

        <StatCard
          label={localT("totalProjects")}
          value={stats.total}
          description={localT(
            "totalProjectsDescription"
          )}
          icon="◈"
        />

        <StatCard
          label={localT("active")}
          value={stats.active}
          description={localT(
            "activeDescription"
          )}
          icon="◉"
        />

        <StatCard
          label={localT("completed")}
          value={stats.completed}
          description={localT(
            "completedDescription"
          )}
          icon="✓"
        />

        <StatCard
          label={localT("averageProgress")}
          value={`${stats.average}%`}
          description={localT(
            "averageProgressDescription"
          )}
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
                ? localT("editProject")
                : localT("newProject")}
            </p>

            <h2>
              {editingId
                ? localT("refineProject")
                : localT("createProject")}
            </h2>

            <p>
              {editingId
                ? localT("refineDescription")
                : localT("createDescription")}
            </p>

          </div>

          {editingId && (
            <button
              type="button"
              className="text-button"
              onClick={clearForm}
            >
              {localT("cancelEditing")}
            </button>
          )}

        </div>


        <form
          className="project-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group full">

            <label htmlFor="project-name">
              {localT("projectName")}
            </label>

            <input
              id="project-name"
              value={name}
              onChange={(event) =>
                setName(
                  event.target.value
                )
              }
              placeholder={localT(
                "projectNamePlaceholder"
              )}
              maxLength={150}
            />

          </div>


          <div className="form-group full">

            <label htmlFor="project-description">
              {localT("projectDescription")}
            </label>

            <textarea
              id="project-description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder={localT(
                "projectDescriptionPlaceholder"
              )}
              rows={4}
              maxLength={1000}
            />

          </div>


          <div className="project-form-grid">

            <div className="form-group">

              <label>
                {localT("category")}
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
                      {translateCategory(
                        item
                      )}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                {localT("priority")}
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
                      {translatePriority(
                        item
                      )}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                {localT("status")}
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
                      {translateStatus(
                        item
                      )}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                {localT("targetDate")}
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
                ? localT("saveChanges")
                : localT(
                    "createProjectButton"
                  )}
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
              {localT("yourWork")}
            </p>

            <h2>
              {localT("projects")}
            </h2>

            <p>
              {localT(
                "projectsDescription"
              )}
            </p>

          </div>

          <div className="project-count">
            {filteredProjects.length}
            <span>
              {filteredProjects.length === 1
                ? localT("project")
                : localT("projectsPlural")}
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
              placeholder={localT(
                "searchProjects"
              )}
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
                {localT("allStatus")}
              </option>

              {STATUSES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {translateStatus(
                      item
                    )}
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
                {localT(
                  "allPriorities"
                )}
              </option>

              {PRIORITIES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {translatePriority(
                      item
                    )}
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
                {localT("allAreas")}
              </option>

              {CATEGORIES.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {translateCategory(
                      item
                    )}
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
                ? localT("emptyTitle")
                : localT("noMatchTitle")}
            </h3>

            <p>
              {projects.length === 0
                ? localT(
                    "emptyDescription"
                  )
                : localT(
                    "noMatchDescription"
                  )}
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
                          {translateCategory(
                            project.category
                          )}
                        </span>

                        <span
                          className={`priority-tag priority-${(
                            project.priority ||
                            ""
                          ).toLowerCase()}`}
                        >
                          {translatePriority(
                            project.priority
                          )}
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
                          title={localT(
                            "editProjectTitle"
                          )}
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
                          title={localT(
                            "deleteProjectTitle"
                          )}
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
                        className={`status-badge status-${(
                          project.status ||
                          ""
                        )
                          .toLowerCase()
                          .replace(
                            /\s+/g,
                            "-"
                          )}`}
                      >
                        <i />
                        {translateStatus(
                          project.status
                        )}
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
                          {localT("progress")}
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
                          /{tasks.length}{" "}
                          {localT("tasks")}
                        </span>
                      </div>

                      <div>
                        <strong>
                          {
                            completedMilestones
                          }
                        </strong>

                        <span>
                          /{milestones.length}{" "}
                          {localT(
                            "milestones"
                          )}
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
                        {localT(
                          "openProject"
                        )}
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
                          {localT("reopen")}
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
                          {localT("complete")}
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
                  {localT(
                    "projectDetails"
                  )}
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
                  {localT(
                    "overallProgress"
                  )}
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
                    {localT(
                      "breakDown"
                    )}
                  </p>

                  <h3>
                    {localT("milestones")}
                  </h3>

                </div>

                <span>
                  {
                    (
                      selectedProject.milestones ||
                      []
                    ).filter(
                      (item) =>
                        item.completed
                    ).length
                  }
                  /
                  {
                    (
                      selectedProject
                        .milestones ||
                      []
                    ).length
                  }
                </span>

              </div>


              {(
                selectedProject
                  .milestones ||
                []
              ).length === 0 ? (

                <p className="details-empty">
                  {localT(
                    "noMilestones"
                  )}
                </p>

              ) : (

                <div className="details-list">

                  {(
                    selectedProject
                      .milestones ||
                    []
                  ).map(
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
                  placeholder={localT(
                    "addMilestonePlaceholder"
                  )}
                />

                <button
                  type="button"
                  onClick={() =>
                    handleAddMilestone(
                      selectedProject.id
                    )
                  }
                >
                  {localT("add")}
                </button>

              </div>

            </section>


            {/* TASKS */}

            <section className="details-section">

              <div className="details-section-heading">

                <div>

                  <p className="eyebrow">
                    {localT("action")}
                  </p>

                  <h3>
                    {localT("tasks")}
                  </h3>

                </div>

                <span>
                  {
                    (
                      selectedProject.tasks ||
                      []
                    ).filter(
                      (item) =>
                        item.completed
                    ).length
                  }
                  /
                  {
                    (
                      selectedProject.tasks ||
                      []
                    ).length
                  }
                </span>

              </div>


              {(
                selectedProject.tasks ||
                []
              ).length === 0 ? (

                <p className="details-empty">
                  {localT("noTasks")}
                </p>

              ) : (

                <div className="details-list">

                  {(
                    selectedProject.tasks ||
                    []
                  ).map(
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
                  placeholder={localT(
                    "addTaskPlaceholder"
                  )}
                />

                <button
                  type="button"
                  onClick={() =>
                    handleAddTask(
                      selectedProject.id
                    )
                  }
                >
                  {localT("add")}
                </button>

              </div>

            </section>


            {/* MANUAL PROGRESS */}

            {(
              selectedProject.tasks ||
              []
            ).length === 0 &&
              (
                selectedProject
                  .milestones ||
                []
              ).length === 0 && (

                <section className="manual-detail-progress">

                  <div>

                    <span>
                      {localT(
                        "manualProgress"
                      )}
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
                  {localT(
                    "reopenProject"
                  )}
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
                  {localT(
                    "markProjectComplete"
                  )}
                </button>

              )}

            </div>

          </aside>

        </div>
      )}

    </div>
  );
}


/* =============================================================
   STAT CARD
   ============================================================= */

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
