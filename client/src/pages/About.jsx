function About() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1>About AI Career Platform</h1>
        <p className="lead">
          Your complete platform for finding jobs, building your career,
          and preparing for interviews.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Find Jobs</h3>
            <p>
              Search and explore job opportunities based on your skills,
              category and career goals.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Build Your Career</h3>
            <p>
              Manage your career profile, resume and saved jobs from one
              convenient platform.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 p-4">
            <h3>Prepare for Interviews</h3>
            <p>
              Improve your interview preparation and develop the skills
              needed to achieve your career goals.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <h2>Our Mission</h2>
        <p>
          AI Career Platform is designed to make the job search and career
          preparation process simple, organized and accessible for job
          seekers.
        </p>
      </div>
    </section>
  );
}

export default About;