import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Link data-cy="product-card" to={`/product/${product.id}`} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.thumbnail} 
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-semibold text-slate-700">{product.rating}</span>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-2 opacity-80">
          {product.category}
        </span>
        <h3 data-cy="product-name" className="text-slate-900 font-medium leading-normal mb-2 line-clamp-2">
          {product.name}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span data-cy="product-price" className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <button 
            data-cy="add-to-cart"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="p-2.5 bg-slate-50 text-slate-600 rounded-full group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Link>
  );
}
