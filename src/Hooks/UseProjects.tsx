import { useContext } from "react";
import { ProjectsContext } from "../Pages/ProjectsPage/ProjectContext";

export default function UseProjects() {
  const context = useContext(ProjectsContext);
  if (!context) {
    throw new Error("useProjects must be used within a ProjectsProvider");
  }
  return context;
}