import { useState } from "react";
import FeaturedJobs from "../components/jobs/FeaturedJobs";
import CategoryFilter from "../components/jobs/CategoryFilter";
import SortBy from "../components/jobs/SortBy";
import SearchBar from "../components/home/SearchBar";
function Jobs() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  return (
    <>
      <>
        <h2 className="text-center mt-4">Jobs</h2>
       <SearchBar search={search} setSearch={setSearch} />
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
      </>
    </>
  );
}

export default Jobs;