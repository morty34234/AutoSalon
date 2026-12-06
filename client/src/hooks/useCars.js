import { useEffect, useState } from 'react';
import { fetchCars } from '../utils/api';

export function useCars(filters = {}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const filterString = JSON.stringify(filters);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchCars(filters)
      .then((data) => {
        if (!cancelled) setCars(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [filterString]);
  [JSON.stringify(filters)]);

  return { cars, loading, error };
}