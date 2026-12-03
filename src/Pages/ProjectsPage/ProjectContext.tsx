import { createContext, useEffect, useState } from "react";
import type { ProjectInterface } from "../../Types/MockData/ProjectType";

import {  type ReactNode } from "react";

import { projectsData } from "../../Data/ProjectData";


export interface ProjectContextInterface {
  projects: ProjectInterface[];
  addProject: (project: Omit<ProjectInterface, "id" | "createdAt">) => void;
  deleteFromProject:(id:string)=> void
}

export const ProjectsContext = createContext<ProjectContextInterface | undefined>(
  undefined
);


interface ProviderProps {
  children: ReactNode;
}

function ProjectsProvider({ children }: ProviderProps) {
  const [projects, setProjects] = useState<ProjectInterface[]>(()=> {

const savedData = localStorage.getItem('projects')

return savedData ? JSON.parse(savedData) : projectsData

  } );


  useEffect(()=>{

localStorage.setItem('projects',JSON.stringify(projects))

  },[projects])

 
  const addProject =  (project: Omit<ProjectInterface, "id" | "createdAt">) => {
     
      setProjects((prev) => [...prev, {
        ...project,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      }])
    }
   
const deleteFromProject = (id:string)=> {

setProjects((prev)=> prev.filter((project) =>  project.id !== id)  )

}

  return (
    <ProjectsContext.Provider value={{addProject,projects,deleteFromProject}}>
      {children}
      </ProjectsContext.Provider>
  );
}

export default ProjectsProvider;