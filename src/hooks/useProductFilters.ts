import { useSearchParams } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { fetchProducts, fetchCategories } from '../services/api';
import type { Product, ApiCategory } from '../services/api';

export type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const offset = parseInt(searchParams.get('offset') || '0', 10);
  const limit = 20;

  const selectedCategories = searchParams.getAll('category');
  const sort = (searchParams.get('sort') || 'recommended') as SortOption;

  const [cache, setCache] = useState<Record<number, Product[]>>({});
  const [rawProducts, setRawProducts] = useState<Product[]>([]);
  const [availableCategories, setAvailableCategories] = useState<ApiCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then(cats => { if (active) setAvailableCategories(cats); })
      .catch(e => console.warn('Could not load categories', e));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      if (cache[offset]) {
        setRawProducts(cache[offset]);
        setIsLoading(false);
        setError(null);
        return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchProducts({ offset, limit });
        if (active) {
          setRawProducts(data);
          setCache(prev => ({ ...prev, [offset]: data }));
        }
      } catch (err: any) {
        if (active) setError(err.message || 'Failed to load products from server.');
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadData();
    return () => { active = false; };
  }, [offset, cache]);

  const products = useMemo(() => {
    let result = [...rawProducts];

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category));
    }

    switch (sort) {
      case 'price-asc':  return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'name-asc':   return result.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':  return result.sort((a, b) => b.name.localeCompare(a.name));
      default:           return result;
    }
  }, [rawProducts, selectedCategories, sort]);

  const toggleCategory = (name: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('offset', '0');
    const existing = next.getAll('category');
    next.delete('category');
    if (existing.includes(name)) {
      existing.filter(c => c !== name).forEach(c => next.append('category', c));
    } else {
      [...existing, name].forEach(c => next.append('category', c));
    }
    setSearchParams(next);
  };

  const clearCategories = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('category');
    next.set('offset', '0');
    setSearchParams(next);
  };

  const setSort = (value: SortOption) => {
    const next = new URLSearchParams(searchParams);
    if (value === 'recommended') next.delete('sort');
    else next.set('sort', value);
    setSearchParams(next);
  };

  const handleNextPage = () => {
    const next = new URLSearchParams(searchParams);
    next.set('offset', String(offset + limit));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevPage = () => {
    const next = new URLSearchParams(searchParams);
    next.set('offset', String(Math.max(0, offset - limit)));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return {
    availableCategories,
    products,
    rawProducts,
    selectedCategories,
    sort,
    toggleCategory,
    clearCategories,
    setSort,
    isLoading,
    error,
    offset,
    hasMore: rawProducts.length === limit,
    handleNextPage,
    handlePrevPage,
  };
}
