import { createContext } from "react";
import type { TaskContextValue } from "./taskTypes";

export const TaskContext = createContext<TaskContextValue | undefined>(undefined);
