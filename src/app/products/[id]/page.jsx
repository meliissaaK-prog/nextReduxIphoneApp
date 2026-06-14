'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '@/store/favoritesSlice';
import { addToCart } from '@/store/cartSlice';
import Sales from '@/components/Sales';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);
  const existingItem = product ? favorites.find(item => item.id === product.id) : null;
  const isFavorite = existingItem !== null;

  useEffect(() => {
    async function fetchProduct() {
      const resp = await fetch(`http://localhost:1452/api/products/${id}`);
      const data = await resp.json();
      setProduct(data);
    }
    fetchProduct();
  }, [id]);

  const handleToggleFavorite = () => {
    if (product) {
      dispatch(toggleFavorite(product));
    }
  };

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  if (!product) return <div className="text-center py-20 text-2xl">Loading...</div>;

  const getChar = (name) => {
    const item = product.characteristics?.find(c => c.characteristic === name);
    return item ? `${item.value} ${item.unit_type !== 'значение' ? item.unit_type : ''}` : '—';
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 justify-center items-start mb-16">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-row sm:flex-col gap-3 order-2 sm:order-1">
              {product.images?.map((img, index) => (
                <div
                  key={index}
                  className="cursor-pointer rounded-lg overflow-hidden"
                  style={{ width: '74.88px', height: '93px', opacity: index === 0 ? 1 : 0.5 }}
                >
                  <img src={`http://localhost:1452/${img}`} className="w-full h-full object-cover" alt="" />
                </div>
              ))}
            </div>
            <div className="w-full sm:w-[413px] h-[300px] sm:h-[516px] order-1 sm:order-2">
              <img src={`http://localhost:1452/${product.images?.[0]}`} className="w-full h-full object-contain" alt="" />
            </div>
          </div>

          <div className="flex-1 w-full lg:max-w-[560px]">
            <h1 className="text-3xl sm:text-4xl lg:text-6xl italic font-light mb-4">{product.name}</h1>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl sm:text-4xl lg:text-5xl italic font-light text-red-600">
                ${product.discount_price || product.price}
              </span>
              {product.discount_price && (
                <span className="text-xl sm:text-2xl line-through text-gray-400">
                  ${product.price}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Screen size</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Диагональ')}</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Processor</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Процессор')}</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Storage</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Объем встроенной памяти')}</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Battery</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Аккумулятор')}</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Material</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Материал корпуса')}</p>
              </div>
              <div className="bg-[#F4F4F4] rounded-lg p-3 sm:p-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Weight</p>
                <p className="text-sm sm:text-base font-medium">{getChar('Вес')}</p>
              </div>
            </div>

            <p className="text-sm sm:text-base leading-6 underline mb-8 text-gray-600">
              Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <button 
                onClick={handleToggleFavorite}
                className={`border rounded-md py-3 px-4 text-sm sm:text-base transition-colors ${
                  isFavorite 
                    ? 'bg-red-500 text-white border-red-500' 
                    : 'bg-white border-gray-300 text-black hover:bg-gray-50'
                }`}
              >
                {isFavorite ? 'Favorite' : 'Add to Wishlist'}
              </button>
              <button 
                onClick={handleAddToCart}
                className="bg-black text-white rounded-md py-3 px-4 text-sm sm:text-base hover:bg-gray-800 transition-colors"
              >
                Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-[#F6F6F6] rounded-xl w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                  <img src="/Search.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="" />
                </div>
                <div>
                  <p className="text-sm sm:text-base italic">Free Delivery</p>
                  <p className="text-xs sm:text-sm italic text-gray-400">1-2 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#F6F6F6] rounded-xl w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                  <img src="/Search.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="" />
                </div>
                <div>
                  <p className="text-sm sm:text-base italic">In Stock</p>
                  <p className="text-xs sm:text-sm italic text-gray-400">{product.is_available ? 'Today' : 'Out of stock'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#F6F6F6] rounded-xl w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center">
                  <img src="/Search.png" className="w-5 h-5 sm:w-6 sm:h-6" alt="" />
                </div>
                <div>
                  <p className="text-sm sm:text-base italic">Guaranteed</p>
                  <p className="text-xs sm:text-sm italic text-gray-400">{product.guarantee} year</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-16">
          <div className="bg-gray-100 w-full flex justify-center py-8 sm:py-12">
            <div className="bg-white rounded-lg w-full mx-4 sm:mx-0 sm:w-[1120px] p-6 sm:p-12">
              <h2 className="text-2xl sm:text-3xl font-semibold mb-6">Details</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-sm sm:text-base">
                Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display.
              </p>
              
              <table className="w-full text-sm sm:text-base">
                <tbody>
                  {product.characteristics?.map((char, idx) => (
                    <tr key={idx} className="border-b border-gray-100">
                      <td className="py-3 text-gray-500 w-1/3">{char.characteristic}</td>
                      <td className="py-3 text-gray-800">
                        {char.value} {char.unit_type !== 'значение' ? char.unit_type : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className='bg-[#FAFAFA] max-w-[184px] px-3 py-6 rounded-md text-center'>
            <span className='text-4xl sm:text-5xl italic'>{product.rating}</span>
            <p className='text-[#323232] italic text-xs sm:text-sm'>of {product.count_review} reviews</p>
            <div className='flex justify-center mt-2'>
              <img src='/Stars (1).png' alt="stars" />
            </div>
          </div>
        </div>

        <h4 className="mb-6 text-xl sm:text-[24px] font-medium text-gray-800 italic">
          Discounts up to -50%
        </h4>
        <Sales limit={4} />
      </div>
    </div>
  );
}