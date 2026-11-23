import '../styles/FilterPanel.css';

export default function FilterPanel({ filters, setFilters }) {
  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label className="filter-label">Марка:</label>
        <select 
          className="filter-control"
          value={filters.make || ''} 
          onChange={(e) => setFilters({ ...filters, make: e.target.value })}
        >
          <option value="">Все марки</option>
          <option value="Toyota">Toyota</option>
          <option value="BMW">BMW</option>
          <option value="Kia">Kia</option>
        </select>
      </div>
      <div className="filter-group">
        <label className="filter-label">Цена до (₽):</label>
        <input 
          type="number" 
          className="filter-control"
          value={filters.maxPrice || ''} 
          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} 
          placeholder="Например, 3000000"
        />
      </div>
    </div>
  );
}