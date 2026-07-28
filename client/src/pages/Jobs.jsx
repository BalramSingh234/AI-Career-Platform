import { useState } from "react";
import FeaturedJobs from "../components/jobs/FeaturedJobs";
import CategoryFilter from "../components/jobs/CategoryFilter";
import SortBy from "../components/jobs/SortBy";

function Jobs() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  return (
    <>
      <>
        <CategoryFilter
          category={category}
          setCategory={setCategory}
        />

        <SortBy
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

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