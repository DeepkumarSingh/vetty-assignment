import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { TaskStatus } from '../../shared/constants/task-status.enum';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'vetty_tasks';
  private tasksSubject = new BehaviorSubject<Task[]>(this.loadTasksFromStorage());
  public tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

  constructor() {
    this.initializeDefaultTasks();
  }

  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.getTasks().filter(task => task.status === status);
  }

  addTask(task: Task): void {
    const currentTasks = this.getTasks();
    const updatedTasks = [...currentTasks, task];
    this.updateTasks(updatedTasks);
  }

  updateTask(updatedTask: Task): void {
    const currentTasks = this.getTasks();
    const taskIndex = currentTasks.findIndex(t => t.id === updatedTask.id);
    
    if (taskIndex !== -1) {
      const updatedTasks = [...currentTasks];
      updatedTasks[taskIndex] = updatedTask;
      this.updateTasks(updatedTasks);
    }
  }

  deleteTask(taskId: string): void {
    const currentTasks = this.getTasks();
    const updatedTasks = currentTasks.filter(t => t.id !== taskId);
    this.updateTasks(updatedTasks);
  }

  moveTask(taskId: string, newStatus: TaskStatus): void {
    const currentTasks = this.getTasks();
    const task = currentTasks.find(t => t.id === taskId);
    
    if (task) {
      const updatedTask = task.updateStatus(newStatus);
      this.updateTask(updatedTask);
    }
  }

  private updateTasks(tasks: Task[]): void {
    this.tasksSubject.next(tasks);
    this.saveTasksToStorage(tasks);
  }

  private loadTasksFromStorage(): Task[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((task: any) => Task.fromJson(task));
      }
    } catch (error) {
      console.error('Error loading tasks from storage:', error);
    }
    return [];
  }

  private saveTasksToStorage(tasks: Task[]): void {
    try {
      const json = tasks.map(task => task.toJson());
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(json));
    } catch (error) {
      console.error('Error saving tasks to storage:', error);
    }
  }

  private initializeDefaultTasks(): void {
    const existingTasks = this.getTasks();
    if (existingTasks.length === 0) {
      const defaultTasks: Task[] = [
        new Task('1', 'CMF-342', 'Layouts usability test', 'Test the usability of various layouts', TaskStatus.TODO),
        new Task('2', 'CMF-280', 'GANTT UI exploration', 'Explore GANTT chart UI options', TaskStatus.TODO),
        new Task('3', 'CMF-405', 'Fields spec - Priority', 'Specify priority field requirements', TaskStatus.TODO),
        new Task('4', 'CMF-345', 'Workflow spec - editing transition', 'Specify workflow editing transitions', TaskStatus.IN_PROGRESS),
        new Task('5', 'CMF-346', 'Fields spec - Show more custom fields', 'Add show more functionality for custom fields', TaskStatus.IN_PROGRESS),
        new Task('6', 'CMF-292', 'Rule 3: Update an assignee', 'Implement rule for updating assignee', TaskStatus.IN_PROGRESS),
        new Task('7', 'CMF-329', 'Terminology testing - issues', 'Test terminology for issues', TaskStatus.NEED_REVIEW),
        new Task('8', 'CMF-340', 'Project settings - navigation test', 'Test navigation in project settings', TaskStatus.NEED_REVIEW),
        new Task('9', 'CMF-329-NEW', 'Terminology testing - issues New', 'Updated terminology testing', TaskStatus.COMPLETED),
        new Task('10', '12004', 'Project settings - navigation test New', 'Updated navigation test', TaskStatus.COMPLETED)
      ];
      this.updateTasks(defaultTasks);
    }
  }
}


