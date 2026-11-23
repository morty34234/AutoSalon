import { useState, useMemo } from 'react';
import { useCars } from '../hooks/useCars';
import CarCard from '../components/CarCard';
import FilterPanel from '../components/FilterPanel';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import '../styles/CatalogPage.css'; 

export default function CatalogPage() {
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('none');
  
  const { cars, loading, error } = useCars(filters);

  const processedCars = useMemo(() => {
    let result = [...cars];
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(car => `${car.make} ${car.model}`.toLowerCase().includes(query));
    }
    if (sortOrder === 'asc') result.sort((a, b) => a.price - b.price);
    else if (sortOrder === 'desc') result.sort((a, b) => b.price - a.price);
    return result;
  }, [cars, searchQuery, sortOrder]);

  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <div className="catalog-header">
        <h1 className="catalog-title">Каталог автомобилей</h1>
        <p className="catalog-subtitle">Найдено автомобилей: {loading ? '...' : processedCars.length}</p>
      </div>

      <div className="catalog-toolbar">
        <input 
          type="text" 
          className="search-input"
          placeholder="Поиск по марке или модели..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <select 
          className="sort-select"
          value={sortOrder} 
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="none">Сортировка: По умолчанию</option>
          <option value="asc">Цена: по возрастанию</option>
          <option value="desc">Цена: по убыванию</option>
        </select>
      </div>

      <FilterPanel filters={filters} setFilters={setFilters} />

      {loading ? (
        <Loader />
      ) : processedCars.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="catalog-grid">
          {processedCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}