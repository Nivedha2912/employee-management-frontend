
import { useState } from 'react'
import './DepartmentList.css'

function DepartmentList({ departments, onAdd, onEdit, onDelete }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('asc')
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(5)

  const filteredDepartments = departments.filter(department => {
    const matchesSearch = department.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && department.isActive) ||
      (statusFilter === 'inactive' && !department.isActive)

    return matchesSearch && matchesStatus
  })

  const sortedDepartments = [...filteredDepartments].sort((a, b) => {
    const comparison = a.name.localeCompare(b.name)
    return sortOrder === 'asc' ? comparison : -comparison
  })

  const totalPages = Math.max(
    1,
    Math.ceil(sortedDepartments.length / pageSize)
  )

  const currentPage = Math.min(pageNumber, totalPages)
  const startIndex = (currentPage - 1) * pageSize

  const currentDepartments = sortedDepartments.slice(
    startIndex,
    startIndex + pageSize
  )

  function updateSearch(value) {
    setSearchTerm(value)
    setPageNumber(1)
  }

  function updateStatus(value) {
    setStatusFilter(value)
    setPageNumber(1)
  }

  return (
    <div className="department-list">
      <div className="department-header">
        <div>
          <h2>Department Management</h2>
          <p>View and manage all departments.</p>
        </div>

        <button className="add-department-btn" onClick={onAdd}>
          + Add Department
        </button>
      </div>

      <div className="department-filters">
        <input
          type="text"
          placeholder="Search department..."
          value={searchTerm}
          onChange={event => updateSearch(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={event => updateStatus(event.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select
          value={sortOrder}
          onChange={event => {
            setSortOrder(event.target.value)
            setPageNumber(1)
          }}
        >
          <option value="asc">Name: A to Z</option>
          <option value="desc">Name: Z to A</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentDepartments.length === 0 ? (
            <tr>
              <td colSpan="4">No departments found.</td>
            </tr>
          ) : (
            currentDepartments.map(department => (
              <tr key={department.id}>
                <td>{department.id}</td>
                <td>{department.name}</td>
                <td>
                  <span
                    className={
                      department.isActive
                        ? 'department-active'
                        : 'department-inactive'
                    }
                  >
                    {department.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <button
                    className="edit-department-btn"
                    onClick={() => onEdit(department)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-department-btn"
                    onClick={() => onDelete(department.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <p className="department-count">
        Showing {sortedDepartments.length === 0 ? 0 : startIndex + 1}
        {' - '}
        {Math.min(startIndex + pageSize, sortedDepartments.length)}
        {' of '}
        {sortedDepartments.length} departments
      </p>

      <div className="department-pagination">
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
            disabled={currentPage === 1}
            onClick={() => setPageNumber(currentPage - 1)}
          >
            Previous
          </button>

          <span> Page {currentPage} of {totalPages} </span>

          <button
            disabled={currentPage >= totalPages}
            onClick={() => setPageNumber(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}

export default DepartmentList
