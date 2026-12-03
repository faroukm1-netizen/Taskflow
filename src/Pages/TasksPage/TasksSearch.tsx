
import { useState } from "react";
import { tasksData } from "../../Data/TaskData";

function TasksSearch() {
  const [input, setInput] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [priority, setPriority] = useState<string>("");

  const searchFiltre = tasksData.filter((task) => {
    const tasks = task.title
      .toLocaleLowerCase()
      .includes(input.toLocaleLowerCase());

    const statusSearch = status === "" || task.status === status;
    const prioritySearch = priority === "" || task.priority === priority;

    return tasks && statusSearch && prioritySearch;
  });

  const handleSearch = () => {
    setInput("");
    setStatus("");
    setPriority("");
  };

  return (
    <>
      {/* Search & Filters */}
      <section className="mb-8 px-5 opacity-0 animate-[slideUp_0.6s_ease-out_forwards] sm:px-8">
        <div className="mb-5">
          <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Search & Filters
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Find your tasks quickly and filter them by status or priority.
          </p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Search */}
            <div className="md:col-span-3">
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Search Tasks
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                  🔍
                </span>

                <input
                  type="search"
                  placeholder="Search by task title..."
                  className="w-full rounded-xl border border-white/10 bg-[#0b100e] py-3 pl-11 pr-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Status
              </label>

              <select
                className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-300">
                Priority
              </label>

              <select
                className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                type="button"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
                onClick={handleSearch}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Tasks List */}
      <section className="mb-8 px-5 sm:px-8">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
              My Tasks
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Tasks currently assigned to you.
            </p>
          </div>

          <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            {searchFiltre.length} Tasks
          </span>
        </div>

        {searchFiltre.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#151e19] px-6 py-16 text-center animate-[slideUp_0.5s_ease-out]">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-3xl">
              🔍
            </div>

            <h3 className="text-lg font-semibold text-white">
              No Tasks Found
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
              We couldn't find any tasks matching your search or selected
              filters. Try adjusting your search or clearing the filters.
            </p>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {searchFiltre.map((card) => (
              <article
                className="group flex flex-col rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-xl hover:shadow-emerald-500/5"
                key={card.id}
              >
                {/* Card Header */}
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                      {card.title}
                    </h3>
                  </div>

                  <span className="shrink-0 rounded-lg border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-medium capitalize text-amber-400">
                    {card.priority}
                  </span>
                </div>

                {/* Description */}
                <p className="mb-5 line-clamp-2 text-sm leading-6 text-gray-400">
                  {card.description}
                </p>

                {/* Status */}
                <div className="mb-5 flex items-center justify-between rounded-xl border border-white/5 bg-[#0b100e]/60 p-3">
                  <span className="text-sm text-gray-500">
                    Status
                  </span>

                  <span className="rounded-lg border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-xs font-medium capitalize text-sky-400">
                    {card.status}
                  </span>
                </div>

                {/* Card Footer */}
                <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                  <div>
                    <p className="text-xs text-gray-500">
                      Due Date
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-300">
                      {card.dueDate}
                    </p>
                  </div>

                
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default TasksSearch;
