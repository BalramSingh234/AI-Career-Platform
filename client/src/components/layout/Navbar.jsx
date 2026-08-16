import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm">
      <div className="container">

        {/* Logo */}
        <NavLink className="navbar-brand fw-bold" to="/">
          AI Career
        </NavLink>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/jobs">
                Jobs
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/about">
                About
              </NavLink>
            </li>
           <li className="nav-item">
              <NavLink className="nav-link" to="/saved-jobs">
                SavedJobs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact">
                Contact
              </NavLink>
            </li>

          </ul>
          <div className="d-flex ms-lg-3">
            <NavLink
              to="/login"
              className="btn btn-outline-primary me-2"
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              className="btn btn-primary"
            >
              Register
            </NavLink>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;