
import {
  Mail,
  CalendarDays,
  UserRound,
  ShieldCheck,
  Activity,
  Sparkles,

} from "lucide-react";

function ProfileHeader() {
  return (
    <div className="w-full space-y-8 pb-10 p-4 text-white sm:p-8">

      {/* Page Header */}
      <div className="animate-[fadeIn_0.5s_ease-out] space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-emerald-400">My Profile</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          My Profile
        </h1>

        <p className="text-sm text-gray-500">
          Manage your personal information and track your workspace activity.
        </p>
      </div>

      {/* Profile Header */}
      <section className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#151e19] shadow-lg transition-all duration-500 hover:border-emerald-500/30 hover:shadow-[0_15px_50px_rgba(16,185,129,0.08)]">

        {/* Cover Image */}
        <div className="relative h-40 overflow-hidden sm:h-52">
          <img
            src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85"
            alt="Profile cover"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-[#151e19] via-[#0b100e]/30 to-transparent" />
          <div className="absolute inset-0 bg-emerald-950/20" />
        </div>

        <div className="relative px-6 pb-7 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:text-left">

              {/* Avatar */}
              <div className="group/avatar relative  -mt-16">
                <div className="h-28 w-28 overflow-hidden rounded-4xl border-[5px] border-[#151e19] bg-[#1d3027] shadow-xl transition-all duration-500 group-hover/avatar:border-emerald-500/40 group-hover/avatar:shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=85"
                    alt="Profile avatar"
                    className="h-full  w-full object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                  />
                </div>

                <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full border-4 border-[#151e19] bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.6)]" />
              </div>

              {/* User Info */}
              <div className="space-y-3 sm:pb-1">
                <div>
                  <h2 className="text-2xl font-bold transition-colors duration-300 group-hover:text-emerald-300">
                    Mohamed Farouk
                  </h2>

                  <p className="mt-1 text-sm text-gray-400">
                    Frontend Developer
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-gray-500 sm:justify-start">
                  <span className="flex items-center gap-1.5 transition-colors hover:text-emerald-400">
                    <Mail className="h-3.5 w-3.5" />
                    mohamed@example.com
                  </span>

                  <span className="flex items-center gap-1.5 transition-colors hover:text-emerald-400">
                    <CalendarDays className="h-3.5 w-3.5" />
                    Joined November 2026
                  </span>
                </div>
              </div>
            </div>

          
          </div>
        </div>
      </section>

      {/* Activity Stats */}
     

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Personal Information */}
        <section className="group space-y-5 rounded-2xl border border-white/[0.07] bg-[#151e19] p-6 transition-all duration-300 hover:border-emerald-500/20 hover:shadow-[0_12px_35px_rgba(16,185,129,0.05)] xl:col-span-2">

          <div className="flex items-center justify-between border-b border-white/6 pb-5">
            <div>
              <h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-300">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Your personal details and contact information.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              <UserRound className="h-5 w-5" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {[
              { label: "Full Name", value: "Mohamed Farouk" },
              { label: "Email Address", value: "mohamed@example.com" },
              { label: "Job Title", value: "Frontend Developer" },
              { label: "Phone Number", value: "Not provided" },
            ].map((item) => (
              <div key={item.label} className="group/field space-y-2">
                <label className="text-xs font-medium text-gray-400 transition-colors group-hover/field:text-emerald-400">
                  {item.label}
                </label>
                <div className="rounded-xl border border-white/[0.07] bg-[#0f1712] px-4 py-3 text-sm text-gray-200 transition-all duration-300 group-hover/field:border-emerald-500/30 group-hover/field:bg-[#111d16]">
                  {item.value}
                </div>
              </div>
            ))}

            <div className="group/field space-y-2 sm:col-span-2">
              <label className="text-xs font-medium text-gray-400 transition-colors group-hover/field:text-emerald-400">
                Bio
              </label>
              <div className="min-h-24 rounded-xl border border-white/[0.07] bg-[#0f1712] px-4 py-3 text-sm leading-6 text-gray-400 transition-all duration-300 group-hover/field:border-emerald-500/30 group-hover/field:bg-[#111d16]">
                Passionate about building modern web applications and creating
                meaningful digital experiences.
              </div>
            </div>

          </div>
        </section>

        {/* Account Information */}
        <section className="group space-y-5 rounded-2xl border border-white/[0.07] bg-[#151e19] p-6 transition-all duration-300 hover:border-emerald-500/20 hover:shadow-[0_12px_35px_rgba(16,185,129,0.05)]">

          <div className="border-b border-white/6 pb-5">
            <h3 className="text-lg font-semibold transition-colors group-hover:text-emerald-300">
              Account Overview
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Your workspace account details.
            </p>
          </div>

          <div className="space-y-5">

            <div className="group/item flex items-center gap-3 rounded-xl p-2 transition-all duration-300 hover:translate-x-1 hover:bg-white/3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-all duration-300 group-hover/item:scale-110">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Account Role</p>
                <p className="mt-1 text-sm font-medium text-gray-200">Administrator</p>
              </div>
            </div>

            <div className="group/item flex items-center gap-3 rounded-xl p-2 transition-all duration-300 hover:translate-x-1 hover:bg-white/3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover/item:scale-110">
                <CalendarDays className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Member Since</p>
                <p className="mt-1 text-sm font-medium text-gray-200">November 2026</p>
              </div>
            </div>

            <div className="group/item flex items-center gap-3 rounded-xl p-2 transition-all duration-300 hover:translate-x-1 hover:bg-white/3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover/item:scale-110">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Account Status</p>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-emerald-400">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Active
                </p>
              </div>
            </div>

          </div>

          <div className="group/tip relative overflow-hidden rounded-xl border border-emerald-500/10 bg-emerald-500/4 p-4 transition-all duration-300 hover:border-emerald-500/30 hover:bg-emerald-500/8">
            <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-emerald-500/10 blur-xl transition-all duration-500 group-hover/tip:scale-150" />

            <div className="relative flex items-center gap-2 text-emerald-400">
              <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover/tip:rotate-12" />
              <span className="text-xs font-semibold">Workspace Member</span>
            </div>

            <p className="relative mt-2 text-xs leading-5 text-gray-500">
              You're part of a productive workspace. Keep building great things!
            </p>
          </div>

        </section>
      </div>
    </div>
  );
}

export default ProfileHeader;
