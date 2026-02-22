function Filters({
  search, setSearch,
  location, setLocation,
  source, setSource,
  applyFilters
}) {
  return (
    <div style={{ margin: "20px 0" }}>
      <input
        placeholder="Search (Python / QA)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={location} onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Remote">Remote</option>
      </select>

      <select value={source} onChange={(e) => setSource(e.target.value)}>
        <option value="">All Sources</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Naukri">Naukri</option>
        <option value="Indeed">Indeed</option>
      </select>

      <button onClick={applyFilters}>Apply Filters</button>
    </div>
  );
}

export default Filters;
