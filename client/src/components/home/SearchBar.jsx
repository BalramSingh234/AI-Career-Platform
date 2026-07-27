
function SearchBar({ search, setSearch }) {
 
  return (
    <div className="search-bar">
      <input type="text" placeholder="Search for jobs..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <p>You typed: {search}</p>
      <button>Search</button>
    </div>
  );
}

export default SearchBar;