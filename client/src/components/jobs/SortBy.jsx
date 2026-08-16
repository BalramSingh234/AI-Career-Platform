function SortBy({ sortBy, setSortBy }) {
    return (
        <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
        >
            <option value="default">Default</option>
            <option value="company-asc">Company (A-Z)</option>
            <option value="company-desc">Company (Z-A)</option>
            <option value="salary-asc">Low → High</option>
            <option value="salary-desc">High-Low</option>
        </select>
    );
}

export default SortBy;