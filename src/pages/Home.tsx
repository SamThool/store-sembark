import { FilterBar } from '../components/FilterBar';
import { ProductCard } from '../components/ProductCard';
import { useProductFilters } from '../hooks/useProductFilters';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export function Home() {
  const {
    products,
    isLoading,
    error,
    availableCategories,
    selectedCategories,
    sort,
    toggleCategory,
    clearCategories,
    setSort,
    offset,
    hasMore,
    handleNextPage,
    handlePrevPage,
  } = useProductFilters();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          Discover <span className="text-primary">Premium</span> Gear
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          Elevate your lifestyle with our curated collection of high-quality products designed for the modern aesthetic.
        </p>
      </div>

      {!error && availableCategories.length > 0 && (
        <FilterBar
          availableCategories={availableCategories}
          selectedCategories={selectedCategories}
          sort={sort}
          toggleCategory={toggleCategory}
          clearCategories={clearCategories}
          setSort={setSort}
        />
      )}

      {error ? (
        <div data-cy="error-state" className="py-20 text-center bg-red-50 rounded-2xl border border-red-100">
          <h3 className="text-xl font-medium text-red-800 mb-2">Something went wrong</h3>
          <p data-cy="error-message" className="text-red-600">{error}</p>
          <button data-cy="retry-button" onClick={() => window.location.reload()} className="mt-6 px-6 py-2 bg-red-600 text-white rounded-lg">
            Retry Loading
          </button>
        </div>
      ) : isLoading ? (
        <div data-cy="loading-skeleton" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm animate-pulse">
              <div className="aspect-square bg-slate-200"></div>
              <div className="p-5">
                <div className="h-3 w-1/3 bg-slate-200 rounded mb-4"></div>
                <div className="h-4 w-3/4 bg-slate-200 rounded mb-2"></div>
                <div className="h-4 w-1/2 bg-slate-200 rounded mb-6"></div>
                <div className="flex justify-between items-center mt-4">
                  <div className="h-6 w-1/4 bg-slate-200 rounded"></div>
                  <div className="h-8 w-8 bg-slate-200 rounded-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div data-cy="empty-state" className="py-20 text-center bg-white rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-medium text-slate-900 mb-2">No products found</h3>
          <p className="text-slate-500">Try adjusting your filters to see more results.</p>
        </div>
      ) : (
        <>
          <div data-cy="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in duration-500 mb-12">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div data-cy="pagination" className="flex justify-center items-center gap-6 pb-8 border-t border-slate-100 pt-8">
            <button
              data-cy="prev-page"
              onClick={handlePrevPage}
              disabled={offset === 0}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${
                offset === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-md'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <div data-cy="page-indicator" className="text-sm font-medium text-slate-500 bg-slate-50 px-4 py-2 rounded-lg border border-slate-100">
              Page {Math.floor(offset / 20) + 1}
            </div>
            <button
              data-cy="next-page"
              onClick={handleNextPage}
              disabled={!hasMore}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${
                !hasMore
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-slate-900 text-white hover:bg-primary shadow-slate-900/20 shadow-lg'
              }`}
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
