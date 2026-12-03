import { createContext, useState, type ReactNode } from "react"
import type { TaskInterface } from "../../Types/MockData/TaskType"
import { tasksData } from "../../Data/TaskData"


export const TasksMangmentContext = createContext<undefined | TasksMangmentInterface>(undefined)

interface TasksMangmentInterface {
tasks:TaskInterface[]
addTask: (task:Omit<TaskInterface ,"id"> )=> void
deleteTask: (id:string) => void
updateTask: (id:string , updateTask:Omit<TaskInterface ,"id" > )=> void 
}


interface TasksProps {
    children:ReactNode
} 

function TasksMangment({children}:TasksProps){

const [tasks,setTasks] = useState<TaskInterface[]>(tasksData)

const addTask = (task:Omit<TaskInterface ,"id">)=> {

const id = crypto.randomUUID()
    setTasks((prevTasks)=> [...prevTasks , {...task , id } ] )
} 

const deleteTask = (id:string)=> {

setTasks((prevTasks)=> prevTasks.filter((task)=> 
task.id !== id
) )

}

const updateTask = (id:string , updateTask:Omit<TaskInterface ,"id">)=> {

setTasks((prevTasks)=> prevTasks.map((task)=> 
task.id === id  ? {...task , ...updateTask} : task
 ) )

}

return <TasksMangmentContext.Provider value={{addTask,deleteTask,tasks,updateTask}} >
{children}
</TasksMangmentContext.Provider>


}

export default TasksMangment