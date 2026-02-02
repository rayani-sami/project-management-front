import { Project } from './project.model';

export interface Task {
  _id: string;
  title: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  dueDate: Date;
  project: string | Project;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateTaskDto {
  title: string;
  status: 'TODO' | 'IN_PROGRESS' | 'DONE';
  dueDate: Date;
}

export interface UpdateTaskDto {
  title?: string;
  status?: 'TODO' | 'IN_PROGRESS' | 'DONE';
  dueDate?: Date;
}
