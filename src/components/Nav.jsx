import { NavLink } from "react-router-dom";

function Nav() {
  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <nav className="app-nav">
      <div className="nav-links">
        <NavLink to="/employee-list" className={getLinkClass}>Employee List</NavLink>
        <NavLink to="/add-employee" className={getLinkClass}>Add Employee</NavLink>
        <NavLink to="/update-employee" className={getLinkClass}>Update Employee</NavLink>
        <NavLink to="/delete-employee" className={getLinkClass}>Delete Employee</NavLink>
      </div>
    </nav>
  );
}

export default Nav;