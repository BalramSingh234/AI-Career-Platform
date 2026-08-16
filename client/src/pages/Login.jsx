import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    else if (!password) {
      toast.error("Please enter your Password");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (email !== user.email) {
      toast.error("Incorrect Email");
      return;
    }

    if (password !== user.password) {
      toast.error("Incorrect Password");
      return;
    }

    const loggedInUser = {
      name: user.name,
      email: user.email,
    };

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(loggedInUser)
    );

    toast.success("Login Successful");
    navigate("/");

  }
  return (
    <>
      <div className="container py-5">
        <h1 className="text-center fw-bold mb-4">Login</h1>
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm border-0 rounded-4 p-4">
              <form autoComplete="off" onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">
                    Email
                  </label>
                  <input type="email"
                    id="email"
                    className="form-control"
                    autoComplete="off"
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
                    className="form-control"
                    autoComplete="new-password"
                    value={password} onChange={(event) =>
                      setPassword(event.target.value)
                    } />
                </div>

                <div className="d-flex justify-content-center align-items-center ">
                  <button className="btn btn-primary w-100">
                    Login
                  </button>
                </div>

                <div className="text-center mt-3">
                  <span>Don't have an account? </span>
                  <Link to="/register">Register</Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}


export default Login;