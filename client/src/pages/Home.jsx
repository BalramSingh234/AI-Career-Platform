import { useState, useEffect } from "react";
import Hero from "../components/home/Hero";
import FeaturedJobs from "../components/jobs/FeaturedJobs";
import CategoryFilter from "../components/jobs/CategoryFilter";
import SortBy from "../components/jobs/SortBy";
import { Navigate } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    console.log("Home Page Loaded");
  }, []);
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  if (!loggedInUser) {
    return <Navigate to="/login" />;
  }

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    toast.success("Logout Successfully");
    navigate("/login");
  };

  return (
    <>
      <Hero search={search} setSearch={setSearch} />
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-3">
            <CategoryFilter
              category={category}
              setCategory={setCategory}
            />
          </div>
          <div className="col-md-6 mb-3">
            <SortBy
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </div>
        </div>
      </div>
      <FeaturedJobs
        search={search}
        category={category}
        sortBy={sortBy}
      />

      <div className="container text-end mt-4 mb-4">
        <button
          className="btn btn-outline-danger mt-3"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </>
  );
}

export default Home;