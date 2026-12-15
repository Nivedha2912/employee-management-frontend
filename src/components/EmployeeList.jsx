
import { useState } from 'react'
import './EmployeeList.css'

function EmployeeList({ employees, departments, onAdd, onDelete, onEdit }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [sortOrder, setSortOrder] = useState('asc')
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  // Search and filter employees
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesDepartment =
      departmentFilter === 'all' ||
      String(employee.department) === departmentFilter

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && employee.isActive) ||
      (statusFilter === 'inactive' && !employee.isActive)

    return matchesSearch && matchesDepartment && matchesStatus
  })

  // Sort employees
  const sortedEmployees = [...filteredEmployees].sort((a, b) => {
    let valueA = a[sortBy]
    let valueB = b[sortBy]

    if (sortBy === 'name') {
      valueA = valueA.toLowerCase()
      valueB = valueB.toLowerCase()
    } else {
      valueA = Number(valueA)
      valueB = Number(valueB)
    }

    if (valueA < valueB) return sortOrder === 'asc' ? -1 : 1
    if (valueA > valueB) return sortOrder === 'asc' ? 1 : -1

    return 0
  })

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(sortedEmployees.length / pageSize)
  )

  const startIndex = (pageNumber - 1) * pageSize

  const currentEmployees = sortedEmployees.slice(
    startIndex,
    startIndex + pageSize
  )

  function updateSearch(value) {
    setSearchTerm(value)
    setPageNumber(1)
  }

  function updateDepartment(value) {
    setDepartmentFilter(value)
    setPageNumber(1)
  }

  function updateStatus(value) {
    setStatusFilter(value)
    setPageNumber(1)
  }

  return (
    <div className="employee-list">

      {/* Header */}
      <div className="employee-header">
        <div>
          <h2>Employee Management</h2>
          <p>View and manage all employees.</p>
        </div>

        <button className="add-btn" onClick={onAdd}>
          + Add Employee
        </button>
      </div>

      {/* Search and Filters */}
      <div className="employee-filters">
        <input
          type="text"
          placeholder="Search by employee name..."
          value={searchTerm}
          onChange={event => updateSearch(event.target.value)}
        />

        <select
          value={departmentFilter}
          onChange={event => updateDepartment(event.target.value)}
        >
          <option value="all">All Departments</option>

          {departments.map(department => (
            <option
              key={department.departmentId}
              value={String(department.departmentId)}
            >
              {department.departmentName}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={event => updateStatus(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Sorting */}
      <div className="employee-sorting">
        <label>Sort by:</label>

        <select
          value={sortBy}
          onChange={event => {
            setSortBy(event.target.value)
            setPageNumber(1)
          }}
        >
          <option value="name">Employee Name</option>
          <option value="salary">Salary</option>
        </select>

        <select
          value={sortOrder}
          onChange={event => {
            setSortOrder(event.target.value)
            setPageNumber(1)
          }}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {/* Employee Table */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentEmployees.length === 0 ? (
            <tr>
              <td colSpan="7">No employees found.</td>
            </tr>
          ) : (
            currentEmployees.map(employee => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.departmentName}</td>
                <td>{employee.salary}</td>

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

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(employee)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Employee Count */}
      <p className="employee-count">
        Showing {sortedEmployees.length === 0 ? 0 : startIndex + 1}
        {' - '}
        {Math.min(startIndex + pageSize, sortedEmployees.length)}
        {' of '}
        {sortedEmployees.length} employees
      </p>

      {/* Pagination */}
      <div className="employee-pagination">
        <div>
          <label>Rows per page: </label>

          <select
            value={pageSize}
            onChange={event => {
              setPageSize(Number(event.target.value))
              setPageNumber(1)
            }}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>

        <div>
          <button
            disabled={pageNumber === 1}
            onClick={() => setPageNumber(previous => previous - 1)}
          >
            Previous
          </button>

          <span> Page {pageNumber} of {totalPages} </span>

          <button
            disabled={pageNumber >= totalPages}
            onClick={() => setPageNumber(previous => previous + 1)}
          >
            Next
          </button>
        </div>
      </div>

    </div>
  )
}

export default EmployeeList
