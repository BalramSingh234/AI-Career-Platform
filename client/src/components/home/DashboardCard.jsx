import '../../styles/dashboard.css';
function DashboardCard() {
  return (
    <div className="card shadow-lg">
      <div className="card-body">
        <div className="d-flex justify-content-center align-items-center">
        <h4 className="card-title">AI Career Dashboard</h4>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span>ATS Score</span>
          <p>95%</p>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span>Jobs</span>
          <p>5000+</p>
        </div>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span>Companies</span>
           <p>200+</p>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
          <span>Interview Ready</span>
          <p>✓ Ready</p>
        </div>
      </div>
    </div>

  );
}

export default DashboardCard;