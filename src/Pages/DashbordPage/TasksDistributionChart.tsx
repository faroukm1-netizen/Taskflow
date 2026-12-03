
import { tasksData } from "../../Data/TaskData";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

function TasksDistributionChart() {
  const chartData = [
    {
      name: "To Do",
      value: tasksData.filter((task) => task.status === "todo").length,
      color: "#f59e0b",
    },
    {
      name: "In Progress",
      value: tasksData.filter((task) => task.status === "in-progress").length,
      color: "#3b82f6",
    },
    {
      name: "Done",
      value: tasksData.filter((task) => task.status === "done").length,
      color: "#10b981",
    },
  ];

  return (
    <section  className=" p-8 mb-8 opacity-0 animate-[slideUp_0.6s_ease-out_forwards]">
      {/* Section Header */}
      <div className="mb-5">
        <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          Tasks Distribution
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Overview of tasks grouped by their current status.
        </p>
      </div>

      {/* Chart Card */}
      <div className="rounded-2xl border border-white/5 bg-[#151e19] p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">
              Task Status Overview
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Distribution across all tasks
            </p>
          </div>

          <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            {tasksData.length} Total Tasks
          </span>
        </div>

        {/* Doughnut Chart */}
        <div className="h-72 w-full sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={110}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
                stroke="none"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: "#151e19",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "#fff",
                }}
                itemStyle={{ color: "#fff" }}
                formatter={(value) => [`${value} Tasks`, "Count"]}
              />

              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                iconSize={8}
                wrapperStyle={{
                  fontSize: "12px",
                  color: "#9ca3af",
                  paddingTop: "15px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

export default TasksDistributionChart;
