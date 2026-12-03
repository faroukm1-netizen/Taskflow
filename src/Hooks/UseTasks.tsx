import { useContext } from "react"
import { TasksMangmentContext } from "../Pages/ProjectsPage/TasksMangment"

function UseTasks (){

const contextTasks = useContext(TasksMangmentContext)

if (!contextTasks) {
    throw new Error("the context not work")
}

return contextTasks

}

export default UseTasks