
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  UserRound,
} from "lucide-react";

const navigationItems = [
  {
    name: "Home",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Projects",
    path: "/projects",
    icon: FolderKanban,
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: CheckSquare,
  },
  {
    name: "Members",
    path: "/members",
    icon: Users,
  },
  {
    name: "Profile",
    path: "/profile",
    icon: UserRound,
  },
];

function MobileNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-white/[0.07] bg-[#111a15]/95 px-2 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] shadow-[0_-10px_35px_rgba(0,0,0,0.25)] backdrop-blur-xl lg:hidden">

      <div className="mx-auto flex max-w-lg items-center justify-around">

        {navigationItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `group relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-xl py-2 transition-all duration-300 ${
                isActive
                  ? "text-emerald-400"
                  : "text-gray-500 hover:text-gray-200"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute -top-2 h-0.75 w-8 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
                )}

                <span
                  className={`transition-all duration-300 ${
                    isActive
                      ? "scale-110"
                      : "group-hover:scale-110 group-active:scale-90"
                  }`}
                >
                  <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
                </span>

                <span
                  className={`text-[10px] font-medium transition-all duration-300 ${
                    isActive ? "text-emerald-400" : ""
                  }`}
                >
                  {name}
                </span>
              </>
            )}
          </NavLink>
        ))}

      </div>
    </nav>
  );
}

export default MobileNavigation;
