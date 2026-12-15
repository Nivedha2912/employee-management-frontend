
import './SettingsPage.css'

function SettingsPage() {
  return (
    <div className="settings-page">
      <div className="settings-header">
        <h2>Settings</h2>
        <p>Application configuration and system information</p>
      </div>

      <section className="settings-card">
        <h3>Application Information</h3>
        <div className="settings-row">
          <span>Application Name</span>
          <strong>Employee Management System</strong>
        </div>
        <div className="settings-row">
          <span>Frontend</span>
          <strong>React + Vite</strong>
        </div>
        <div className="settings-row">
          <span>Backend</span>
          <strong>ASP.NET Core Web API</strong>
        </div>
        <div className="settings-row">
          <span>Database</span>
          <strong>PostgreSQL</strong>
        </div>
      </section>

      <section className="settings-card">
        <h3>API Configuration</h3>
        <div className="settings-row">
          <span>API Base URL</span>
          <strong>https://localhost:7069/api</strong>
        </div>
        <div className="settings-row">
          <span>API Documentation</span>
          <strong>Swagger</strong>
        </div>
      </section>

      <section className="settings-card">
        <h3>System Modules</h3>
        <div className="settings-row">
          <span>Dashboard</span>
          <span className="module-status">Available</span>
        </div>
        <div className="settings-row">
          <span>Employee Management</span>
          <span className="module-status">Available</span>
        </div>
        <div className="settings-row">
          <span>Department Management</span>
          <span className="module-status">Available</span>
        </div>
      </section>
    </div>
  )
}

export default SettingsPage
