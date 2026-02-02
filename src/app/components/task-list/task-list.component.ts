import { Component, OnInit, Input } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  @Input() projectId!: string;
  tasks: Task[] = [];
  showTaskForm = false;
  newTask = {
    title: '',
    status: 'TODO' as 'TODO' | 'IN_PROGRESS' | 'DONE',
    dueDate: ''
  };
  editingTask: Task | null = null;

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    if (this.projectId) {
      this.loadTasks();
    }
  }

  loadTasks(): void {
    this.taskService.getTasksByProject(this.projectId).subscribe(
      (tasks) => this.tasks = tasks,
      (error) => console.error('Erreur lors du chargement des tâches:', error)
    );
  }

  createTask(): void {
    if (!this.newTask.title.trim()) {
      alert('Le titre de la tâche est obligatoire');
      return;
    }

    if (!this.newTask.dueDate) {
      alert('La date d\'échéance est obligatoire');
      return;
    }

    const taskData = {
      title: this.newTask.title,
      status: this.newTask.status,
      dueDate: new Date(this.newTask.dueDate)
    };

    this.taskService.createTask(this.projectId, taskData).subscribe(
      (task) => {
        this.tasks.push(task);
        this.resetTaskForm();
      },
      (error) => console.error('Erreur lors de la création:', error)
    );
  }

updateTaskStatus(task: Task, newStatus: 'TODO' | 'IN_PROGRESS' | 'DONE'): void {
  // CORRECT : Appelle updateTask avec l'ID de la tâche
  this.taskService.updateTask(task._id, { status: newStatus }).subscribe(
    (updatedTask) => {
      task.status = updatedTask.status;
    },
    (error) => console.error('Erreur lors de la mise à jour:', error)
  );
}

  deleteTask(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      this.taskService.deleteTask(id).subscribe(
        () => {
          this.tasks = this.tasks.filter(t => t._id !== id);
        },
        (error) => console.error('Erreur lors de la suppression:', error)
      );
    }
  }

  startEdit(task: Task): void {
    this.editingTask = { ...task };
    this.showTaskForm = true;
  }

  updateTask(): void {
    if (!this.editingTask) return;

    this.taskService.updateTask(this.editingTask._id, {
      title: this.editingTask.title,
      status: this.editingTask.status,
      dueDate: this.editingTask.dueDate
    }).subscribe(
      (updatedTask) => {
        const index = this.tasks.findIndex(t => t._id === updatedTask._id);
        if (index !== -1) {
          this.tasks[index] = updatedTask;
        }
        this.cancelEdit();
      },
      (error) => console.error('Erreur lors de la mise à jour:', error)
    );
  }

  cancelEdit(): void {
    this.editingTask = null;
    this.resetTaskForm();
  }

  resetTaskForm(): void {
    this.newTask = {
      title: '',
      status: 'TODO',
      dueDate: ''
    };
    this.showTaskForm = false;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'TODO': return 'bg-secondary';
      case 'IN_PROGRESS': return 'bg-warning';
      case 'DONE': return 'bg-success';
      default: return 'bg-light';
    }
  }
}
