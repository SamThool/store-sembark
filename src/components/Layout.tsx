import { Outlet, Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Layout() {
  const { itemCount } = useCart();

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <header className="sticky top-0 z-50 glass-effect border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <Link data-cy="nav-logo" to="/" className="flex items-center gap-3 group">
              <div className="bg-slate-900 text-white p-2 rounded-xl group-hover:bg-primary transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">
                Sam<span className="text-slate-400">Store</span>
              </span>
            </Link>
            
            <nav className="hidden md:flex flex-row space-x-8 text-sm font-medium text-slate-600">
              <Link to="/" className="hover:text-primary transition-colors">Shop</Link>
              <a href="#" className="hover:text-primary transition-colors">Collections</a>
              <a href="#" className="hover:text-primary transition-colors">Our Story</a>
            </nav>
            
            <div className="flex items-center">
              <Link data-cy="nav-cart-link" to="/cart" className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <ShoppingBag className="w-6 h-6" />
                {itemCount > 0 && (
                  <span data-cy="cart-badge" className="absolute top-0 right-0 w-4 h-4 flex items-center justify-center bg-primary text-[10px] font-bold text-white rounded-full border-2 border-white shadow-sm transform translate-x-1/4 -translate-y-1/4">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow bg-slate-50/50">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex justify-between items-center flex-col md:flex-row gap-6">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-slate-900" />
              <span className="font-bold text-xl tracking-tight text-slate-900">
                Sam<span className="text-slate-400">Store</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} SamStore. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
