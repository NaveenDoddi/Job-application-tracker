function JobCard({ job, updateStatus }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      margin: "15px 0",
      borderRadius: "8px"
    }}>
      <h3>{job.title}</h3>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Source:</b> {job.source}</p>
      <p><b>Posted:</b> {job.posted_at}</p>
      <p><b>Status:</b> {job.status}</p>

      <select
        value={job.status}
        onChange={(e) => updateStatus(job.id, e.target.value)}
      >
        <option value="Not Applied">Not Applied</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
      </select>

      <br /><br />

      <a href={job.apply_link} target="_blank" rel="noreferrer">
        Apply Now
      </a>
    </div>
  );
}

export default JobCard;
