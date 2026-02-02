import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Task, CreateTaskDto, UpdateTaskDto } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) { }

getTasksByProject(projectId: string): Observable<Task[]> {
  const url = `${this.apiUrl}/projects/${projectId}/tasks`;
  console.log('URL appelée pour getTasksByProject:', url);
  return this.http.get<Task[]>(url);
}

  getAllTasks(status?: string): Observable<Task[]> {
    const url = status ? `${this.apiUrl}?status=${status}` : this.apiUrl;
    return this.http.get<Task[]>(url);
  }

 createTask(projectId: string, task: CreateTaskDto): Observable<Task> {
  const url = `${this.apiUrl}/projects/${projectId}/tasks`;
  console.log('URL appelée pour createTask:', url);
  console.log('Données envoyées:', task);
  return this.http.post<Task>(url, task);
}

   updateTask(id: string, task: UpdateTaskDto): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/tasks/${id}`, task);
  }

  deleteTask(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/tasks/${id}`);
  }
}
