import { tasksData } from "../../Data/TaskData"

function TasksList(){

return <>


<section className="mb-8 p-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

  {/* Total Tasks */}
  <article className="group rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/5">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition-all duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      </div>
      <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
        All Tasks
      </span>
    </div>
    <p className="text-sm font-medium text-gray-400">Total Tasks</p>
    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">{tasksData.length}</h3>
    <p className="mt-2 text-xs text-gray-500">All tasks assigned to you</p>
  </article>

  {/* To Do */}
  <article className="group rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/5">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4l2 2" />
        </svg>
      </div>
      <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400">
        Pending
      </span>
    </div>
    <p className="text-sm font-medium text-gray-400">To Do</p>
    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">{ tasksData.filter((task)=> (task.status === "todo")).length }</h3>
    <p className="mt-2 text-xs text-gray-500">Tasks waiting to be started</p>
  </article>

  {/* In Progress */}
  <article className="group rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/5">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-400 transition-all duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v4" />
          <path d="M12 18v4" />
          <path d="M4.93 4.93l2.83 2.83" />
          <path d="M16.24 16.24l2.83 2.83" />
          <path d="M2 12h4" />
          <path d="M18 12h4" />
          <path d="M4.93 19.07l2.83-2.83" />
          <path d="M16.24 7.76l2.83-2.83" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </div>
      <span className="rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-400">
        Active
      </span>
    </div>
    <p className="text-sm font-medium text-gray-400">In Progress</p>
    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">{ tasksData.filter((task)=> (task.status === "in-progress")).length }</h3>
    <p className="mt-2 text-xs text-gray-500">Tasks currently in progress</p>
  </article>

  {/* Completed */}
  <article className="group rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:shadow-xl hover:shadow-green-500/5">
    <div className="mb-4 flex items-center justify-between">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400 transition-all duration-300 group-hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 12 2 2 4-4" />
          <circle cx="12" cy="12" r="10" />
        </svg>
      </div>
      <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-400">
        Finished
      </span>
    </div>
    <p className="text-sm font-medium text-gray-400">Completed</p>
    <h3 className="mt-2 text-3xl font-bold tracking-tight text-white">{ tasksData.filter((task)=> (task.status === "done")).length }</h3>
    <p className="mt-2 text-xs text-gray-500">Successfully completed tasks</p>
  </article>

</section>


</>

}

export default TasksList