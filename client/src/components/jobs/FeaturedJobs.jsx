import jobs from "../../data/jobs";
import JobCard from "./JobCard";
function FeaturedJobs({ search, category,sortBy }) {

    const filteredJobs = jobs.filter((job) => {
//          console.log(job.category);
// console.log(category);
        const searchCondition =
            job.title.toLowerCase().includes(search.toLowerCase()) ||
            job.company.toLowerCase().includes(search.toLowerCase());

        const categoryCondition =
            category === "All" ||
            job.category === category;

        return searchCondition && categoryCondition;
    });

    const sortedJobs = [...filteredJobs].sort((a,b) =>{
        if(sortBy === "default") {
            return 0;
        } else if (sortBy === "company-asc") {
             return a.company.localeCompare(b.company);
        } else if (sortBy === "company-desc") {
            return b.company.localeCompare(a.company);
        }
        
       else  if(sortBy === "salary-asc"){
            return a.salary.min - b.salary.min;
        }  else if (sortBy === "salary-desc"){
            return b.salary.min - a.salary.min;
        }
        return 0; 
    })

    
//    console.log(sortBy);
    return (
        <div>
            <h2>Featured Jobs</h2>
            <div className="row">
                {
                    sortedJobs.length === 0 ? (
                        <p className="text-center mt-4">
                            No jobs found.
                        </p>
                    ) : (
                        sortedJobs.map((job) => (
                            <div className="col-md-4" key={job.id}>
                                <JobCard job={job} />
                            </div>
                        ))
                    )}
            </div>
        </div>
    );
}
export default FeaturedJobs;