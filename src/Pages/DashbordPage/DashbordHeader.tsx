function DashboardHeader() {
  return (
    <header className="mb-8 p-8 flex animate-[slideUp_0.6s_ease-out] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="mb-1 text-sm font-medium text-emerald-400 transition-colors duration-300 hover:text-emerald-300">
          Overview
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-white transition-transform duration-300 hover:translate-x-1 sm:text-4xl">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-400 sm:text-base">
          Welcome back, Mohamed. Here&apos;s what&apos;s happening with your
          projects.
        </p>
      </div>

     
    </header>
  );
}

export default DashboardHeader;