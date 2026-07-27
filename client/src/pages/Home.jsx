import { useState } from "react";
import Hero from "../components/home/Hero";
import FeaturedJobs from "../components/jobs/FeaturedJobs";
import CategoryFilter from "../components/jobs/CategoryFilter";
import SortBy from "../components/jobs/SortBy";
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  return (
    <>
      <Hero search={search} setSearch={setSearch} />

      <FeaturedJobs
        search={search}
        category={category}
        sortBy={sortBy}
      />
      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />
      <SortBy
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
    </>
  );
}

export default Home;