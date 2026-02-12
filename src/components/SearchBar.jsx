function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="recipe-search">Search recipes</label>
      <input
        id="recipe-search"
        type="text"
        placeholder="Search by title, category, or ingredient"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  )
}

export default SearchBar
