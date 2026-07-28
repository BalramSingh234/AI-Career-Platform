import { useParams, useNavigate } from "react-router-dom";
import jobs from "../data/jobs";
import Accordion from 'react-bootstrap/Accordion';
import JobCard from "../components/jobs/JobCard";
function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    // console.log("Job ID:", id);
    console.log(jobs);
    const selectedJob = jobs.find((j) => j.id === Number(id));
    
      if (!selectedJob) {
        return (
            <div className="container py-5">
                <p><strong>❌ Job Not Found
                    The job you're looking for doesn't exist or has been removed.</strong></p>

                <button className="btn btn-outline-primary btn-lg mt-2" onClick={() => navigate("/jobs")}>← Back to Jobs</button>
            </div>

        );
    }
    const relatedJobs = jobs.filter((job) => {
        return (
            job.category === selectedJob.category &&
            job.id != selectedJob.id
        );

    }).slice(0, 3);
  

    const min = selectedJob.salary.min / 100000;
    const max = selectedJob.salary.max / 100000;
    return (
        <div className="container py-5">
            <button className="btn btn-outline-primary btn-lg mt-2" onClick={() => navigate("/jobs")}>← Back to Jobs</button>

            <h2>Job Details</h2>
            <div className="card shadow-lg p-4 mb-4">
                <div className="card-body">

                    <div className="mx-auto text-start" style={{ maxWidth: "800px" }}>

                        <h3><strong>Title:</strong> {selectedJob.title}</h3>

                        <p><strong>Company:</strong> {selectedJob.company}</p>

                        <p><strong>Location:</strong> {selectedJob.location}</p>

                        <p><strong>Category:</strong> {selectedJob.category}</p>

                        <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Description</Accordion.Header>
                                <Accordion.Body>

                                    <p>{selectedJob.description}</p>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>

                        <p><strong>Experience:</strong> {selectedJob.experience}</p>

                        <div>
                            <p><strong>Salary:</strong> ₹{min} LPA - ₹{max} LPA</p>
                        </div>
                        <p><strong>Job Type:</strong> {selectedJob.jobType}</p>
                        <p><strong>Posted Date:</strong> {selectedJob.postedDate}</p>

                        <div>
                            <p><strong>Skills:</strong></p>

                            {selectedJob.skills.map((skill, index) => (
                                <span key={index} className="badge rounded-pill bg-primary me-2 mb-2">
                                    {skill}
                                </span>
                            ))}

                        </div>
                        <div className="d-flex justify-content-center align-items-center mt-3">
                            <button className="btn btn-primary btn-lg" onClick={() => navigate("/jobs")}>
                                Apply Now
                            </button>
                        </div>
                        <h3>Related Jobs</h3>

                        <div className="row">
                            {relatedJobs.map((job) => (
                                <div className="col-md-4" key={job.id}>
                                    <JobCard job={job} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JobDetails;