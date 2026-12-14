function Sidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  sortOrder,
  onSortChange,
  onResetFilters,
}) {
  return (
    <aside className="sidebar-card" aria-label="Product Filters">
      <div className="sidebar-group">
        <span className="sidebar-label">Categories</span>
        <div className="category-filter-list">
          {categories.map((category) => {
            const isSelected =
              selectedCategory.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                type="button"
                className={`filter-option-btn ${isSelected ? 'active' : ''}`}
                onClick={() => onSelectCategory(category)}
              >
                {category === 'All' ? 'All Categories' : category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="sidebar-group">
        <label htmlFor="sort-select" className="sidebar-label">
          Sort By Price
        </label>
        <select
          id="sort-select"
          className="form-control"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="default">Default Order</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      <button
        type="button"
        className="btn btn-outline btn-sm"
        style={{ width: '100%' }}
        onClick={onResetFilters}
      >
        Reset Filters
      </button>
    </aside>
  );
}

export default Sidebar;