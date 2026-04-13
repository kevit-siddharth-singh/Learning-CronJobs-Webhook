import app from "./src/app.js";
import StartJobs from "./src/jobs/index.js";
import job1 from "./src/jobs/job1.js";
import job2 from "./src/jobs/job2.js";

const PORT = 3000;
// Jobs to be started
const jobs = [job1];
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  StartJobs(jobs);
});
