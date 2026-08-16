import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!name) {
      toast.error("Please enter your Full Name");
      return;
    }

    if (!email) {
      toast.error("Please enter your Email");
      return;
    }

    if (!password) {
      toast.error("Please enter your Password");
      return;
    }

    if (!confirmPassword) {
      toast.error("Please confirm your Password");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    const user = {
      name,
      email,
      password,
    };
    if (!user) {
      toast.error("Please register first");
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    toast.success("Registration Successful");
    navigate("/login");
  }


  return (
    <>

      <div className="container py-5">
        <h1 className="text-center fw-bold mb-4">Register</h1>
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm border-0 rounded-4 p-4">
              <form autoComplete="off" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="mb-3">
                    <label htmlFor="name" className="form-label fw-semibold">
                      Full Name
                    </label>
                    <input type="text"
                      id="name"
                      className="form-control"
                      autoComplete="off"
                      value={name}
                      onChange={(event) =>
                        setName(event.target.value)
                      } />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label fw-semibold">
                      Email
                    </label>
                    <input type="email"
                      id="email"
                      autoComplete="off"
                      className="form-control"
                      value={email}
                      onChange={(event) =>
                        setEmail(event.target.value)
                      } />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label fw-semibold">
                      Password
                    </label>
                    <input type="password"
                      id="password"
                      autoComplete="new-password"
                      className="form-control"
                      value={password} onChange={(event) =>
                        setPassword(event.target.value)
                      } />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="confirmPassword" className="form-label fw-semibold">
                      Confirm Password
                    </label>
                    <input type="password"
                      id="confirmPassword"
                      autoComplete="new-password"
                      className="form-control"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      } />
                  </div>
                </div>

                <div className="d-flex justify-content-center align-items-center ">
                  <button className="btn btn-primary w-100">
                    Register
                  </button>
                </div>
                <div className="text-center mt-3">
                  <span>Already have an account? </span>
                  <Link to="/login">Login</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Register;