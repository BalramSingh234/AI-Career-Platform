
function SearchBar({ search, setSearch }) {

  return (
    <div className="input-group mt-4">
      <input
        type="text"
        className="form-control"
        placeholder="Search for jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button className="btn btn-primary">
        Search
      </button>
    </div>
  );
}

export default SearchBar;