import { useEffect, useState } from "react";

const STORAGE_KEY = "lifeGrowth_projects";

const createId = () => {
  if (
    typeof crypto !== "undefined" &&
    crypto.randomUUID
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
};

const createMilestone = (title) => ({
  id: createId(),
  title,
  completed: false,
  createdAt: new Date().toISOString(),
});

const createTask = (title) => ({
  id: createId(),
  title,
  completed: false,
  createdAt: new Date().toISOString(),
});

const normalizeProject = (project) => ({
  id: project.id || createId(),
  name: project.name || "",
  description: project.description || "",
  category: project.category || "Personal",
  priority: project.priority || "Medium",
  status: project.status || "Planning",
  deadline: project.deadline || "",
  progress: Number(project.progress || 0),
  milestones: Array.isArray(project.milestones)
    ? project.milestones.map((milestone) => ({
        id: milestone.id || createId(),
        title: milestone.title || "",
        completed:
          milestone.completed === true,
        createdAt:
          milestone.createdAt ||
          new Date().toISOString(),
      }))
    : [],
  tasks: Array.isArray(project.tasks)
    ? project.tasks.map((task) => ({
        id: task.id || createId(),
        title: task.title || "",
        completed: task.completed === true,
        createdAt:
          task.createdAt ||
          new Date().toISOString(),
      }))
    : [],
  createdAt:
    project.createdAt ||
    new Date().toISOString(),
  updatedAt:
    project.updatedAt ||
    new Date().toISOString(),
});

function loadProjects() {
  try {
    const saved =
      localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.map(normalizeProject);
  } catch (error) {
    console.error(
      "Failed to load projects:",
      error
    );

    return [];
  }
}

function calculateProgress(project) {
  const milestones = Array.isArray(
    project.milestones
  )
    ? project.milestones
    : [];

  const tasks = Array.isArray(project.tasks)
    ? project.tasks
    : [];

  const totalItems =
    milestones.length + tasks.length;

  if (totalItems === 0) {
    return Math.min(
      100,
      Math.max(
        0,
        Number(project.progress || 0)
      )
    );
  }

  const completedItems =
    milestones.filter(
      (item) => item.completed
    ).length +
    tasks.filter(
      (item) => item.completed
    ).length;

  return Math.round(
    (completedItems / totalItems) * 100
  );
}

function normalizeStatus(status) {
  return status || "Planning";
}

export function useProjects() {
  const [projects, setProjects] =
    useState(loadProjects);

  // =========================================================
  // PERSISTENCE
  // =========================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(projects)
      );
    } catch (error) {
      console.error(
        "Failed to save projects:",
        error
      );
    }
  }, [projects]);

  // =========================================================
  // ADD PROJECT
  // =========================================================

  const addProject = (data) => {
    const project = normalizeProject({
      ...data,
      id: createId(),
      progress: Number(data.progress || 0),
      milestones: [],
      tasks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    setProjects((current) => [
      project,
      ...current,
    ]);

    return project;
  };

  // =========================================================
  // UPDATE PROJECT
  // =========================================================

  const updateProject = (id, updates) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== id) {
          return project;
        }

        const updated = {
          ...project,
          ...updates,
          updatedAt:
            new Date().toISOString(),
        };

        updated.status = normalizeStatus(
          updated.status
        );

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // DELETE PROJECT
  // =========================================================

  const deleteProject = (id) => {
    setProjects((current) =>
      current.filter(
        (project) => project.id !== id
      )
    );
  };

  // =========================================================
  // ADD MILESTONE
  // =========================================================

  const addMilestone = (
    projectId,
    title
  ) => {
    const cleanTitle = title.trim();

    if (!cleanTitle) return;

    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const milestones = [
          ...project.milestones,
          createMilestone(cleanTitle),
        ];

        const updated = {
          ...project,
          milestones,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // TOGGLE MILESTONE
  // =========================================================

  const toggleMilestone = (
    projectId,
    milestoneId
  ) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const milestones =
          project.milestones.map(
            (milestone) =>
              milestone.id === milestoneId
                ? {
                    ...milestone,
                    completed:
                      !milestone.completed,
                  }
                : milestone
          );

        const updated = {
          ...project,
          milestones,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // DELETE MILESTONE
  // =========================================================

  const deleteMilestone = (
    projectId,
    milestoneId
  ) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const milestones =
          project.milestones.filter(
            (milestone) =>
              milestone.id !== milestoneId
          );

        const updated = {
          ...project,
          milestones,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // ADD TASK
  // =========================================================

  const addTask = (
    projectId,
    title
  ) => {
    const cleanTitle = title.trim();

    if (!cleanTitle) return;

    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const tasks = [
          ...project.tasks,
          createTask(cleanTitle),
        ];

        const updated = {
          ...project,
          tasks,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // TOGGLE TASK
  // =========================================================

  const toggleTask = (
    projectId,
    taskId
  ) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const tasks = project.tasks.map(
          (task) =>
            task.id === taskId
              ? {
                  ...task,
                  completed:
                    !task.completed,
                }
              : task
        );

        const updated = {
          ...project,
          tasks,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // DELETE TASK
  // =========================================================

  const deleteTask = (
    projectId,
    taskId
  ) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        const tasks = project.tasks.filter(
          (task) => task.id !== taskId
        );

        const updated = {
          ...project,
          tasks,
          updatedAt:
            new Date().toISOString(),
        };

        updated.progress =
          calculateProgress(updated);

        return updated;
      })
    );
  };

  // =========================================================
  // MANUAL PROGRESS
  // =========================================================

  const setManualProgress = (
    projectId,
    progress
  ) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== projectId) {
          return project;
        }

        if (
          project.tasks.length > 0 ||
          project.milestones.length > 0
        ) {
          return project;
        }

        return {
          ...project,
          progress: Math.min(
            100,
            Math.max(0, Number(progress))
          ),
          updatedAt:
            new Date().toISOString(),
        };
      })
    );
  };

  // =========================================================
  // COMPLETE PROJECT
  // =========================================================

  const completeProject = (id) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== id) {
          return project;
        }

        return {
          ...project,
          status: "Completed",
          progress: 100,
          updatedAt:
            new Date().toISOString(),
        };
      })
    );
  };

  // =========================================================
  // REOPEN PROJECT
  // =========================================================

  const reopenProject = (id) => {
    setProjects((current) =>
      current.map((project) => {
        if (project.id !== id) {
          return project;
        }

        const calculated =
          calculateProgress(project);

        return {
          ...project,
          status:
            calculated > 0
              ? "In Progress"
              : "Planning",
          progress: calculated,
          updatedAt:
            new Date().toISOString(),
        };
      })
    );
  };

  return {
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
  };
}

export default useProjects;