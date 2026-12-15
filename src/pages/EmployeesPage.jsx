
import { useState, useEffect } from 'react'
import EmployeeList from '../components/EmployeeList'
import EmployeeForm from '../components/EmployeeForm'
import api from '../services/api'

function EmployeesPage() {
  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState(null)

  // Load employees and departments from backend
  async function loadEmployees() {
    try {
      const [employeeResponse, departmentResponse] = await Promise.all([
        api.get('/Employees'),
        api.get('/Departments')
      ])

      const departmentMap = new Map(
        departmentResponse.data.map(department => [
          department.departmentId,
          department.departmentName
        ])
      )

      setDepartments(departmentResponse.data)

      const formattedEmployees = employeeResponse.data.map(employee => ({
        id: employee.employeeId,
        employeeCode: employee.employeeCode,
        name: employee.employeeName,
        email: employee.email,
        mobile: employee.mobile,
        department: employee.departmentId,
        departmentName:
          departmentMap.get(employee.departmentId) || 'Unknown',
        joiningDate: employee.joiningDate,
        salary: employee.salary,
        isActive: employee.isActive
      }))

      setEmployees(formattedEmployees)
    } catch (error) {
      console.error('Failed to load employee data:', error)
      alert('Could not load employees or departments from the server.')
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  // Add employee
  async function addEmployee(employee) {
    try {
      await api.post('/Employees', employee)

      alert('Employee added successfully!')

      await loadEmployees()
      setShowForm(false)
    } catch (error) {
      console.error('Failed to add employee:', error)
      alert(error.response?.data?.message || 'Failed to add employee.')
    }
  }

  // Update employee
  async function updateEmployee(employee) {
    try {
      await api.put(`/Employees/${selectedEmployee.id}`, employee)

      alert('Employee updated successfully!')

      await loadEmployees()
      setSelectedEmployee(null)
      setShowForm(false)
    } catch (error) {
      console.error('Failed to update employee:', error)
      alert(error.response?.data?.message || 'Failed to update employee.')
    }
  }

  // Select employee for editing
  function editEmployee(employee) {
    setSelectedEmployee(employee)
    setShowForm(true)
  }

  // Save employee
  async function saveEmployee(data) {
    if (selectedEmployee) {
      await updateEmployee(data)
    } else {
      await addEmployee(data)
    }
  }

  // Delete employee
  async function deleteEmployee(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmed) return

    try {
      await api.delete(`/Employees/${id}`)

      alert('Employee deleted successfully!')

      await loadEmployees()
    } catch (error) {
      console.error('Failed to delete employee:', error)
      alert(error.response?.data?.message || 'Failed to delete employee.')
    }
  }

  return showForm ? (
    <EmployeeForm
      selectedEmployee={selectedEmployee}
      onSave={saveEmployee}
      onCancel={() => {
        setShowForm(false)
        setSelectedEmployee(null)
      }}
    />
  ) : (
    <EmployeeList
      employees={employees}
      departments={departments}
      onAdd={() => {
        setSelectedEmployee(null)
        setShowForm(true)
      }}
      onEdit={editEmployee}
      onDelete={deleteEmployee}
    />
  )
}

export default EmployeesPage
