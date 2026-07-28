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

      <div className="container">
        <h1>Register Page</h1>
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div className="row">
            <div className="d-flex justify-content-center align-items-center col-md-12 mb-3">
              <label htmlFor="name">Full Name:</label>
              <input type="text"
                id="name"
                className="ms-3 rounded"
                autoComplete="off"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                } />
            </div>
            <div className="d-flex justify-content-center align-items-center col-md-12  mb-3">
              <label htmlFor="email">Email:</label>
              <input type="email"
                id="email"
                autoComplete="off"
                className="ms-3 rounded"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                } />
            </div>
            <div className="d-flex justify-content-center align-items-center mb-3 col-md-12">
              <label htmlFor="password">Password:</label>
              <input type="password"
                id="password"
                autoComplete="new-password"
                className="ms-3 rounded"
                value={password} onChange={(event) =>
                  setPassword(event.target.value)
                } />
            </div>
            <div className="d-flex justify-content-center align-items-center mb-3 col-md-12">
              <label htmlFor="password">Confirm Password:</label>
              <input type="password"
                id="password"
                autoComplete="new-password"
                className="ms-3 rounded"
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(event.target.value)
                } />
            </div>
          </div>

          <div className="d-flex justify-content-center align-items-center ">
            <button className="btn btn-primary">
              Register
            </button>
          </div>

          <div>
            <span>Already have an account?</span>
            <Link className="btn text-danger" to="/Login">Login</Link>
          </div>

        </form>
      </div>
    </>
  )
}

export default Register;