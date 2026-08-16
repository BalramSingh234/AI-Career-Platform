import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import '../../styles/JobCard.css';
function JobCard({ job }) {
    const navigate = useNavigate();
    const [savedJobs, setSavedJobs] = useState(() => {
        const savedJobsFromStorage = localStorage.getItem("savedJobs");
        const parsedSavedJobs = savedJobsFromStorage ? JSON.parse(savedJobsFromStorage) : [];
        return parsedSavedJobs;
    });
   
    useEffect(() => {
        localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
    }, [savedJobs]);
    const toggleSaveJob = (jobId) => {
        if (savedJobs.includes(jobId)) {

            setSavedJobs(savedJobs.filter(id => id !== jobId));
        } else {
            setSavedJobs([...savedJobs, jobId]);
        }
    };


    const min = job.salary.min / 100000;
    const max = job.salary.max / 100000;
    return (
        <div>
            <div className="card shadow-sm border-0 rounded-4 h-100 p-3">
                <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h5 className="fw-bold mb-1">{job.title}</h5>
                            <p className="text-muted mb-3">{job.company}</p>
                        </div>

                        <span className="badge bg-success">
                            {job.jobType}
                        </span>
                    </div>

                    <div className="mb-2">
                        <i className="bi bi-geo-alt me-2"></i>
                        {job.location}
                    </div>

                    <div className="mb-2">
                        <p className="fw-semibold text-success mb-2">
                            <i className="bi bi-cash-stack text-success me-2"></i>
                            ₹{min} - ₹{max} LPA
                        </p>
                    </div>

                    <div className="mb-2">
                        <i className="bi bi-briefcase me-2"></i>
                        {job.experience}
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-4">
                        <button className="btn btn-outline-secondary rounded-pill"
                         onClick={() => toggleSaveJob(job.id)}>
                            {savedJobs.includes(job.id) ? "❤️ Saved" : "🤍 Save"}
                        </button>

                        <button
                            className="btn btn-primary rounded-pill px-4"
                            onClick={() => navigate(`/jobs/${job.id}`)}
                        >
                            View Details →
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default JobCard;