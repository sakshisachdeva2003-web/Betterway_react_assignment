export default function Filters({
  products,
  onSearch,
  category,
  setCategory,
  sort,
  setSort,
  clearFilters
}) {
  const categories = ["all", ...new Set(products.map(p => p.category))];

  return (
    <div className="filters">
      <input placeholder="Search products" onChange={e => onSearch(e.target.value)} />

      <select value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map(cat => (
          <option key={cat}>{cat}</option>
        ))}
      </select>

      <select value={sort} onChange={e => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button onClick={clearFilters}>Clear All</button>
    </div>
  );
}