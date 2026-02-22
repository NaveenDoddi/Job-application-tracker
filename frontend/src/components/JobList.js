import JobCard from "./JobCard";

function JobList({ jobs, updateStatus }) {
  if (jobs.length === 0) {
    return <p>No jobs found.</p>;
  }

  return (
    <div>
      {jobs.map(job => (
        <JobCard
          key={job.id}
          job={job}
          updateStatus={updateStatus}
        />
      ))}
    </div>
  );
}

export default JobList;
