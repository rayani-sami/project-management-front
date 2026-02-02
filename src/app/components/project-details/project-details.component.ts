import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-details',
  templateUrl: './project-details.component.html',
  styleUrls: ['./project-details.component.css']
})
export class ProjectDetailsComponent implements OnInit {
  project!: Project;
  projectId: string;

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService
  ) {
    this.projectId = this.route.snapshot.params['id'];
  }

  ngOnInit(): void {
    this.loadProject();
  }

  loadProject(): void {
    this.projectService.getProjectById(this.projectId).subscribe(
      (project) => this.project = project,
      (error) => console.error('Erreur lors du chargement du projet:', error)
    );
  }
}
