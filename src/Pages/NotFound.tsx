import { Link } from "react-router-dom"

function NotFound(){

return <>
<div className="min-h-screen bg-[#0b100e] px-6 py-10 text-white">
  <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl items-center justify-center">
    <div className="w-full text-center">

      {/* 404 */}
      <div className="relative mb-8">
        <span className="text-[clamp(7rem,20vw,12rem)] font-black leading-none tracking-tighter text-emerald-500/10">
          404
        </span>

   
      </div>

      {/* Content */}
      <div className="mx-auto max-w-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Page Not Found
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Looks like you took a wrong turn.
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to your workspace.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to='/dashboard'
            className="w-full rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#07100c] transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.18)] sm:w-auto"
          >
            Back to Dashboard
          </Link>

        </div>
      </div>

      {/* Bottom decoration */}
      <div className="mx-auto mt-16 flex max-w-md items-center gap-3">
        <div className="h-px flex-1 bg-white/5" />
        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/40" />
        <div className="h-px flex-1 bg-white/5" />
      </div>

    </div>
  </div>
</div>
</>

}

export default NotFound