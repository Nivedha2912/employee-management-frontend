
import { useState, useEffect } from 'react'
import './Dashboard.css'
import api from '../services/api'

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [employeeResponse, departmentResponse] = await Promise.all([
          api.get('/Employees'),
          api.get('/Departments')
        ])

        setEmployees(employeeResponse.data)
        setDepartments(departmentResponse.data)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
        alert('Could not load dashboard data from the server.')
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const totalEmployees = employees.length
  const totalDepartments = departments.length

  const activeEmployees = employees.filter(
    employee => employee.isActive
  ).length

  const inactiveEmployees = employees.filter(
    employee => !employee.isActive
  ).length

  const recentEmployees = [...employees]
    .sort(
      (a, b) =>
        new Date(b.joiningDate) - new Date(a.joiningDate)
    )
    .slice(0, 5)

  const departmentDistribution = departments.map(department => {
    const employeeCount = employees.filter(
      employee => employee.departmentId === department.departmentId
    ).length

    return {
      departmentId: department.departmentId,
      departmentName: department.departmentName,
      employeeCount
    }
  })

  if (loading) {
    return <p>Loading dashboard...</p>
  }

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to your Employee Management System!</p>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <p>{totalDepartments}</p>
        </div>

        <div className="card">
          <h3>Active Employees</h3>
          <p>{activeEmployees}</p>
        </div>

        <div className="card">
          <h3>Inactive Employees</h3>
          <p>{inactiveEmployees}</p>
        </div>
      </div>

      <div className="recent-employees">
        <h2>Recent Employees</h2>
        <p>Latest five employees based on joining date.</p>

        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Email</th>
              <th>Joining Date</th>
              <th>Salary</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentEmployees.length === 0 ? (
              <tr>
                <td colSpan="5">No employees found.</td>
              </tr>
            ) : (
              recentEmployees.map(employee => (
                <tr key={employee.employeeId}>
                  <td>{employee.employeeName}</td>
                  <td>{employee.email}</td>
                  <td>
                    {new Date(employee.joiningDate).toLocaleDateString()}
                  </td>
                  <td>
                    {Number(employee.salary).toLocaleString()}
                  </td>
                  <td>
                    <span className={employee.isActive ? 'status-active' : 'status-inactive'}>
                      {employee.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="department-distribution">
        <h2>Department Distribution</h2>
        <p>Number of employees in each department.</p>

        {departmentDistribution.map(department => (
          <div className="department-item" key={department.departmentId}>
            <div className="department-info">
              <span>{department.departmentName}</span>
              <strong>{department.employeeCount} Employees</strong>
            </div>

            <div className="department-bar">
              <div
                className="department-bar-fill"
                style={{
                  width: totalEmployees === 0
                    ? '0%'
                    : `${(department.employeeCount / totalEmployees) * 100}%`
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
