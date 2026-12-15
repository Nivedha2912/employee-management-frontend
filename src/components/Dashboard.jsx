
import { useState, useEffect } from 'react'
import './Dashboard.css'
import api from '../services/api'

import {
  getAnalyticsSummary,
  getSalaryByDepartment,
  getJoiningTrends,
  getSalaryDistribution,
  getDepartmentPercentages
} from '../services/analyticsApi'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'

const CHART_COLORS = [
  '#2563eb',
  '#16a34a',
  '#f59e0b',
  '#9333ea',
  '#ef4444',
  '#0891b2'
]

function Dashboard() {
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(true)

  const [analytics, setAnalytics] = useState(null)
  const [analyticsLoading, setAnalyticsLoading] = useState(true)

  const [salaryData, setSalaryData] = useState([])
  const [salaryChartLoading, setSalaryChartLoading] = useState(true)

  const [joiningData, setJoiningData] = useState([])
  const [joiningLoading, setJoiningLoading] = useState(true)

  const [salaryDistribution, setSalaryDistribution] = useState([])
  const [distributionLoading, setDistributionLoading] = useState(true)

  const [departmentPercentages, setDepartmentPercentages] = useState([])
  const [percentageLoading, setPercentageLoading] = useState(true)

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

      try {
        const summary = await getAnalyticsSummary()
        setAnalytics(summary)
      } catch (error) {
        console.error('Failed to load analytics:', error)
      } finally {
        setAnalyticsLoading(false)
      }

      try {
        const departmentSalaries = await getSalaryByDepartment()
        setSalaryData(departmentSalaries)
      } catch (error) {
        console.error('Failed to load salary by department:', error)
      } finally {
        setSalaryChartLoading(false)
      }

      try {
        const trends = await getJoiningTrends()
        setJoiningData(trends)
      } catch (error) {
        console.error('Failed to load joining trends:', error)
      } finally {
        setJoiningLoading(false)
      }

      try {
        const distribution = await getSalaryDistribution()
        setSalaryDistribution(distribution)
      } catch (error) {
        console.error('Failed to load salary distribution:', error)
      } finally {
        setDistributionLoading(false)
      }

      try {
        const percentages = await getDepartmentPercentages()
        setDepartmentPercentages(percentages)
      } catch (error) {
        console.error('Failed to load department percentages:', error)
      } finally {
        setPercentageLoading(false)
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

      {/* Employee Statistics */}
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

      {/* Salary Analytics */}
      <div className="salary-analytics">
        <h2>Salary Analytics</h2>

        {analyticsLoading ? (
          <p>Loading salary analytics...</p>
        ) : analytics ? (
          <div className="dashboard-cards">
            <div className="card">
              <h3>Average Salary</h3>
              <p>{Number(analytics.average_salary).toLocaleString()}</p>
            </div>

            <div className="card">
              <h3>Highest Salary</h3>
              <p>{Number(analytics.highest_salary).toLocaleString()}</p>
            </div>

            <div className="card">
              <h3>Lowest Salary</h3>
              <p>{Number(analytics.lowest_salary).toLocaleString()}</p>
            </div>
          </div>
        ) : (
          <p>Unable to load salary analytics. Check the API.</p>
        )}
      </div>

      {/* Average Salary by Department */}
      <div className="salary-chart">
        <h2>Average Salary by Department</h2>
        <p>Department-wise salary comparison.</p>

        {salaryChartLoading ? (
          <p>Loading salary chart...</p>
        ) : salaryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={salaryData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 60
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="department_name"
                angle={-25}
                textAnchor="end"
                interval={0}
                height={80}
              />
              <YAxis />
              <Tooltip
                formatter={value => Number(value).toLocaleString()}
              />
              <Bar
                dataKey="average_salary"
                fill="#2563eb"
                name="Average Salary"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No salary data available.</p>
        )}
      </div>

      {/* Employee Joining Trends */}
      <div className="joining-trends-chart">
        <h2>Employee Joining Trends</h2>
        <p>Monthly employee hiring statistics.</p>

        {joiningLoading ? (
          <p>Loading joining trends...</p>
        ) : joiningData.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart
              data={joiningData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="employee_count"
                stroke="#16a34a"
                strokeWidth={3}
                name="Employees Joined"
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p>No joining trend data available.</p>
        )}
      </div>

      {/* Salary Distribution */}
      <div className="salary-distribution-chart">
        <h2>Salary Distribution</h2>
        <p>Number of employees in each salary range.</p>

        {distributionLoading ? (
          <p>Loading salary distribution...</p>
        ) : salaryDistribution.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={salaryDistribution}
                dataKey="employee_count"
                nameKey="salary_range"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label={({ name, value }) => `${name}: ${value}`}
              >
                {salaryDistribution.map((entry, index) => (
                  <Cell
                    key={entry.salary_range}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p>No salary distribution data available.</p>
        )}
      </div>

      {/* Department Employee Percentage */}
      <div className="department-percentage-chart">
        <h2>Department Employee Percentage</h2>
        <p>Percentage of employees in each department.</p>

        {percentageLoading ? (
          <p>Loading department percentages...</p>
        ) : departmentPercentages.length > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={departmentPercentages}
                dataKey="percentage"
                nameKey="department_name"
                cx="50%"
                cy="50%"
                outerRadius={110}
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {departmentPercentages.map((entry, index) => (
                  <Cell
                    key={`${entry.department_name}-${index}`}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={value => `${value}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p>No department percentage data available.</p>
        )}
      </div>

      {/* Recent Employees */}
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
                    <span
                      className={
                        employee.isActive
                          ? 'status-active'
                          : 'status-inactive'
                      }
                    >
                      {employee.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Department Distribution */}
      <div className="department-distribution">
        <h2>Department Distribution</h2>
        <p>Number of employees in each department.</p>

        {departmentDistribution.map(department => (
          <div
            className="department-item"
            key={department.departmentId}
          >
            <div className="department-info">
              <span>{department.departmentName}</span>
              <strong>{department.employeeCount} Employees</strong>
            </div>

            <div className="department-bar">
              <div
                className="department-bar-fill"
                style={{
                  width:
                    totalEmployees === 0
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
