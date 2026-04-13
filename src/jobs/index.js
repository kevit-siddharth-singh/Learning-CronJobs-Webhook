const StartJobs = (jobs) => {
  jobs.forEach((job) => {
    job.start();
  });
};

export default StartJobs;
