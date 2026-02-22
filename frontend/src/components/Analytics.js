function Analytics({ data }) {

  if (!data.total_jobs) return null;

  return (
    <div style={{
      margin: "20px 0",
      padding: "10px",
      background: "#f5f5f5"
    }}>
      <h3>Analytics</h3>
      <p>Total Jobs: {data.total_jobs}</p>
      <p>Applied: {data.applied}</p>
      <p>Interview: {data.interview}</p>
      <p>Rejected: {data.rejected}</p>
    </div>
  );
}

export default Analytics;
