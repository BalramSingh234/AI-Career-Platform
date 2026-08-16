function Footer() {
  return (
    <footer className="bg-dark text-light mt-5">
      <div className="container py-5">
        <div className="row g-4">

          <div className="col-md-4">
            <h4 className="fw-bold">AI Career Platform</h4>
            <p className="text-light">
              Find jobs, build your career, create better resumes,
              and prepare for interviews.
            </p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">Home</li>
              <li className="mb-2">Jobs</li>
              <li className="mb-2">About</li>
              <li className="mb-2">Contact</li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold">Contact</h5>
            <p className="mb-2">support@aicareerplatform.com</p>
            <p className="mb-0">India</p>
          </div>

        </div>

        <hr className="my-4" />

        <div className="text-center">
          <p className="mb-0">
            © 2026 AI Career Platform. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;