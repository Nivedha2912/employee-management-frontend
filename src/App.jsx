
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/Header'
import Sidebar from './components/Sidebar'

import DashboardPage from './pages/DashboardPage'
import EmployeesPage from './pages/EmployeesPage'
import DepartmentsPage from './pages/DepartmentsPage'
import SettingsPage from './pages/SettingsPage'

import './App.css'

function App() {
  return (
    <BrowserRouter>

      <Header />

      <div className="main-layout">

        <Sidebar />

        <main className="content">

          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>

        </main>

      </div>

    </BrowserRouter>
  )
}

export default App






