
import { Link } from "react-router-dom";
import useMembers from "../../Hooks/UseMember";


function MembersList() {

const {members,deleteMember} = useMembers()

  return (
    <section className="mb-8 w-full p-6 sm:p-8">
      {/* Section Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Team Members
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Your workspace team and their assigned roles.
          </p>
        </div>

        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
          {members.length} Members
        </span>
      </div>

      {/* Members Grid */}
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {members.map((member) => (
          <article
            key={member.id}
            className="group flex min-w-0 flex-col rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-xl hover:shadow-emerald-500/5"
          >
            {/* Member Info */}
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 text-lg font-bold uppercase text-emerald-400 transition-all duration-300 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/15">
                {member.name.charAt(0)}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-semibold text-white transition-colors duration-300 group-hover:text-emerald-400">
                  {member.name}
                </h3>

                <p className="mt-1 truncate text-sm text-gray-500">
                  {member.email}
                </p>
              </div>
            </div>

            {/* Member Role */}
            <div className="mb-5 flex items-center justify-between rounded-xl border border-white/5 bg-[#0b100e]/60 p-3">
              <span className="text-sm font-medium text-gray-500">
                Role
              </span>

              <span className="max-w-[65%] truncate rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold capitalize text-emerald-400">
                {member.role}
              </span>
            </div>

            {/* Actions */}
            <div className="mt-auto flex items-center gap-3 border-t border-white/5 pt-4">
              <Link
               to={`/members/${member.id}/edit`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-emerald-500/30 hover:bg-emerald-500/10 hover:text-emerald-400"
              >
                <span className="text-base">✎</span>
                Edit
              </Link>

              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500/10 bg-red-500/5 py-2.5 text-sm font-medium text-red-400 transition-all duration-300 hover:border-red-500/30 hover:bg-red-500/10"
                onClick={()=>deleteMember(member.id)}
              >
                <span className="text-lg leading-none">×</span>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default MembersList;
