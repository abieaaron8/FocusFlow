import { useState, useMemo } from 'react';

export function useFilteredSearch(items, searchFields, filterKey = 'department') {
  const [query, setQuery] = useState('');
  const [filterValue, setFilterValue] = useState('All');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return items.filter((item) => {
      const matchesFilter =
        filterValue === 'All' || item[filterKey] === filterValue;

      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      return searchFields.some((field) => {
        const val = item[field];
        return typeof val === 'string' && val.toLowerCase().includes(normalizedQuery);
      });
    });
  }, [items, query, filterValue, filterKey, searchFields]);

  const resetFilters = () => {
    setQuery('');
    setFilterValue('All');
  };

  return {
    query,
    setQuery,
    filterValue,
    setFilterValue,
    filteredItems,
    resetFilters,
  };
}
