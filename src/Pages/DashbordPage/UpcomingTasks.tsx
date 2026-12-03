import { Link } from "react-router-dom";
import { tasksData } from "../../Data/TaskData";

function UpcomingTasks() {
  const tasks = [...tasksData].sort((a, b) => {
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
  });

  return (
    <section className="p-8 mb-8 opacity-0 animate-[slideUp_0.6s_ease-out_forwards]">
      {/* Section Header */}
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Upcoming Tasks
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Stay on top of your upcoming deadlines and priorities.
          </p>
        </div>

        <Link
        to='/tasks'
          className="w-fit text-sm font-medium text-emerald-400 transition-all duration-300 hover:translate-x-1 hover:text-emerald-300"
        >
          View All Tasks →
        </Link>
      </div>

      {/* Tasks Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tasks.slice(0, 5).map((task, index) => (
          <div
            key={task.id}
            className="opacity-0 animate-[slideUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: `${index * 0.12}s` }}
          >
            <article className="group h-full rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-lg hover:shadow-emerald-500/5">
              {/* Header */}
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                    {task.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-gray-400">
                    {task.description}
                  </p>
                </div>

                <span className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium capitalize text-emerald-400">
                  {task.status}
                </span>
              </div>

              {/* Task Details */}
              <div className="mb-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3 transition-colors duration-300 group-hover:border-white/10">
                  <p className="mb-2 text-xs text-gray-500">Due Date</p>
                  <p className="text-sm font-medium text-gray-200">
                    {task.dueDate}
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3 transition-colors duration-300 group-hover:border-white/10">
                  <p className="mb-2 text-xs text-gray-500">Priority</p>
                  <p className="text-sm font-medium capitalize text-amber-400">
                    {task.priority}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-xs text-gray-500">Task Overview</span>

              
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default UpcomingTasks;