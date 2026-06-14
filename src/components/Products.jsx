'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ShowMoreButton from '@/components/ShowMoreButton';

export default function Products({ limit = null, searchQuery = '', sortOrder = '' }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(limit || 8);

  useEffect(() => {
    async function getProducts() {
      const resp = await fetch('http://localhost:1452/api/products/');
      const data = await resp.json();
      setProducts(data);
    }
    getProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    if (searchQuery) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortOrder === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
    setVisibleCount(limit || 8);
  }, [products, searchQuery, sortOrder, limit]);

  const handleShowMore = () => setVisibleCount(prev => prev + 8);
  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMoreProducts = visibleCount < filteredProducts.length;

  if (!filteredProducts.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-gray-500 text-lg italic">No products found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 justify-items-center">
        {displayedProducts.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id} className="w-full flex justify-center">
            <div
              className="bg-gray-100 rounded-[9px] overflow-hidden cursor-pointer transition-transform hover:scale-105 relative w-full max-w-[268px]"
              style={{
                height: '456px',
                paddingTop: '24px',
                paddingRight: '16px',
                paddingBottom: '24px',
                paddingLeft: '16px',
              }}
            >
              <div className="relative h-auto mb-4">
                <img
                  src={`http://localhost:1452/${product.images}`}
                  alt={product.name}
                  className="w-full h-auto object-cover rounded-md"
                />
                <div className="absolute top-2 right-2">
                  <img src='/Search.png' alt="search" className="w-6 h-6 sm:w-auto" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                <p className="text-lg sm:text-xl font-semibold text-gray-600">${product.price}</p>
                <button className="bg-black text-white mt-4 px-4 py-2 sm:py-3 rounded-lg w-full text-sm sm:text-base cursor-pointer">
                  Buy Now
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <ShowMoreButton onClick={handleShowMore} hasMore={hasMoreProducts} />
    </div>
  );
}