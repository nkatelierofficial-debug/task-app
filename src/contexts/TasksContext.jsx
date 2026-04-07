import React, { createContext, useContext, useMemo } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState.js";
import { uuid } from "../lib/utils.js";

const TasksContext = createContext(null);

const SEED_TASKS = [
  {
    id: "t1",
    title: "Design the premium landing page",
    description: "Finalize hero copy, feature cards, and CTA sections.",
    status: "In Progress",
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "t2",
    title: "Implement task cards + filters",
    description: "Card layout, status badge, search, and completed filter.",
    status: "Todo",
    dueDate: new Date(Date.now() + 86400000 * 7).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "t3",
    title: "Ship dark mode",
    description: "Persist theme preference and polish contrast.",
    status: "Done",
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
  },
];

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useLocalStorageState("taskflow.tasks", SEED_TASKS);

  const api = useMemo(() => {
    function addTask(input) {
      const now = new Date().toISOString();
      const task = {
        id: uuid(),
        title: input.title.trim(),
        description: input.description.trim(),
        status: input.status,
        dueDate: input.dueDate || "",
        createdAt: now,
        updatedAt: now,
      };
      setTasks((ts) => [task, ...ts]);
      return task;
    }

    function updateTask(id, patch) {
      const now = new Date().toISOString();
      setTasks((ts) =>
        ts.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: now } : t)),
      );
    }

    function deleteTask(id) {
      setTasks((ts) => ts.filter((t) => t.id !== id));
    }

    return { tasks, addTask, updateTask, deleteTask };
  }, [tasks, setTasks]);

  return <TasksContext.Provider value={api}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasks must be used within TasksProvider");
  return ctx;
}

