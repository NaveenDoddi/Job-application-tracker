import { useEffect, useState } from "react";
import api from "./api";
import Filters from "./components/Filters";
import JobList from "./components/JobList";
import Pagination from "./components/Pagination";
import Analytics from "./components/Analytics";

function App() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [source, setSource] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [analytics, setAnalytics] = useState({});

  const limit = 10;

  const fetchJobs = () => {
    api.get("/jobs", {
      params: { search, location, source, page, limit }
    }).then(res => {
      setJobs(res.data.data);
      setTotal(res.data.total);
    });
  };

  const fetchAnalytics = () => {
    api.get("/analytics")
      .then(res => setAnalytics(res.data));
  };

  const scrapeJobs = () => {
    api.get("/scrape")
      .then(() => {
        fetchJobs();
        fetchAnalytics();
      });
  };

  const updateStatus = (id, status) => {
    api.put(`/update-status/${id}`, null, {
      params: { status }
    }).then(fetchJobs);
  };

  useEffect(() => {
    fetchJobs();
    fetchAnalytics();
  }, [page]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🇮🇳 India Job Tracker</h1>

      <button onClick={scrapeJobs}>Fetch Latest Jobs</button>

      <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        source={source}
        setSource={setSource}
        applyFilters={() => { setPage(1); fetchJobs(); }}
      />

      <Analytics data={analytics} />

      <JobList jobs={jobs} updateStatus={updateStatus} />

      <Pagination
        page={page}
        total={total}
        limit={limit}
        setPage={setPage}
      />
    </div>
  );
}

export default App;
