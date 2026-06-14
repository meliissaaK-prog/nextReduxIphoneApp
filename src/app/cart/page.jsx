'use client';
import { useSelector, useDispatch } from 'react-redux';
import Link from 'next/link';
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from '@/store/cartSlice';

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  
  const totalPrice = cartItems.reduce((total, item) => {
    const price = item.discount_price || item.price;
    return total + (price * item.quantity);
  }, 0);

  if (cartItems.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">Your Cart</h1>
        <p className="text-gray-500">Your cart is empty</p>
        <Link href="/catalog" className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          
          
          <div className="flex flex-col gap-4">
            {cartItems.map((item) => {
              const price = item.discount_price || item.price;
              const itemTotal = price * item.quantity;
              
              return (
                <div key={item.id} className="border-b border-gray-200 pb-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="col-span-1 sm:col-span-6">
                      <div className="flex gap-4">
                        <img 
                          src={`http://localhost:1452/${item.images?.[0]}`} 
                          alt={item.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                        />
                        <div>
                          <Link href={`/products/${item.id}`}>
                            <h3 className="font-semibold text-sm sm:text-base hover:text-gray-600 transition-colors">
                              {item.name}
                            </h3>
                          </Link>
                          <button 
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-red-500 text-xs sm:text-sm mt-1 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-center">
                      <span className="text-sm sm:text-base font-medium">${price}</span>
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2">
                      <div className="flex items-center gap-2 justify-start sm:justify-center">
                        <button 
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          className="w-7 h-7 sm:w-8 sm:h-8 border rounded-md hover:bg-gray-50 transition-colors"
                        >
                          -
                        </button>
                        <span className="text-sm sm:text-base w-8 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => dispatch(increaseQuantity(item.id))}
                          className="w-7 h-7 sm:w-8 sm:h-8 border rounded-md hover:bg-gray-50 transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-1 sm:col-span-2 text-left sm:text-right">
                      <span className="text-sm sm:text-base font-semibold">${itemTotal}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="lg:w-96">
          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-lg sm:text-xl font-semibold mb-4">Order Summary</h2>
            
            <div className="mb-4">
              <label className="block text-gray-400 italic text-sm mb-2">
                Discount code / Promo code
              </label>
              <input
                type="text"
                placeholder="Enter promo code"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-sm"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-400 italic text-sm mb-2">
                Your bonus card number
              </label>
              <input
                type="text"
                placeholder="Enter your bonus card number"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black text-sm"
              />
            </div>
            
            <div className="space-y-2 border-t border-gray-200 pt-4 mb-4">
              <div className="flex justify-between text-sm sm:text-base">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="flex justify-between text-base sm:text-lg font-bold mb-6">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={() => dispatch(clearCart())} 
              className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-colors"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}