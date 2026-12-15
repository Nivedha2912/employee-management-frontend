
import axios from 'axios'

const analyticsApi = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Overall employee and salary summary
export async function getAnalyticsSummary() {
  const response = await analyticsApi.get('/analytics/summary')
  return response.data
}

// Average salary by department
export async function getSalaryByDepartment() {
  const response = await analyticsApi.get(
    '/analytics/salary-by-department'
  )
  return response.data.salary_by_department
}

// Monthly employee joining trends
export async function getJoiningTrends() {
  const response = await analyticsApi.get('/analytics/joining-trends')
  return response.data.joining_trends
}

// Employee salary distribution
export async function getSalaryDistribution() {
  const response = await analyticsApi.get(
    '/analytics/salary-distribution'
  )
  return response.data.salary_distribution
}

// Employee percentage by department
export async function getDepartmentPercentages() {
  const response = await analyticsApi.get(
    '/analytics/department-percentage'
  )
  return response.data.department_percentages
}

export default analyticsApi
