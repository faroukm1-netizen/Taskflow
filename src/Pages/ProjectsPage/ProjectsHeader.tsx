import { Link } from "react-router-dom"

function ProjectsHeader(){

return <>
<header className="mb-8 p-8 flex animate-[slideUp_0.6s_ease-out] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <p className="mb-1 text-sm font-medium text-emerald-400">
      Workspace
    </p>

    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
      Projects
    </h1>

    <p className="mt-2 max-w-2xl text-sm text-gray-400 sm:text-base">
      Manage your projects, track progress, and keep your team organized.
    </p>
  </div>

  <Link
    to='/projects/new'
    className="group inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#07110c] shadow-lg shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400 hover:shadow-emerald-500/20"
  >
    <span className="text-lg leading-none transition-transform duration-300 group-hover:rotate-90">
      +
    </span>
    New Project
  </Link>
</header>
</>


}

export default ProjectsHeader