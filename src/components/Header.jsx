'use client'
import Link from 'next/link'
import React, { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="w-full bg-white relative">
      <nav className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4'>
        <div className='flex items-center justify-between gap-4'>
          <Link href='/'>

            <img src='/logo.png' className='h-8 sm:h-10' alt='Logo' />
          </Link>

          <div className='hidden lg:block flex-1 max-w-md mx-4'>
            <form className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-[#F5F5F5] rounded-xl px-4 py-2.5 sm:py-3 pl-11 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
              />
              <img
                src='/Search.png'
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60"
              />
            </form>
          </div>

          <div className='hidden lg:flex items-center gap-3 sm:gap-4 md:gap-6'>
            <Link href='/wishlist'>

              <img
                src='/fav.png'
                className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer hover:scale-110 transition-transform'
              />
            </Link>

            <Link href='/cart'>

              <img
                src='/cart.png'
                className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer hover:scale-110 transition-transform'
              />
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className='lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors'
          >
            <img
              src='/burger.png'
              className='w-6 h-6 sm:w-7 sm:h-7'
            />
          </button>
        </div>
      </nav>

      <div
        className={`
          lg:hidden fixed top-0 left-0 right-0 bg-white shadow-2xl z-50 
          transform transition-transform duration-300 ease-in-out
          ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}
        `}
      >
        <div className='flex items-center justify-between p-4 border-b'>
          <h2 className='text-xl font-semibold'>Menu</h2>
          <button
            onClick={() => setIsMenuOpen(false)}
            className='p-2 hover:bg-gray-100 rounded-full'
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className='p-4 space-y-4'>
          <Link href='/wishlist'>

            <button className='flex items-center gap-4 w-full p-3 hover:bg-gray-50 rounded-xl transition-colors'>
              <img src='/fav.png' className='w-6 h-6' />
              <span className='text-lg'>Favorites</span>
            </button>
          </Link>

          <Link href='/cart'>

            <button className='flex items-center gap-4 w-full p-3 hover:bg-gray-50 rounded-xl transition-colors'>
              <img src='/cart.png' className='w-6 h-6' />
              <span className='text-lg'>Cart</span>
            </button>
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className='lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40'
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </div>
  )
}