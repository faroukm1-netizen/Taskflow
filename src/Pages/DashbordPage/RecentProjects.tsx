import { Link } from "react-router-dom";
import { projectsData } from "../../Data/ProjectData";

function RecentProjects() {



  return (
    <section className="mb-8 opacity-0 p-8 animate-[slideUp_0.6s_ease-out_forwards]">
      {/* Section Header */}
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Recent Projects
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Keep track of your latest projects and their progress.
          </p>
        </div>

        <Link
        to={'/projects'}
          type="button"
          className="w-fit text-sm font-medium text-emerald-400 transition-all duration-300 hover:translate-x-1 hover:text-emerald-300"
        >
          View All Projects →
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projectsData.slice(1, 6).map((project, index) => (
          <div
            key={project.id}
            className="opacity-0 animate-[slideUp_0.6s_ease-out_forwards]"
            style={{ animationDelay: `${index * 0.12}s` }}
          >
            <article className="group h-full rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-lg hover:shadow-emerald-500/5">

              {/* Header */}
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-gray-400">
                    {project.description}
                  </p>
                </div>

                <span className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium capitalize text-emerald-400">
                  {project.status}
                </span>
              </div>

              {/* Priority */}
              <div className="mb-5 flex items-center gap-2">
                <span className="text-xs font-medium text-gray-500">
                  Priority
                </span>

                <span className="rounded-md border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-xs font-medium capitalize text-red-400">
                  {project.priority}
                </span>
              </div>

              {/* Dates */}
              <div className="mb-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3 transition-colors duration-300 group-hover:border-white/10">
                  <p className="mb-2 text-xs text-gray-500">
                    Start Date
                  </p>

                  <p className="text-sm font-medium text-gray-200">
                    {project.startDate}
                  </p>
                </div>

                <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-3 transition-colors duration-300 group-hover:border-white/10">
                  <p className="mb-2 text-xs text-gray-500">
                    End Date
                  </p>

                  <p className="text-sm font-medium text-gray-200">
                    {project.endDate}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-xs text-gray-500">
                  Project Overview
                </span>

               
              </div>

            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentProjects;
