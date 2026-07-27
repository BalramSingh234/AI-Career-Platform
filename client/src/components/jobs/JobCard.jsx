import { useNavigate } from "react-router-dom";
function JobCard({ job }) {
    const navigate = useNavigate();
    // console.log("Job ID:", job.id);

    const min = job.salary.min/ 100000;
    const max = job.salary.max/ 100000;
    return (
        <div>
            <div className="card">
                <div className="card-title">
                    <h5>Title</h5>
                    <p>{job.title}</p>
                </div>
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5>Company</h5>
                        <p>{job.company}</p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5>Location</h5>
                        <p>{job.location}</p>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Salary</h5>
                    <p>₹{min} LPA - ₹{max} LPA</p>
                    </div>

                     <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Experience</h5>
                    <p>{job.experience}</p>
                    </div>

                     <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Job Type</h5>
                    <p>{job.jobType}</p>
                    </div>
                    <div>
                        <button className="btn btn-primary" onClick={() => navigate(`/jobs/${job.id}`)}>
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default JobCard;