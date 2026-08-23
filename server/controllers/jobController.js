const jobs = require("../models/jobModel");

const getJobs = (req, res) => {
  res.json({
    success: true,
    message: "Jobs fetched successfully",
    jobs: jobs,
  });
};

const getJobById = (req, res) => {
  const id = Number(req.params.id);

  const job = jobs.find((job) => job.id === id);

  if (!job) {
    return res.status(404).json({
      success: false,
      message: "Job not found",
    });
  }

  res.json({
    success: true,
    message: "Job fetched successfully",
    job: job,
  });
};

module.exports = {
  getJobs,
  getJobById,
};