import { CronJob } from "cron";

const job2 = new CronJob("* * * * * ", () => {
  console.log("Job 2 is triggered");
});

export default job2;
