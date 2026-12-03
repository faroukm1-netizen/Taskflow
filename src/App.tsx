import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './Pages/LoginPage'
import RegisterPage from './Pages/RegisterPage'
import MainLayout from './MainLayout/MainLayout'
import DashbordPage from './Pages/DashbordPage/DashbordPage'
import ProjectsPage from './Pages/ProjectsPage/ProjectsPage'
import MembersPage from './Pages/MembersPage/MembersPage'
import TasksPage from './Pages/TasksPage/TasksPage'
import MemberForm from './Pages/MembersPage/MemberForm'
import MembersProvider from './Pages/MembersPage/MembersContext'
import ProjectForm from './Pages/ProjectsPage/ProjectForm'
import ProjectsProvider from './Pages/ProjectsPage/ProjectContext'
import ProjectDetails from './Pages/ProjectsPage/ProjectDetails'
import TasksMangment from './Pages/ProjectsPage/TasksMangment'
import TaskForm from './Pages/ProjectsPage/TaskForm'
import NotFound from './Pages/NotFound'
import ProfilePage from './Pages/ProfilePage/ProfilePage'

function App() {

  return (
    <>
     
<TasksMangment>
  <MembersProvider>
<ProjectsProvider>
    <BrowserRouter>
<Routes>
  <Route index element={<LoginPage />} />
  <Route path='/register' element={<RegisterPage />} />

<Route element={<MainLayout />}>
  <Route path="/dashboard" element={<DashbordPage />} />
       <Route path='/projects' element={<ProjectsPage />} />
       <Route path='/projects/new' element={<ProjectForm />} />
       <Route path='/projects/:id/Details' element={<ProjectDetails />} />
       <Route path='/task/:id/Details' element={<TaskForm />} />
       <Route path='/task/new' element={<TaskForm />} />
       <Route path='/members' element={<MembersPage />} />
       <Route path='/members/memberForm' element={<MemberForm />} />
       <Route path='/members/:id/edit' element={<MemberForm />} />
       <Route path='/tasks' element={<TasksPage />} />
       <Route path='/profile' element={<ProfilePage />} />
       <Route path='*' element={<NotFound />} />
</Route>

</Routes>


</BrowserRouter>
</ProjectsProvider>
</MembersProvider>
</TasksMangment>

    </>
  )
}

export default App
