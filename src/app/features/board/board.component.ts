import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';
import { TaskStatus, TASK_STATUSES, TASK_STATUS_LABELS } from '../../shared/constants/task-status.enum';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.css']
})
export class BoardComponent implements OnInit {
  tasks: Task[] = [];
  taskColumns: Map<TaskStatus, Task[]> = new Map();
  taskStatuses = TASK_STATUSES;
  taskStatusLabels = TASK_STATUS_LABELS;
  showAddTaskModal: boolean = false;
  selectedColumn: TaskStatus | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
    this.taskService.tasks$.subscribe(tasks => {
      this.tasks = tasks;
      this.updateTaskColumns();
    });
  }

  private loadTasks(): void {
    this.tasks = this.taskService.getTasks();
    this.updateTaskColumns();
  }

  private updateTaskColumns(): void {
    this.taskStatuses.forEach(status => {
      this.taskColumns.set(status, this.taskService.getTasksByStatus(status));
    });
  }

  openAddTaskModal(status: TaskStatus): void {
    this.selectedColumn = status;
    this.showAddTaskModal = true;
  }

  closeAddTaskModal(): void {
    this.showAddTaskModal = false;
    this.selectedColumn = null;
  }

  onTaskAdded(): void {
    this.closeAddTaskModal();
  }

  drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    } else {
      const task = event.previousContainer.data[event.previousIndex];
      const newStatus = event.container.id as TaskStatus;
      
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      this.taskService.moveTask(task.id, newStatus);
    }
  }

  getTasksForStatus(status: TaskStatus): Task[] {
    return this.taskColumns.get(status) || [];
  }

  onNavClick(event: Event): void {
    event.preventDefault();
    // These features are not implemented in this assignment
    // They are shown for UI completeness only
  }
}

