import { NavLink } from 'react-router-dom';

const NavBar = () => {
  return (
    <div className="navbar-shell">
      <div className="navbar">
        <div className="nav-brand">Blog App</div>
        <div className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Blogs
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Users
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
