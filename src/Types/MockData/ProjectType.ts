import type { Priority, ProjectStatus } from "./UserType";

export interface ProjectInterface { 
  id: string; 
  title: string; 
  description: string; 
  startDate: string;   // ISO 
  endDate: string;     // ISO 
  priority: Priority; 
  status: ProjectStatus; 
  memberIds?: string[]; 
  createdAt: string; 
} 
