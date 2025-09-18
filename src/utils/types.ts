import { Task } from "../entities/task.js";
// Черновик задачи: все поля опциональны
export type TaskDraft = Partial<Task>;
// Конфигурация, которую нельзя менять
export type AppConfig = Readonly<{
  appName: string;
  version: string;
}>;