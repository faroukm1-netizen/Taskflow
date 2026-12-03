function TasksHeader(){

    return <>
    
<header className="mb-8 p-8 flex animate-[slideUp_0.6s_ease-out] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <p className="mb-1 text-sm font-medium text-emerald-400">
      Workspace
    </p>

    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
      My Tasks
    </h1>

    <p className="mt-2 max-w-2xl text-sm text-gray-400 sm:text-base">
      Track your assigned tasks, manage priorities, and stay on top of your deadlines.
    </p>
  </div>
<div className="group flex w-fit items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-400 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-emerald-500/15 hover:shadow-lg hover:shadow-emerald-500/10">
  <span className="h-2 w-2 rounded-full bg-emerald-400 transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_10px_#10b981]"></span>
  Personal Workspace
</div>
</header>

    </>

}

export default TasksHeader