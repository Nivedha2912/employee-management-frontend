
import { useState, useEffect } from 'react'
import './EmployeeForm.css'
import api from '../services/api'

function EmployeeForm({ onCancel, onSave, selectedEmployee }) {
  const [departments, setDepartments] = useState([])

  const [formData, setFormData] = useState({
    employeeCode: selectedEmployee?.employeeCode || '',
    employeeName: selectedEmployee?.name || '',
    email: selectedEmployee?.email || '',
    mobile: selectedEmployee?.mobile || '',
    departmentId: selectedEmployee?.department || '',
    joiningDate: selectedEmployee?.joiningDate || '',
    salary: selectedEmployee?.salary || '',
    isActive: selectedEmployee?.isActive ?? true
  })

  // Load departments from backend
  useEffect(() => {
    api.get('/Departments')
      .then(response => {
        setDepartments(response.data.filter(dept => dept.isActive))
      })
      .catch(error => {
        console.error('Failed to load departments:', error)
      })
  }, [])

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const employee = {
      ...formData,
      departmentId: Number(formData.departmentId),
      salary: Number(formData.salary)
    }

    onSave(employee)
  }

  return (
    <div className="employee-form">
      <h2>
        {selectedEmployee ? 'Edit Employee' : 'Add New Employee'}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Employee Code</label>
        <input
          name="employeeCode"
          type="text"
          value={formData.employeeCode}
          onChange={handleChange}
          required
        />

        <label>Employee Name</label>
        <input
          name="employeeName"
          type="text"
          value={formData.employeeName}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Mobile</label>
        <input
          name="mobile"
          type="tel"
          value={formData.mobile}
          onChange={handleChange}
          required
        />

        <label>Department</label>
        <select
          name="departmentId"
          value={formData.departmentId}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>

          {departments.map(department => (
            <option
              key={department.departmentId}
              value={department.departmentId}
            >
              {department.departmentName} (ID: {department.departmentId})
            </option>
          ))}
        </select>

        <label>Joining Date</label>
        <input
          name="joiningDate"
          type="date"
          value={formData.joiningDate}
          onChange={handleChange}
          required
        />

        <label>Salary</label>
        <input
          name="salary"
          type="number"
          min="1"
          step="0.01"
          value={formData.salary}
          onChange={handleChange}
          required
        />

        <label>
          <input
            name="isActive"
            type="checkbox"
            checked={formData.isActive}
            onChange={handleChange}
          />
          Active Employee
        </label>

        <div className="form-buttons">
          <button type="submit">
            {selectedEmployee ? 'Update Employee' : 'Save Employee'}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default EmployeeForm
