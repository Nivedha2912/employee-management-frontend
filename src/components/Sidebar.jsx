
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>Menu</h2>

      <ul>
        <li>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/employees">
            Employees
          </NavLink>
        </li>

        <li>
          <NavLink to="/departments">
            Departments
          </NavLink>
        </li>

        <li>
          <NavLink to="/settings">
            Settings
          </NavLink>
        </li>
      </ul>

    </aside>
  )
}

export default Sidebar
