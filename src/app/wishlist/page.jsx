'use client';
import { useSelector } from 'react-redux';
import Link from 'next/link';

export default function FavoritesPage() {
  const favorites = useSelector((state) => state.favorites.items);

  if (favorites.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">Your Favorites</h1>
        <p className="text-gray-500">No favorite products yet</p>
        <Link href="/" className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Your Favorites</h1>
      
      <div className="flex flex-col gap-4">
        {favorites.map((product) => (
          <Link 
            key={product.id} 
            href={`/products/${product.id}`}
            className="flex flex-col sm:flex-row sm:items-center gap-4 py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <div className="">
              <img 
                src={`http://localhost:1452/${product.images?.[0]}`} 
                alt={product.name}
                className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-lg"
              />
            </div>
            
            <div className="flex-1">
              <h3 className="font-semibold text-base sm:text-lg hover:text-gray-300 transition-colors">
                {product.name}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <p className="text-black text-lg sm:text-xl font-bold">
                  ${ product.price}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Link href="/catalog" className="inline-block bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}