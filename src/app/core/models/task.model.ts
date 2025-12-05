import { TaskStatus } from '../../shared/constants/task-status.enum';

export class Task {
  constructor(
    public id: string,
    public taskId: string,
    public title: string,
    public description: string,
    public status: TaskStatus,
    public createdAt: Date = new Date()
  ) {}

  static fromJson(json: any): Task {
    return new Task(
      json.id,
      json.taskId,
      json.title,
      json.description,
      json.status,
      new Date(json.createdAt)
    );
  }

  toJson(): any {
    return {
      id: this.id,
      taskId: this.taskId,
      title: this.title,
      description: this.description,
      status: this.status,
      createdAt: this.createdAt.toISOString()
    };
  }

  updateStatus(newStatus: TaskStatus): Task {
    return new Task(
      this.id,
      this.taskId,
      this.title,
      this.description,
      newStatus,
      this.createdAt
    );
  }
}


