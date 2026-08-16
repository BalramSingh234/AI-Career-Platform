function Contact() {
  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1>Contact Us</h1>
        <p className="lead">
          Have a question or need help? Get in touch with us.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-md-5">
          <div className="card h-100 p-4">
            <h3>Get In Touch</h3>

            <p className="mt-4">
              <strong>Email</strong>
              <br />
              support@aicareerplatform.com
            </p>

            <p>
              <strong>Phone</strong>
              <br />
              +91 00000 00000
            </p>

            <p>
              <strong>Location</strong>
              <br />
              India
            </p>
          </div>
        </div>

        <div className="col-md-7">
          <div className="card p-4">
            <h3>Send Us a Message</h3>

            <form>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Subject</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter subject"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Write your message"
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;