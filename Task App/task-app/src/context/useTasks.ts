import { useContext } from "react";
import { TaskContext } from "./taskContextStore";
import type { TaskContextValue } from "./taskTypes";

export const useTasks = (): TaskContextValue => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }
  return context;
};
