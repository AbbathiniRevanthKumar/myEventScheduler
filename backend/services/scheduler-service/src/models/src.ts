import Job from "./Job";
import JobEvent from "./JobEvent";

const models = {
  Job,
  JobEvent,
};

Job.associate(models);
JobEvent.associate(models);

console.log(models);

export { Job, JobEvent };

export default models;
