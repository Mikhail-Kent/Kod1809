export type Task = {
  readonly id: string;   // id — только для чтения
  title: string;         // название задачи
  completed: boolean;    // выполнена или нет
  createdAt: Date;       // дата создания
};

export type Filter = "all" | "active" | "completed";

import { generateId } from "../utils/id.js";
export function makeTask(title: string): Task {
  return {
    id: generateId(),
    title: title,
    completed: false,
    createdAt: new Date()
  };
}