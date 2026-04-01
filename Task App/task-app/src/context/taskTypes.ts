export type Task = {
  id: string;
  name: string;
  description: string;
};

export type TaskList = {
  id: string;
  title: string;
  description: string;
  tasks: Task[];
};

export type TaskContextValue = {
  taskLists: TaskList[];
  getTaskListById: (listId: string) => TaskList | undefined;
  updateTask: (listId: string, taskId: string, updates: Pick<Task, "name" | "description">) => void;
  addTask: (listId: string, task: Pick<Task, "name" | "description">) => void;
  deleteTask: (listId: string, taskId: string) => void;
  updateTaskList: (
    listId: string,
    updates: Pick<TaskList, "title" | "description">
  ) => void;
  deleteTaskList: (listId: string) => void;
  addTaskList: (payload: {
    title: string;
    description: string;
    tasks: Array<Pick<Task, "name" | "description">>;
  }) => TaskList;
};
