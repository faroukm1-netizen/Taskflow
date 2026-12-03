
import type { statCardType } from "../Types/statCard";

function StatCard({
  title,
  value,
  icon: Icon,
  iconColor,
  description,
}: statCardType) {
  return (
    <div className="group rounded-2xl border border-white/5 bg-[#151e19] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:bg-[#17251e] hover:shadow-lg hover:shadow-emerald-500/5">
      {/* Top Section */}
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-md font-medium text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
          {title}
        </h3>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconColor}`}
        >
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
        </div>
      </div>

      {/* Value */}
      <h2 className="text-3xl font-bold tracking-tight text-white">
        {value}
      </h2>

      {/* Description */}
      <p className="mt-2 text-xs text-gray-500 transition-colors duration-300 group-hover:text-gray-400">
        {description}
      </p>
    </div>
  );
}

export default StatCard;
