function SortBy({ sortBy, setSortBy }) {
    return (
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Default</option>
              <option value="company-asc">Company (A-Z)</option>
               <option value="company-desc">Company (Z-A)</option>
          </select>
    );
}

export default SortBy;