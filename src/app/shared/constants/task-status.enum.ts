export enum TaskStatus {
  TODO = 'todo',
  IN_PROGRESS = 'in-progress',
  NEED_REVIEW = 'need-review',
  COMPLETED = 'completed'
}

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: 'To Do',
  [TaskStatus.IN_PROGRESS]: 'In Progress',
  [TaskStatus.NEED_REVIEW]: 'Need Review',
  [TaskStatus.COMPLETED]: 'Completed'
};

export const TASK_STATUSES: TaskStatus[] = [
  TaskStatus.TODO,
  TaskStatus.IN_PROGRESS,
  TaskStatus.NEED_REVIEW,
  TaskStatus.COMPLETED
];


