import type { Priority, TaskStatus } from "./UserType";

export interface TaskInterface { 
  id: string; 
  projectId: string; 
  title: string; 
  description: string; 
  status: TaskStatus; 
  priority: Priority; 
  dueDate: string; 
  assigneeId: string; 
} 