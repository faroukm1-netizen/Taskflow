import { Formik , Form, Field, ErrorMessage } from "formik"
import { Plus } from "lucide-react"
import type { TaskInterface } from "../../Types/MockData/TaskType"
import UseTasks from "../../Hooks/UseTasks"
import { useNavigate, useParams } from "react-router-dom"
import { TasksSchema } from "../../schemas/TasksSchema"
import Swal from "sweetalert2"
import useMembers from "../../Hooks/UseMember"

function TaskForm(){

   
const { addTask , updateTask , tasks} = UseTasks()
const navigate = useNavigate()

const { id } = useParams()
const {members} = useMembers()

const currentTask = tasks.find((task)=> task.id === id )

const initialValues:Omit<TaskInterface , 'id'> = {
    description:currentTask?.description ||'',
    dueDate:currentTask?.dueDate || '' ,
    assigneeId:'',
    projectId:currentTask?.projectId || "" ,
    priority:'high',
    status:'done',
    title:currentTask?.title || ''
}

const handleSubmit = async (values: Omit<TaskInterface, "id">) => {
    
 if (id) {
   updateTask(id,values)
 }else {addTask(values)}

  await Swal.fire({
    title: "Task Created!",
    text: "Your task has been created successfully.",
    icon: "success",
    confirmButtonColor: "#10b981",
    background: "#151e19",
    color: "#fff",
  });

  navigate(-1);
};

return <>

<div className="mx-auto w-full my-5 max-w-3xl rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-8">

  {/* Header */}
  <div className="mb-8">
    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10">
      <Plus size={23} className="text-emerald-400" />
    </div>

    <h2 className="text-2xl font-bold text-white">
      Create New Task
    </h2>

    <p className="mt-2 text-sm text-gray-400">
      Add a new task and assign it to a team member.
    </p>
  </div>

<Formik initialValues={initialValues} onSubmit={handleSubmit} validationSchema={TasksSchema}>
    
<Form className="space-y-6">

  {/* Title */}
  <div>
    <label className="mb-2 block text-sm font-medium text-gray-300">
      Task Title
    </label>

    <Field
      name="title"
      type="text"
      placeholder="Enter task title"
      className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-500"
    />

    <ErrorMessage
      name="title"
      component="p"
      className="mt-2 text-sm text-red-400"
    />
  </div>

  {/* Description */}
  <div>
    <label className="mb-2 block text-sm font-medium text-gray-300">
      Description
    </label>

    <Field
      as="textarea"
      name="description"
      rows={4}
      placeholder="Describe what needs to be done..."
      className="w-full resize-none rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-emerald-500"
    />

    <ErrorMessage
      name="description"
      component="p"
      className="mt-2 text-sm text-red-400"
    />
  </div>

  {/* Status & Priority */}
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        Task Status
      </label>

      <Field
        as="select"
        name="status"
        className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition focus:border-emerald-500"
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </Field>

      <ErrorMessage
        name="status"
        component="p"
        className="mt-2 text-sm text-red-400"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        Priority
      </label>

      <Field
        as="select"
        name="priority"
        className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition focus:border-emerald-500"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </Field>

      <ErrorMessage
        name="priority"
        component="p"
        className="mt-2 text-sm text-red-400"
      />
    </div>

  </div>

  {/* Due Date & Assignee */}
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        Due Date
      </label>

      <Field
        name="dueDate"
        type="date"
        className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition focus:border-emerald-500"
      />

      <ErrorMessage
        name="dueDate"
        component="p"
        className="mt-2 text-sm text-red-400"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-medium text-gray-300">
        Assign To
      </label>

      <Field
        as="select"
        name="assigneeId"
        className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition focus:border-emerald-500"
      >
        <option value="">Select team member</option>

        {members.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </Field>

      <ErrorMessage
        name="assigneeId"
        component="p"
        className="mt-2 text-sm text-red-400"
      />
    </div>

  </div>

  {/* Actions */}
  <div className="flex flex-col-reverse gap-3 border-t border-white/5 pt-6 sm:flex-row sm:justify-end">

    <button
      type="button"
      onClick={() => navigate(-1)}
      className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
    >
      Cancel
    </button>

    <button
      type="submit"
      className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
    >
      <Plus size={17} />
      Create Task
    </button>

  </div>

</Form>

</Formik>
 
</div>

</>

}

export default TaskForm