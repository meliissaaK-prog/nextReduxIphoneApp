'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Sales({ limit = null }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getDiscountedProducts() {
      const resp = await fetch('http://localhost:1452/api/products/');
      const data = await resp.json();
      const discounted = data.filter(product => product.discount_price > 0);
      setProducts(discounted);
    }
    getDiscountedProducts();
  }, []);

  const displayedProducts = limit ? products.slice(0, limit) : products;

  if (!displayedProducts.length) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 py-12 text-center">
        <p className="text-gray-500">No discounted products available</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 justify-items-center">
        {displayedProducts.map((product) => {
          const discountPercent = Math.round(((product.price - product.discount_price) / product.price) * 100);
          
          return (
            <Link href={`/products/${product.id}`} key={product.id} className="w-full flex justify-center">
              <div
                className="bg-gray-100 rounded-lg overflow-hidden cursor-pointer transition-transform hover:scale-105 relative w-full max-w-[268px] h-[456px] p-6"
              >
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    -{discountPercent}%
                  </span>
                </div>

                <div className="relative mb-4">
                  <img
                    src={`http://localhost:1452/${product.images}`}
                    alt={product.name}
                    className="w-full h-auto rounded-md"
                  />
                  <div className="absolute top-2 right-2">
                    <img src='/Search.png' alt="search" className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                  
                  <div className="flex items-center gap-2">
                    <p className="text-red-600 text-lg sm:text-xl font-semibold">
                      ${product.discount_price}
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm line-through">
                      ${product.price}
                    </p>
                  </div>
                  
                  <button className="bg-black text-white mt-4 px-4 py-2 sm:py-3 rounded-lg w-full text-sm sm:text-base">
                    Buy Now
                  </button>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}