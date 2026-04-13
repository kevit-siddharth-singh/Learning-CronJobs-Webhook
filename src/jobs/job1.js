import { CronJob } from "cron";

const job1 = new CronJob("* * * * * ", () => {
  console.log("Job 1 is triggered");
});

export default job1;
