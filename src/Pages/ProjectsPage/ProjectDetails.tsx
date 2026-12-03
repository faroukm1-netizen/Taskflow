
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  MoreVertical,
  Flag,
  Plus,
  FolderKanban,
  Users,
  Clock3,
  CheckCircle2,
  Pencil,
  Trash2,
  ClipboardList,
} from "lucide-react";

import UseProjects from "../../Hooks/UseProjects";
import useMembers from "../../Hooks/UseMember";
import UseTasks from "../../Hooks/UseTasks";

function ProjectDetails() {
  const { projects } = UseProjects();
  const { id } = useParams();
  const { members } = useMembers();
const { tasks , deleteTask  } = UseTasks()

  const params = projects.find((item) => item.id === id);

  const membersDetails = members.filter((member) =>
    params?.memberIds?.includes(member.id)
  );

const tasksDetails = tasks.filter(
  (task) => task.projectId === params?.id
);



const toDo = tasksDetails.filter((task)=>task.status === "todo")
const inProgress = tasksDetails.filter((task)=>task.status === "in-progress")
const done = tasksDetails.filter((task)=>task.status === "done")




  if (!params) {
    return (
      <main className="flex min-h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10">
          <FolderKanban size={36} className="text-red-400" />
        </div>

        <h2 className="text-2xl font-bold text-white">
          Project Not Found
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          The project you're looking for doesn't exist or may have been removed.
        </p>

        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#07110c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-400"
        >
          <ArrowLeft size={17} />
          Back to Projects
        </Link>
      </main>
    );
  }

  const statusStyles: Record<string, string> = {
    active: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    completed: "border-blue-500/20 bg-blue-500/10 text-blue-400",
    "on-hold": "border-amber-500/20 bg-amber-500/10 text-amber-400",
  };

  const priorityStyles: Record<string, string> = {
    low: "border-sky-500/20 bg-sky-500/10 text-sky-400",
    medium: "border-amber-500/20 bg-amber-500/10 text-amber-400",
    high: "border-red-500/20 bg-red-500/10 text-red-400",
  };

  return (
    <main className="min-h-full p-5 sm:p-8">

      {/* Header */}
      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/projects"
            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-emerald-400"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <p className="mb-2 text-sm font-medium text-emerald-400">
            Workspace / Project Details
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {params.title}
          </h1>

          <p className="mt-2 text-sm text-gray-400">
            View project information and manage your project activities.
          </p>
        </div>

        <span
          className={`w-fit rounded-xl border px-4 py-2.5 text-sm font-semibold capitalize ${
            statusStyles[params.status] ?? statusStyles.active
          }`}
        >
          {params.status}
        </span>
      </header>

      {/* Project Overview */}
      <section className="mb-8 animate-[slideUp_0.6s_ease-out]">
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-white">
            Project Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            General information about this project.
          </p>
        </div>

        <div className="rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-7">

          {/* Description */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <FolderKanban size={18} className="text-emerald-400" />

              <h3 className="text-base font-semibold text-white">
                Description
              </h3>
            </div>

            <p className="max-w-4xl text-sm leading-7 text-gray-400">
              {params.description || "No description provided."}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

            {/* Status */}
            <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-4">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <CheckCircle2 size={17} />
                <span className="text-xs font-medium">Status</span>
              </div>

              <p className="text-base font-semibold capitalize text-white">
                {params.status}
              </p>
            </div>

            {/* Priority */}
            <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-4">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <Flag size={17} />
                <span className="text-xs font-medium">Priority</span>
              </div>

              <span
                className={`inline-flex rounded-lg border px-3 py-1 text-sm font-medium capitalize ${
                  priorityStyles[params.priority] ?? priorityStyles.medium
                }`}
              >
                {params.priority}
              </span>
            </div>

            {/* Start Date */}
            <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-4">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <CalendarDays size={17} />
                <span className="text-xs font-medium">Start Date</span>
              </div>

              <p className="text-base font-semibold text-white">
                {params.startDate}
              </p>
            </div>

            {/* End Date */}
            <div className="rounded-xl border border-white/5 bg-[#0b100e]/60 p-4">
              <div className="mb-3 flex items-center gap-2 text-gray-500">
                <Clock3 size={17} />
                <span className="text-xs font-medium">End Date</span>
              </div>

              <p className="text-base font-semibold text-white">
                {params.endDate}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="mb-8 animate-[slideUp_0.6s_ease-out_0.15s_forwards]">

        {/* Section Header */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Team Members
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              People working together on this project.
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2">
            <Users size={16} className="text-emerald-400" />

            <span className="text-sm font-semibold text-emerald-400">
              {membersDetails.length} Members
            </span>
          </div>
        </div>

        {/* Members Container */}
        {membersDetails.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

            {membersDetails.map((member) => (
              <article
                key={member.id}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/5 bg-[#151e19] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-lg hover:shadow-emerald-500/5"
              >
                {/* Avatar */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-base font-bold uppercase text-emerald-400 transition-transform duration-300 group-hover:scale-105">
                  {member.name.charAt(0)}
                </div>

                {/* Member Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-white transition-colors group-hover:text-emerald-400">
                    {member.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-gray-500">
                    {member.email}
                  </p>

                  <span className="mt-2 inline-flex rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium capitalize text-emerald-400">
                    {member.role}
                  </span>
                </div>
              </article>
            ))}

          </div>
        ) : (

          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#151e19]/50 px-6 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
              <Users size={26} className="text-emerald-400" />
            </div>

            <h3 className="text-base font-semibold text-white">
              No Team Members
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
              No members have been assigned to this project yet.
            </p>
          </div>

        )}
      </section>

      {/* Project Tasks */}
     
{/* Project Tasks */}
<section className="animate-[slideUp_0.6s_ease-out_0.2s_forwards]">

  {/* Tasks Header */}
  <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
    <div>
      <h2 className="text-xl font-semibold text-white">
        Project Tasks
      </h2>

      <p className="mt-1 text-sm text-gray-400">
        Manage and track tasks for this project
      </p>
    </div>

    <Link to='/task/new' className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400">
      <Plus size={18} />
      Add New Task
    </Link >
  </div>

  {/* Tasks Grid */}
  {tasksDetails.length > 0 ? (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

      {tasksDetails.map((task) => {

        const assignedMember = members.find(
          (member) => member.id === task.assigneeId
        );

        const taskStatusStyles: Record<string, string> = {
          todo: "border-amber-500/20 bg-amber-500/10 text-amber-400",
          "in-progress": "border-blue-500/20 bg-blue-500/10 text-blue-400",
          done: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        };

        const taskPriorityStyles: Record<string, string> = {
          low: "bg-sky-500/10 text-sky-400",
          medium: "bg-amber-500/10 text-amber-400",
          high: "bg-red-500/10 text-red-400",
        };

        return (
          <article
            key={task.id}
            className="group rounded-2xl border border-[#26352d] bg-[#151e19] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-[#17251e] hover:shadow-lg hover:shadow-emerald-500/5"
          >

            {/* Status */}
            <div className="flex items-start justify-between gap-3">
              <span
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize ${
                  taskStatusStyles[task.status] ?? ""
                }`}
              >
                {task.status.replace("-", " ")}
              </span>

              <button className="text-gray-400 transition hover:text-white">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Task Information */}
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-white transition group-hover:text-emerald-400">
                {task.title}
              </h3>

              <p className="mt-2 line-clamp-3 min-h-\[60px\] text-sm leading-6 text-gray-400">
                {task.description}
              </p>
            </div>

            {/* Priority & Due Date */}
            <div className="mt-5 flex flex-wrap items-center gap-2">

              <span
                className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                  taskPriorityStyles[task.priority] ?? ""
                }`}
              >
                <Flag size={13} className="mr-1 inline" />
                {task.priority} Priority
              </span>

              <span className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-400">
                <CalendarDays size={13} />
                {new Date(task.dueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>

            </div>

            {/* Assignee */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#26352d] pt-4">

              <div className="flex min-w-0 items-center gap-2">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold uppercase text-emerald-400">
                  {assignedMember?.name?.charAt(0) ?? "?"}
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">
                    Assigned to
                  </p>

                  <p className="truncate text-sm font-medium text-gray-200">
                    {assignedMember?.name ?? "Unassigned"}
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2">

  {/* Edit Button */}
  <Link 
  to={`/task/${task.id}/Details`}
    className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-400 transition hover:bg-blue-500/20"
    title="Edit Task"

  >
    <Pencil size={16} />
  </Link>
 

  {/* Delete Button */}
  <button
  onClick={()=> deleteTask(task.id) }
    className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 transition hover:bg-red-500/20"
    title="Delete Task"
  >
    <Trash2 size={16} />
  </button>

</div>

            </div>

          </article>
        );
      })}

    </div>
  ) : (

    /* Empty State */
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#151e19]/50 px-6 py-12 text-center">

      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
        <CheckCircle2 size={26} className="text-emerald-400" />
      </div>

      <h3 className="text-base font-semibold text-white">
        No Tasks Yet
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500">
        There are no tasks assigned to this project yet. Start by adding your first task.
      </p>

    </div>

  )}

{/* Kanban Board */}
<section className="mt-8 space-y-5">

  {/* Section Header */}
  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <h2 className="text-xl font-bold text-white">
      Kanban Board 
      </h2>

      <p className="mt-1 text-sm text-gray-400">
        Manage and track your Kanban Board
      </p>
    </div>

  </div>

  {/* Kanban Columns */}
  <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

    {/* ==================== TODO ==================== */}
    <div className="min-w-0 rounded-2xl border border-white/5 bg-[#111713] p-4">

      {/* Column Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-lg shadow-sky-400/20" />

          <h3 className="font-semibold text-white">
            To Do
          </h3>

          <span className="rounded-lg bg-white/5 px-2 py-0.5 text-xs font-medium text-gray-400">
            {tasksDetails.filter((task)=> task.status === "todo").length}
          </span>
        </div>

    
      </div>

      {/* Tasks */}
      <div className="space-y-3">

        {/* Task Card */}
     
     {toDo.length > 0 ? toDo.map((item)=> (   <article className="group rounded-xl border border-white/5 bg-[#151e19] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-sky-500/20 hover:bg-[#172019] hover:shadow-lg hover:shadow-black/10" key={item.id} >

          <div className="mb-3 flex items-start justify-between gap-3">
            <span className="rounded-md bg-red-500/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-red-400">
              {item.priority}
            </span>

            <button
              type="button"
              className="rounded-lg p-1.5 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:bg-white/5 hover:text-gray-300"
            >
              <MoreVertical size={16} />
            </button>
          </div>

          <h4 className="text-sm font-semibold leading-5 text-white">
           {item.title}
          </h4>

          <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">
           {item.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-[10px] font-bold text-emerald-400">
                {item.title.charAt(0)}
              </div>
            </div>

            <span className="text-[11px] text-gray-600">
             {item.dueDate}
            </span>

          </div>

        </article>) ) : (<div className="flex min-h-55 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/2 px-6 text-center">
  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
    <ClipboardList className="h-6 w-6" />
  </div>

  <h4 className="text-sm font-semibold text-white">
    No tasks yet
  </h4>

  <p className="mt-1 max-w-55 text-xs leading-5 text-gray-500">
    Tasks added to this column will appear here.
  </p>
</div> ) }


      </div>
    </div>


    {/* ==================== IN PROGRESS ==================== */}
    <div className="min-w-0 rounded-2xl border border-white/5 bg-[#111713] p-4">

      {/* Column Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-lg shadow-amber-400/20" />

          <h3 className="font-semibold text-white">
            In Progress
          </h3>

          <span className="rounded-lg bg-white/5 px-2 py-0.5 text-xs font-medium text-gray-400">
              {tasksDetails.filter((task)=> task.status === "in-progress").length}
          </span>
        </div>

    
      </div>

      {/* Tasks */}
      <div className="space-y-3">

      {inProgress.length > 0? inProgress.map((item)=> (  <article className="group rounded-xl border border-white/5 bg-[#151e19] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-amber-500/20 hover:bg-[#172019] hover:shadow-lg hover:shadow-black/10" key={item.id} >

          <div className="mb-3 flex items-start justify-between gap-3">
            <span className="rounded-md bg-yellow-500/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-yellow-400">
              {item.priority}
            </span>

            <button
              type="button"
              className="rounded-lg p-1.5 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:bg-white/5 hover:text-gray-300"
            >
              <MoreVertical size={16} />
            </button>
          </div>

          <h4 className="text-sm font-semibold leading-5 text-white">
            {item.title}
          </h4>

          <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">
          {item.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-[10px] font-bold text-emerald-400">
                {item.title.charAt(0)}
              </div>

             
            </div>

            <span className="text-[11px] text-gray-600">
             {item.dueDate}
            </span>

          </div>

        </article>) ) : (<div className="flex min-h-45 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/2 px-6 text-center">
  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
    <ClipboardList className="h-6 w-6" />
  </div>

  <h4 className="text-sm font-semibold text-white">
    No tasks yet
  </h4>

  <p className="mt-1 max-w-45 text-xs leading-5 text-gray-500">
    Tasks added to this column will appear here.
  </p>
</div>) }

      </div>
    </div>


    {/* ==================== DONE ==================== */}
    <div className="min-w-0 rounded-2xl border border-white/5 bg-[#111713] p-4">

      {/* Column Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/20" />

          <h3 className="font-semibold text-white">
            Done
          </h3>

          <span className="rounded-lg bg-white/5 px-2 py-0.5 text-xs font-medium text-gray-400">
             {tasksDetails.filter((task)=> task.status === "done").length}
          </span>
        </div>

    
      </div>

      {/* Tasks */}
      <div className="space-y-3">

        <div className="space-y-3">

      {done.length > 0? done.map((item)=> (  <article className="group rounded-xl border border-white/5 bg-[#151e19] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-amber-500/20 hover:bg-[#172019] hover:shadow-lg hover:shadow-black/10" key={item.id} >

          <div className="mb-3 flex items-start justify-between gap-3">
            <span className="rounded-md bg-yellow-500/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-yellow-400">
              {item.priority}
            </span>

            <button
              type="button"
              className="rounded-lg p-1.5 text-gray-600 opacity-0 transition group-hover:opacity-100 hover:bg-white/5 hover:text-gray-300"
            >
              <MoreVertical size={16} />
            </button>
          </div>

          <h4 className="text-sm font-semibold leading-5 text-white">
            {item.title}
          </h4>

          <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">
          {item.description}
          </p>

          <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3">

            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-[10px] font-bold text-emerald-400">
                {item.title.charAt(0)}
              </div>

             
            </div>

            <span className="text-[11px] text-gray-600">
             {item.dueDate}
            </span>

          </div>

        </article>) ) : (<div className="flex min-h-45 flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/2 px-6 text-center">
  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
    <ClipboardList className="h-6 w-6" />
  </div>

  <h4 className="text-sm font-semibold text-white">
    No tasks yet
  </h4>

  <p className="mt-1 max-w-45 text-xs leading-5 text-gray-500">
    Tasks added to this column will appear here.
  </p>
</div>) }

      </div>

      </div>
    </div>

  </div>
</section>

</section>


    </main>
  );
}

export default ProjectDetails;
