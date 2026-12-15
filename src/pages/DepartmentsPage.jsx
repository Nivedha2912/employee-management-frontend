
import { useState, useEffect } from 'react'
import DepartmentList from '../components/DepartmentList'
import DepartmentForm from '../components/DepartmentForm'
import api from '../services/api'

function DepartmentsPage() {
  const [departments, setDepartments] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState(null)

  // Load departments from backend
  async function loadDepartments() {
    try {
      const response = await api.get('/Departments')

      const formattedDepartments = response.data.map(department => ({
        id: department.departmentId,
        name: department.departmentName,
        isActive: department.isActive,
        createdAt: department.createdAt
      }))

      setDepartments(formattedDepartments)
    } catch (error) {
      console.error('Failed to load departments:', error)
      alert('Could not load departments from the server.')
    }
  }

  useEffect(() => {
    loadDepartments()
  }, [])

  // Add department
  async function addDepartment(department) {
    try {
      await api.post('/Departments', department)

      alert('Department added successfully!')

      await loadDepartments()
      setShowForm(false)
    } catch (error) {
      console.error('Failed to add department:', error)

      alert(
        error.response?.data?.message ||
        'Failed to add department.'
      )
    }
  }

  // Update department
  async function updateDepartment(department) {
    try {
      await api.put(
        `/Departments/${selectedDepartment.id}`,
        department
      )

      alert('Department updated successfully!')

      await loadDepartments()
      setSelectedDepartment(null)
      setShowForm(false)
    } catch (error) {
      console.error('Failed to update department:', error)

      alert(
        error.response?.data?.message ||
        'Failed to update department.'
      )
    }
  }

  // Save department
  async function saveDepartment(data) {
    if (selectedDepartment) {
      await updateDepartment(data)
    } else {
      await addDepartment(data)
    }
  }

  // Edit department
  function editDepartment(department) {
    setSelectedDepartment(department)
    setShowForm(true)
  }

  // Delete department
  async function deleteDepartment(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this department?'
    )

    if (!confirmed) return

    try {
      await api.delete(`/Departments/${id}`)

      alert('Department deleted successfully!')

      await loadDepartments()
    } catch (error) {
      console.error('Failed to delete department:', error)

      alert(
        error.response?.data?.message ||
        error.response?.data ||
        'Failed to delete department.'
      )
    }
  }

  return showForm ? (
    <DepartmentForm
      selectedDepartment={selectedDepartment}
      onSave={saveDepartment}
      onCancel={() => {
        setShowForm(false)
        setSelectedDepartment(null)
      }}
    />
  ) : (
    <DepartmentList
      departments={departments}
      onAdd={() => {
        setSelectedDepartment(null)
        setShowForm(true)
      }}
      onEdit={editDepartment}
      onDelete={deleteDepartment}
    />
  )
}

export default DepartmentsPage
