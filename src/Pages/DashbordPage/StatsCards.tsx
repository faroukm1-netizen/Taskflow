import {
  FolderKanban,
  ListTodo,
  CheckCircle2,
  Clock,
} from "lucide-react";

import { projectsData } from "../../Data/ProjectData";
import { tasksData } from "../../Data/TaskData";
import type { statCardType } from "../../Types/statCard";
import StatCard from "../../Components/StatCard";

const completedTasks = tasksData.filter(
  (task) => task.status === "done"
);

const overdueTasks = tasksData.filter(
  (task) =>
    task.status !== "done" &&
    task.dueDate < "2026-11-21"
);

export const Cards: statCardType[] = [
  {
    value: projectsData.length,
    icon: FolderKanban,
    iconColor: "bg-blue-500/10 text-blue-400",
    title: "Total Projects",
    description: "Total projects created so far",
  },
  {
    value: tasksData.length,
    icon: ListTodo,
    iconColor: "bg-purple-500/10 text-purple-400",
    title: "Total Tasks",
    description: "Tasks across all projects",
  },
  {
    value: completedTasks.length,
    icon: CheckCircle2,
    iconColor: "bg-emerald-500/10 text-emerald-400",
    title: "Completed Tasks",
    description: "Tasks successfully completed",
  },
  {
    value: overdueTasks.length,
    icon: Clock,
    iconColor: "bg-red-500/10 text-red-400",
    title: "Overdue Tasks",
    description: "Tasks that passed their due date",
  },
];


function StatsCards() {
  return (
   
<section className="mb-8 p-8 opacity-0 animate-[slideUp_0.6s_ease-out_forwards]">
  <div className="mb-5 flex items-center justify-between">
    <div>
      <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
        Project Statistics
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        A quick overview of your workspace performance.
      </p>
    </div>

    <span className="hidden rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 sm:inline-flex">
      Live Overview
    </span>
  </div>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
    {Cards.map((card, index) => (
      <div
        key={card.title}
        className="opacity-0 animate-[slideUp_0.6s_ease-out_forwards]"
        style={{ animationDelay: `${index * 0.12}s` }}
      >
        <StatCard {...card} />
      </div>
    ))}
  </div>
</section>

  );
}

export default StatsCards;



