import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-list',
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {
  projects: Project[] = [];
  showForm = false;
  newProject = { name: '', description: '' };

  constructor(
    private projectService: ProjectService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe(
      (projects) => this.projects = projects,
      (error) => console.error('Erreur lors du chargement des projets:', error)
    );
  }

  viewProjectDetails(projectId: string): void {
    this.router.navigate(['/projects', projectId]);
  }

  createProject(): void {
    if (!this.newProject.name.trim()) {
      alert('Le nom du projet est obligatoire');
      return;
    }

    this.projectService.createProject(this.newProject).subscribe(
      (project) => {
        this.projects.unshift(project);
        this.newProject = { name: '', description: '' };
        this.showForm = false;
      },
      (error) => console.error('Erreur lors de la création:', error)
    );
  }

  deleteProject(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      this.projectService.deleteProject(id).subscribe(
        () => {
          this.projects = this.projects.filter(p => p._id !== id);
        },
        (error) => console.error('Erreur lors de la suppression:', error)
      );
    }
  }
}
