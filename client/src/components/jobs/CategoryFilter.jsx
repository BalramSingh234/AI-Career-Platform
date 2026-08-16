function CategoryFilter({ category, setCategory }) {

    return (

        <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
        >
            <option value="All">All</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Full Stack">Full Stack</option>
        </select>
    );
}

export default CategoryFilter;