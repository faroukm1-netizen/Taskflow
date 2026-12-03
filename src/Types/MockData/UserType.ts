export type Priority = "low" | "medium" | "high"; 
export type ProjectStatus = "active" | "completed" | "on-hold"; 
export type TaskStatus = "todo" | "in-progress" | "done"; 

export interface UserInterface { 
  id: string; 
  name: string; 
  email: string; 
  password: string; 
  role: "admin" | "member"; 
} 


