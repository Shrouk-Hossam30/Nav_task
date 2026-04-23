

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom py-3">
      <div className="container">
        
        {/* 1. اللوجو (جهة اليسار) */}
        <a className="navbar-brand d-flex align-items-center" href="/">
          <span className="fw-bold text-success" style={{ fontSize: '1.5rem' }}>
            <i className="bi bi-briefcase-fill me-2"></i> Careers
          </span>
        </a>

        
        <div className="collapse navbar-collapse" id="navbarNav">
          
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a className="nav-link active fw-medium" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-medium" href="#">Find Jobs</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-medium" href="#">About Us</a>
            </li>
            <li className="nav-item">
              <a className="nav-link fw-medium" href="#">Contact</a>
            </li>
          </ul>

          
          <div className="d-flex align-items-center gap-3">
            <a href="#" className="text-success text-decoration-none fw-bold">Register</a>
            <button className="btn btn-success px-4 py-2 rounded-2">Sign Up</button>
          </div>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;