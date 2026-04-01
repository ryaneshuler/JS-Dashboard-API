import { useState } from "react";
import { TaskContext } from "./taskContextStore";
import type { Task, TaskList } from "./taskTypes";

const defaultTaskLists: TaskList[] = [
  {
    id: "home",
    title: "Home",
    description: "Tasks around the house.",
    tasks: [
      {
        id: "home-1",
        name: "Wash dishes",
        description: "Clean sink and load the dishwasher after dinner.",
      },
      {
        id: "home-2",
        name: "Vacuum living room",
        description: "Vacuum rugs and under the coffee table.",
      },
      {
        id: "home-3",
        name: "Laundry",
        description: "Wash, dry, and fold one full load.",
      },
    ],
  },
  {
    id: "work",
    title: "Work",
    description: "Professional priorities and deadlines.",
    tasks: [
      {
        id: "work-1",
        name: "Respond to emails",
        description: "Reply to priority client and team messages.",
      },
      {
        id: "work-2",
        name: "Attend team meeting",
        description: "Share status updates and blockers.",
      },
      {
        id: "work-3",
        name: "Complete project report",
        description: "Draft summary with milestones and next steps.",
      },
    ],
  },
  {
    id: "personal",
    title: "Personal",
    description: "Personal wellness and errands.",
    tasks: [
      {
        id: "personal-1",
        name: "Buy groceries",
        description: "Get produce, protein, and breakfast items.",
      },
      {
        id: "personal-2",
        name: "Exercise",
        description: "Complete a 30-minute workout session.",
      },
      {
        id: "personal-3",
        name: "Read a book",
        description: "Read at least 20 pages before bed.",
      },
    ],
  },
];

const TASK_STORAGE_KEY = "taskApp.taskLists";

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const createUniqueListId = (title: string, existing: TaskList[]): string => {
  const base = slugify(title) || "task-list";
  let next = base;
  let counter = 1;

  while (existing.some((list) => list.id === next)) {
    counter += 1;
    next = `${base}-${counter}`;
  }

  return next;
};

const readTaskListsFromStorage = (): TaskList[] => {
  const saved = localStorage.getItem(TASK_STORAGE_KEY);
  if (!saved) return defaultTaskLists;

  try {
    const parsed = JSON.parse(saved) as Array<
      Partial<TaskList> & { tasks?: Array<Partial<Task>> }
    >;
    if (!Array.isArray(parsed)) return defaultTaskLists;

    return parsed.map((list, listIndex) => ({
      id: list.id ?? `task-list-${listIndex + 1}`,
      title: list.title ?? `Task List ${listIndex + 1}`,
      description: list.description ?? "",
      tasks: (list.tasks ?? []).map((task, taskIndex) => ({
        id: task.id ?? `${list.id ?? `task-list-${listIndex + 1}`}-${taskIndex + 1}`,
        name: task.name ?? `Task ${taskIndex + 1}`,
        description: task.description ?? "",
      })),
    }));
  } catch {
    return defaultTaskLists;
  }
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [taskLists, setTaskLists] = useState<TaskList[]>(readTaskListsFromStorage);

  const getTaskListById = (listId: string) => taskLists.find((list) => list.id === listId);

  const updateTask = (
    listId: string,
    taskId: string,
    updates: Pick<Task, "name" | "description">
  ) => {
    setTaskLists((current) => {
      const next = current.map((list) => {
        if (list.id !== listId) return list;

        return {
          ...list,
          tasks: list.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  name: updates.name,
                  description: updates.description,
                }
              : task
          ),
        };
      });

      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const addTask = (listId: string, task: Pick<Task, "name" | "description">) => {
    const trimmedName = task.name.trim();
    const trimmedDescription = task.description.trim();
    if (!trimmedName || !trimmedDescription) return;

    setTaskLists((current) => {
      const next = current.map((list) => {
        if (list.id !== listId) return list;

        const newTask: Task = {
          id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: trimmedName,
          description: trimmedDescription,
        };

        return {
          ...list,
          tasks: [...list.tasks, newTask],
        };
      });

      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const deleteTask = (listId: string, taskId: string) => {
    setTaskLists((current) => {
      const next = current.map((list) => {
        if (list.id !== listId) return list;

        return {
          ...list,
          tasks: list.tasks.filter((task) => task.id !== taskId),
        };
      });

      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const updateTaskList = (
    listId: string,
    updates: Pick<TaskList, "title" | "description">
  ) => {
    setTaskLists((current) => {
      const next = current.map((list) =>
        list.id === listId
          ? {
              ...list,
              title: updates.title.trim(),
              description: updates.description.trim(),
            }
          : list
      );

      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const deleteTaskList = (listId: string) => {
    setTaskLists((current) => {
      const next = current.filter((list) => list.id !== listId);
      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const addTaskList = (payload: {
    title: string;
    description: string;
    tasks: Array<Pick<Task, "name" | "description">>;
  }): TaskList => {
    const trimmedTitle = payload.title.trim();
    const trimmedDescription = payload.description.trim();

    const normalizedTasks = payload.tasks
      .map((task) => ({
        name: task.name.trim(),
        description: task.description.trim(),
      }))
      .filter((task) => task.name.length > 0)
      .map((task, index) => ({
        id: `task-${Date.now()}-${index + 1}`,
        name: task.name,
        description: task.description,
      }));

    const nextTaskList = {
      id: "",
      title: trimmedTitle,
      description: trimmedDescription,
      tasks: normalizedTasks,
    } as TaskList;

    setTaskLists((current) => {
      const id = createUniqueListId(trimmedTitle, current);
      const created: TaskList = { ...nextTaskList, id };
      const next = [...current, created];
      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(next));
      nextTaskList.id = id;
      return next;
    });

    return nextTaskList;
  };

  const value = {
    taskLists,
    getTaskListById,
    updateTask,
    addTask,
    deleteTask,
    updateTaskList,
    deleteTaskList,
    addTaskList,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
