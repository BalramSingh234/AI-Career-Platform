import { useState } from "react";
import jobs from "../data/jobs.js";
import JobCard from "../components/jobs/JobCard.jsx";
function SavedJobs() {
  const [savedJobs] = useState(() => {
    const savedJobsFromStorage = localStorage.getItem("savedJobs");
    const parsedSavedJobs = savedJobsFromStorage ? JSON.parse(savedJobsFromStorage) : [];
    return parsedSavedJobs;
  });

  const filteredJobs = jobs.filter(job => {
    return savedJobs.includes(job.id);
  });

  return (
    <>
      <div className="container py-5">
        <h2 className="fw-bold text-center mb-5">
          Saved Jobs
        </h2>
        <div className="row">
          {filteredJobs.length === 0 ? (
            <div className="text-center text-muted py-5">
              <h4>No saved jobs yet</h4>
              <p>Save jobs from the Jobs page to see them here.</p>
            </div>
          ) : (
            filteredJobs.map(job => (
              <div className="col-md-4 mb-4" key={job.id}>
                <JobCard job={job} />
              </div>
              // <JobCard key={job.id} job={job} />
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default SavedJobs;
