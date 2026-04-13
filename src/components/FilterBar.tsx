import { Filter, ArrowUpDown, ChevronDown, Check } from 'lucide-react';
import type { ApiCategory } from '../services/api';
import type { SortOption } from '../hooks/useProductFilters';

interface FilterBarProps {
  availableCategories: ApiCategory[];
  selectedCategories: string[];
  sort: SortOption;
  toggleCategory: (name: string) => void;
  clearCategories: () => void;
  setSort: (value: SortOption) => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc',   label: 'Price: Low → High' },
  { value: 'price-desc',  label: 'Price: High → Low' },
  { value: 'name-asc',    label: 'Name: A → Z' },
  { value: 'name-desc',   label: 'Name: Z → A' },
];

export function FilterBar({
  availableCategories,
  selectedCategories,
  sort,
  toggleCategory,
  clearCategories,
  setSort,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-5 mb-8 bg-white p-5 md:p-6 rounded-2xl border border-slate-100 shadow-sm animate-in fade-in duration-500">

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full overflow-x-auto pb-1 sm:pb-0">
        <div className="flex items-center gap-2 text-slate-500 shrink-0">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Category:</span>
        </div>

        <div className="flex flex-nowrap sm:flex-wrap gap-2">
          <button
            data-cy="category-all"
            onClick={clearCategories}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all shrink-0 ${
              selectedCategories.length === 0
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All
          </button>

          {availableCategories.map(cat => {
            const isActive = selectedCategories.includes(cat.name);
            return (
              <button
                key={cat.id}
                data-cy={`category-${cat.id}`}
                onClick={() => toggleCategory(cat.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all shrink-0 ${
                  isActive
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {isActive && <Check className="w-3 h-3" />}
                {cat.name}
              </button>
            );
          })}
        </div>

        {selectedCategories.length > 0 && (
          <span className="text-xs text-primary font-semibold shrink-0 ml-1">
            {selectedCategories.length} selected
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-slate-500 shrink-0">
          <ArrowUpDown className="w-4 h-4" />
          <span className="text-sm font-medium">Sort by:</span>
        </div>

        <div className="relative">
          <select
            data-cy="sort-select"
            value={sort}
            onChange={e => setSort(e.target.value as SortOption)}
            className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2 pl-3 pr-9 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all cursor-pointer hover:bg-slate-100"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
