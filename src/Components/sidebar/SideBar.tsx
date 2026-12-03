
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Users,
  UserRound,
  LogOut,
  CheckCheck,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

interface SideBarProps {
  isOpen?: boolean;
  isCollapsed?: boolean;
  onClose?: () => void;
  onToggleCollapse?: () => void;
}

function SideBar({
  isOpen = false,
  isCollapsed = false,
  onClose,
  onToggleCollapse,
}: SideBarProps) {
  const navigate = useNavigate();

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Projects", path: "/projects", icon: FolderKanban },
    { name: "My Tasks", path: "/tasks", icon: CheckSquare },
    { name: "Team Members", path: "/members", icon: Users },
    { name: "Profile", path: "/profile", icon: UserRound },
  ];

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white\/\[0\.06\] bg-[#151e19] px-4 py-7 transition-all duration-300 lg:sticky lg:top-0 lg:h-dvh ${
          isCollapsed ? "w-20" : "w-72"
        } ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div
          className={`mb-12 flex items-center ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 shadow-lg shadow-emerald-500/20">
              <CheckCheck size={25} className="text-[#07130e]" />
            </div>

            {!isCollapsed && (
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  Task<span className="text-emerald-400">Flow</span>
                </h1>
                <p className="text-[11px] text-gray-500">
                  Project Management
                </p>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white lg:hidden"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Collapse Button - Desktop */}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="mb-6 hidden items-center justify-center gap-3 rounded-xl border border-white\/\[0\.06\] p-3 text-gray-400 transition hover/:bg-white\/\[0\.05\] hover:text-white lg:flex"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? (
            <PanelLeftOpen size={19} />
          ) : (
            <>
              <PanelLeftClose size={19} />
              <span className="text-sm">Collapse Sidebar</span>
            </>
          )}
        </button>

        {/* Navigation Label */}
        {!isCollapsed && (
          <div className="mb-4 px-3">
            <p className="text-[11px] font-semibold uppercase tracking-[2px] text-gray-500">
              Workspace
            </p>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/dashboard"}
                onClick={onClose}
                title={isCollapsed ? link.name : undefined}
                className={({ isActive }) =>
                  `group flex items-center rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                    isCollapsed ? "justify-center" : "gap-3"
                  } ${
                    isActive
                      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 shadow-sm shadow-emerald-500/5"
                      : "border-transparent text-gray-400 hover/:bg-white\/\[0\.04\] hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={19}
                      className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive ? "text-emerald-400" : ""
                      }`}
                    />

                    {!isCollapsed && <span>{link.name}</span>}

                    {isActive && !isCollapsed && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto border-t border-white\/\[0\.06\] pt-5">
          <div
            className={`mb-5 flex items-center rounded-xl bg-white\/\[0\.03\] p-3 ${
              isCollapsed ? "justify-center" : "gap-3"
            }`}
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
              <UserRound size={19} className="text-emerald-400" />
            </div>

            {!isCollapsed && (
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-white">
                  Mohamed Farouk
                </h3>
                <p className="text-xs text-gray-500">Administrator</p>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`group flex w-full items-center rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-400 ${
              isCollapsed ? "justify-center" : "gap-3"
            }`}
          >
            <LogOut
              size={19}
              className="shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
            />

            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default SideBar;
