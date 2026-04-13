import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';

export function Cart() {
  const { cartItems, cartTotal, itemCount, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return (
        <div data-cy="empty-cart" className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
          <div className="bg-slate-100 p-6 rounded-full mb-6">
            <ShoppingBag className="w-12 h-12 text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
          <p className="text-slate-500 mb-8 max-w-sm">Looks like you haven't added any premium gear to your cart yet.</p>
          <Link to="/" className="btn-primary py-3 px-8 text-base">Start Shopping</Link>
        </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Continue Shopping
      </Link>
      
      <h1 className="text-3xl font-extrabold text-slate-900 mb-8 tracking-tight">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <ul data-cy="cart-item-list" className="divide-y divide-slate-100">
              {cartItems.map((item) => (
                <li key={item.id} data-cy="cart-item" className="p-6 md:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                  <div className="w-32 h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                    <img 
                      src={item.thumbnail} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left h-full w-full">
                    <span className="text-[10px] font-bold tracking-widest text-primary uppercase mb-1">
                      {item.category}
                    </span>
                    <h3 data-cy="cart-item-name" className="text-lg font-bold text-slate-900 mb-2 line-clamp-2">
                      {item.name}
                    </h3>
                    
                    <div className="mt-auto w-full flex items-center justify-between pt-4">
                      <div className="flex items-center gap-3">
                        <div data-cy="cart-item-qty" className="text-slate-600 bg-slate-50 px-4 py-2 rounded-lg text-sm font-medium border border-slate-100">
                          Qty: {item.quantity}
                        </div>
                        <button 
                           data-cy="remove-from-cart"
                           onClick={() => removeFromCart(item.id)}
                           className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-2 rounded-lg transition-colors border border-red-100 shadow-sm"
                           aria-label="Remove item"
                           title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div data-cy="cart-item-total" className="text-xl font-bold text-slate-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 sticky top-24">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({itemCount} items)</span>
                <span data-cy="cart-subtotal" className="font-medium text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-slate-900 text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes</span>
                <span className="font-medium text-slate-900">Calculated at checkout</span>
              </div>
            </div>
            
            <div className="border-t border-slate-100 pt-6 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-slate-900">Total</span>
                <span data-cy="cart-total" className="text-3xl font-extrabold text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <button data-cy="checkout-button" className="w-full btn-primary py-4 text-base font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 flex items-center justify-center gap-2">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
