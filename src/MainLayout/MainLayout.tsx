
import { Outlet } from "react-router-dom";
import SideBar from "./../Components/sidebar/SideBar";
import MobileNavigation from "../Components/MobileNavigation";
import { useState } from "react";
import UseProjects from "../Hooks/UseProjects";

function MainLayout() {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const { projects } = UseProjects();

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#0b100e] text-white">
      <SideBar
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
      />

      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto pb-20 lg:pb-0">
        <Outlet
          context={{
            projects,
           
          }}
        />
      </main>

      <MobileNavigation />
    </div>
  );
}

export default MainLayout;
