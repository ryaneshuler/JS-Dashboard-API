import './App.css'
import HomePage from './components/HomePage'
import NavBar from './components/NavBar.tsx'
import RegistrationPage from './components/RegistrationPage.tsx'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './components/LoginPage.tsx'
import TaskLists from './components/TaskLists.tsx'
import TaskListSolo from './components/TaskListSolo.tsx'
import TaskEditPage from './components/TaskEditPage.tsx'
import CreateTaskListPage from './components/CreateTaskListPage.tsx'
import TaskListEditPage from './components/TaskListEditPage.tsx'


function App() {

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegistrationPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/tasklists" element={<TaskLists />} />
        <Route path="/tasklists/new" element={<CreateTaskListPage />} />
        <Route path="/tasks/:listId" element={<TaskListSolo />} />
        <Route path="/tasks/:listId/edit" element={<TaskListEditPage />} />
        <Route path="/tasks/:listId/edit/:taskId" element={<TaskEditPage />} />
      </Routes>
    </>
  )
}

export default App
