import DashboardHeader from "./DashbordHeader"
import RecentProjects from "./RecentProjects"
import StatsCards from "./StatsCards"
import TasksDistributionChart from "./TasksDistributionChart"
import UpcomingTasks from "./UpcomingTasks"

function DashbordPage(){

    return <>
    <DashboardHeader />
    <StatsCards />
    <RecentProjects />
    <UpcomingTasks />
    <TasksDistributionChart />
    </>

}

export default DashbordPage