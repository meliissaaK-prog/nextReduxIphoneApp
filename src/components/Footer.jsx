import React from 'react'

export default function Footer() {
  return (
    <footer className='bg-black text-gray-400 py-12 sm:py-16'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12'>
          <div className='text-center sm:text-left'>
            <span className='text-white text-xl sm:text-2xl font-semibold block mb-4 sm:mb-6'>
              cyber
            </span>
            <p className='text-gray-400 leading-relaxed text-sm sm:text-base'>
              We are a residential interior design firm
              located in Portland. Our boutique-studio offers more than
            </p>
          </div>

          <div className='text-center sm:text-left'>
            <span className='text-white text-lg sm:text-xl font-semibold block mb-4 sm:mb-6'>
              Services
            </span>
            <ul className='space-y-2 sm:space-y-3'>
              <li className='text-sm sm:text-base'>Bonus program</li>
              <li className='text-sm sm:text-base'>Gift cards</li>
              <li className='text-sm sm:text-base'>Credit and payment</li>
              <li className='text-sm sm:text-base'>Service contracts</li>
              <li className='text-sm sm:text-base'>Non-cash account</li>
              <li className='text-sm sm:text-base'>Payment</li>
            </ul>
          </div>

          <div className='text-center sm:text-left'>
            <span className='text-white text-lg sm:text-xl font-semibold block mb-4 sm:mb-6'>
              Assistance to the buyer
            </span>
            <ul className='space-y-2 sm:space-y-3'>
              <li className='text-sm sm:text-base'>Find an order</li>
              <li className='text-sm sm:text-base'>Terms of delivery</li>
              <li className='text-sm sm:text-base'>Exchange and return of goods</li>
              <li className='text-sm sm:text-base'>Guarantee</li>
              <li className='text-sm sm:text-base'>Frequently asked questions</li>
              <li className='text-sm sm:text-base'>Terms of use of the site</li>
            </ul>
          </div>
        </div>

        <div className='flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-800'>
          <img src='/Search.png' className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer'/>
          <img src='/Search.png' className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer'/>
          <img src='/Search.png' className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer'/>
          <img src='/Search.png' className='w-5 h-5 sm:w-6 sm:h-6 cursor-pointer'/>
        </div>
      </div>
    </footer>
  )
}