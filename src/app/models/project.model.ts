import { Task } from "./task.model";

export interface Project {
  _id: string;
  name: string;
  description?: string;
  createdAt: Date;
  tasks?: Task[];
}

export interface CreateProjectDto {
  name: string;
  description?: string;
}
