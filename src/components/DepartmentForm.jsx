
import './DepartmentForm.css'

function DepartmentForm({ onCancel, onSave, selectedDepartment }) {
  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.target)

    const department = {
      departmentName: formData.get('departmentName'),
      isActive: formData.get('isActive') === 'on'
    }

    onSave(department)
  }

  return (
    <div className="department-form">
      <h2>
        {selectedDepartment ? 'Edit Department' : 'Add New Department'}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Department Name</label>

        <input
          type="text"
          name="departmentName"
          defaultValue={selectedDepartment?.name || ''}
          placeholder="Enter department name"
          required
        />

        <label className="active-label">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={selectedDepartment?.isActive ?? true}
          />
          Active Department
        </label>

        <div className="department-form-buttons">
          <button type="submit">
            {selectedDepartment ? 'Update Department' : 'Save Department'}
          </button>

          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default DepartmentForm
