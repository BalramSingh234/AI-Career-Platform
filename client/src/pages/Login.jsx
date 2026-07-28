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
      <div className="container">
        <h1>Login Page</h1>
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div className="d-flex justify-content-center align-items-center ">
            <label htmlFor="email">Email:</label>
            <input type="email" 
            id="email" 
            className="ms-3 rounded" 
            autoComplete="off"
           value={email} 
           onChange={(event) =>
                setEmail(event.target.value)
              } />
          </div>
          <div className="d-flex justify-content-center align-items-center my-3">
            <label htmlFor="password">Password:</label>
            <input type="password" 
            id="password"
             className="ms-3 rounded" 
             autoComplete="new-password"
             value={password} onChange={(event) =>
              setPassword(event.target.value)
            } />
          </div>

          <div className="d-flex justify-content-center align-items-center ">
            <button className="btn btn-primary">
              Login
            </button>
          </div>

          <div>
            <span>Don't have an account?</span>
            <Link className="btn text-danger" to="/register">Register</Link>
          </div>
        </form>
      </div>

    </>
  )

}

export default Login;