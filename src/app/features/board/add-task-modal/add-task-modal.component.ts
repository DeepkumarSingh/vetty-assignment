import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TaskService } from '../../../core/services/task.service';
import { Task } from '../../../core/models/task.model';
import { TaskStatus } from '../../../shared/constants/task-status.enum';

@Component({
  selector: 'app-add-task-modal',
  templateUrl: './add-task-modal.component.html',
  styleUrls: ['./add-task-modal.component.css']
})
export class AddTaskModalComponent {
  @Input() selectedColumn!: TaskStatus;
  @Output() close = new EventEmitter<void>();
  @Output() taskAdded = new EventEmitter<void>();

  taskTitle: string = '';
  taskId: string = '';
  description: string = '';
  errors: { [key: string]: string } = {};

  constructor(private taskService: TaskService) {}

  onClose(): void {
    this.resetForm();
    this.close.emit();
  }

  onSubmit(): void {
    this.errors = {};
    let isValid = true;

    if (!this.taskTitle.trim()) {
      this.errors['title'] = 'Task title is required';
      isValid = false;
    }

    if (!this.taskId.trim()) {
      this.errors['taskId'] = 'Task ID is required';
      isValid = false;
    }

    if (!this.description.trim()) {
      this.errors['description'] = 'Description is required';
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    const newTask = new Task(
      this.generateId(),
      this.taskId.trim(),
      this.taskTitle.trim(),
      this.description.trim(),
      this.selectedColumn
    );

    this.taskService.addTask(newTask);
    this.taskAdded.emit();
    this.resetForm();
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  private resetForm(): void {
    this.taskTitle = '';
    this.taskId = '';
    this.description = '';
    this.errors = {};
  }

  onBackdropClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }
}


