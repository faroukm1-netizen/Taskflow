
import { useState } from "react";
import UseProjects from "../../Hooks/UseProjects";
import { Link } from "react-router-dom";

function SearchPage() {
  const [input, setInput] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [Priority, setPriority] = useState<string>("");

const {projects , deleteFromProject} = UseProjects()

  const filteredProjects = projects.filter((project) => {
    const handleSearch = project.title
      .toLocaleLowerCase()
      .includes(input.toLocaleLowerCase());

    const searchOptions = status === "" || project.status === status;

    const searchPriority =
      Priority === "" || project.priority === Priority;

    return handleSearch && searchOptions && searchPriority;
  });

  return (
    <>
      <main className="min-h-full p-5 sm:p-8">
        {/* Page Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-emerald-400">
              Workspace
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Search Projects
            </h1>
            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              Find, filter, and manage your workspace projects.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-white/5 bg-[#151e19] px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-sm text-gray-300">
              {filteredProjects.length} Projects Found
            </span>
          </div>
        </header>

        {/* Search & Filters */}
        <section className="mb-8 opacity-0 animate-[slideUp_0.6s_ease-out_forwards]">
          <div className="rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-6">
            <div className="mb-5">
              <h2 className="text-base font-semibold text-white">
                Find Projects
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Use search and filters to narrow down your results.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {/* Search */}
              <div className="relative xl:col-span-2">
                <input
                  type="search"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Search projects by title..."
                  className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 pl-11 text-sm text-white outline-none transition-all duration-300 placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10"
                />

                <svg
                  className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
                  />
                </svg>
              </div>

              {/* Status */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10"
              >
                <option value="">All Status</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="on-hold">On Hold</option>
              </select>

              {/* Priority */}
              <select
                value={Priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0b100e] px-4 py-3 text-sm text-gray-300 outline-none transition-all duration-300 focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/10"
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Active Filters */}
            {(input || status || Priority) && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/5 pt-4">
                <span className="text-xs text-gray-500">
                  Active filters:
                </span>

                {input && (
                  <span className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    Search: {input}
                  </span>
                )}

                {status && (
                  <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs capitalize text-emerald-400">
                    {status}
                  </span>
                )}

                {Priority && (
                  <span className="rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs capitalize text-amber-400">
                    {Priority} Priority
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setInput("");
                    setStatus("");
                    setPriority("");
                  }}
                  className="ml-auto text-xs font-medium text-gray-400 transition-colors hover:text-emerald-400"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Projects */}
        <section className="opacity-0 animate-[slideUp_0.6s_ease-out_0.15s_forwards]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">
                All Projects
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Browse your matching projects.
              </p>
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filteredProjects.map((item, index) => (
                <div
  key={item.id}
  style={{ animationDelay: `${index * 0.08}s` }}
  className="group flex flex-col rounded-2xl border border-white/5 bg-[#151e19] p-5 opacity-0 animate-[slideUp_0.5s_ease-out_forwards] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-xl hover:shadow-emerald-500/5"
>
  {/* Header */}
  <div className="mb-5 flex items-start justify-between gap-3">
    <div className="min-w-0">
      <h3 className="truncate text-lg font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
        {item.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">
        {item.description}
      </p>
    </div>

    <span className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium capitalize text-emerald-400">
      {item.status}
    </span>
  </div>

  {/* Priority */}
  <div className="mb-5 flex items-center justify-between">
    <span className="text-sm text-gray-500">
      Priority
    </span>

    <span className="rounded-md border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-medium capitalize text-amber-400">
      {item.priority}
    </span>
  </div>

  {/* Dates */}
  <div className="mb-5 grid grid-cols-2 gap-3">
    <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3">
      <p className="mb-2 text-xs text-gray-500">
        Start Date
      </p>

      <p className="text-sm font-medium text-gray-200">
        {item.startDate}
      </p>
    </div>

    <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3">
      <p className="mb-2 text-xs text-gray-500">
        End Date
      </p>

      <p className="text-sm font-medium text-gray-200">
        {item.endDate}
      </p>
    </div>
  </div>

  {/* Members */}
  <div className="mb-5 flex items-center justify-between">
    <span className="text-sm text-gray-500">
      Team Members
    </span>

    <span className="text-sm font-medium text-gray-300">
      {item.memberIds?.length} Members
    </span>
  </div>

  {/* Footer */}
  <div className="mt-auto border-t border-white/5 pt-4">
    <div className="flex gap-2">
      <Link
        to={`/projects/${item.id}/Details`}
        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 py-2.5 text-sm font-medium text-emerald-400 transition-all duration-300 hover:border-emerald-500/40 hover:bg-emerald-500/10"
      >
        View Details

        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>

      <button
        type="button"
        onClick={() => deleteFromProject(item.id)}
        className="flex items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-2.5 text-sm font-medium text-red-400 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10"
      >
        Delete
      </button>
    </div>
  </div>
</div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#151e19]/50 px-6 py-16 text-center">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                <svg
                  className="h-8 w-8 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m16 16 4 4"
                  />
                </svg>
              </div>

              <h3 className="text-lg font-semibold text-white">
                No Projects Found
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
                We couldn't find any projects matching your search or filters.
                Try changing your search criteria.
              </p>

              <button
                type="button"
                onClick={() => {
                  setInput("");
                  setStatus("");
                  setPriority("");
                }}
                className="mt-6 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#07110c] transition-all duration-300 hover:bg-emerald-400"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default SearchPage;
