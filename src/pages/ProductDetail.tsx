import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, ShoppingBag, Star, Truck, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { fetchProduct } from '../services/api';
import type { Product } from '../services/api';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!id) return;
      try {
        setIsLoading(true);
        const data = await fetchProduct(id);
        if (active) setProduct(data);
      } catch(e: any) {
        if (active) setError(e.message || "Failed to load product boundaries.");
      } finally {
        if (active) setIsLoading(false);
      }
    };
    load();
    return () => { active = false };
  }, [id]);

  if (isLoading) {
     return (
       <div className="min-h-[60vh] flex flex-col justify-center items-center">
          <div className="animate-spin w-12 h-12 border-4 border-slate-200 border-t-primary rounded-full mb-4"></div>
          <p className="text-slate-500 font-medium">Gathering product details...</p>
       </div>
     );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h2>
        <p className="text-slate-500 mb-8">{error || "The item you're looking for doesn't exist or has been removed."}</p>
        <Link to="/" className="btn-primary">Return to Catalog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to all products
      </Link>
      
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 p-6 md:p-10">
          <div className="rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 aspect-square">
            <img 
              src={product.thumbnail} 
              alt={product.name} 
              className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500"
            />
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                {product.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1 rounded-full text-yellow-700 font-medium text-sm">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                {product.rating} Rating
              </div>
            </div>
            
            <div className="text-4xl font-extrabold text-slate-900 mb-8">
              ${product.price.toFixed(2)}
            </div>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-4 rounded-xl">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Free Express Shipping</span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 bg-slate-50 p-4 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">2 Year Warranty</span>
              </div>
            </div>
            
            <div className="mt-auto">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product);
                }}
                className="w-full btn-primary py-4 text-base font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
