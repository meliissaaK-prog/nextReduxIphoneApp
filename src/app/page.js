import Products from "@/components/Products";
import Sales from "@/components/Sales";
import Link from "next/link";
import React from "react";

export default function Home() {
  return (
    <div>
      <div className="bg-[#211C24] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-40 px-4 py-12 lg:py-0">
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <span className="text-xl sm:text-2xl text-gray-400 tracking-wide">
            Pro.Beyond.
          </span>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[96px] text-white font-light leading-tight lg:leading-none whitespace-normal lg:whitespace-nowrap">
            iPhone 14 Pro
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 italic max-w-md mx-auto lg:mx-0">
            Created to change everything for the better. For everyone
          </p>
          <Link href="/catalog" className="mx-auto lg:mx-0">
            <button className="border border-white px-8 sm:px-10 lg:px-14 py-3 sm:py-4 rounded-md text-white italic w-fit cursor-pointer hover:bg-white hover:text-[#211C24] transition-all">
              Shop Now
            </button>
          </Link>
        </div>
        <div>
          <img src="/Iphone14.png" className="w-64 sm:w-80 md:w-96 lg:w-125" alt="iPhone 14 Pro" />
        </div>
      </div>

      <div className="w-full">
        <div className="flex w-full">
          <div className="flex flex-col flex-1">
            <div className="relative bg-white h-[328px] pr-12 pl-0">
              <img src="/PlayStation.png" className="absolute left-0 top-1/2 -translate-y-1/2 w-48" />
              <div className="h-full flex flex-col justify-center pl-[334px]">
                <span className="text-black text-[49px] italic font-light mb-3">
                  Playstation 5
                </span>
                <p className="text-gray-500 text-sm leading-relaxed max-w-md">
                  Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.
                </p>
              </div>
            </div>

            <div className="flex w-full">
              <div className="relative bg-gray-100 flex-1 h-[272px] pr-12 pl-0">
                <img src="/hero.png" className="absolute left-0 top-1/2 -translate-y-1/2 w-28" />
                <div className="h-full flex flex-col justify-center pl-[156px]">
                  <span className="text-black text-[49px] italic font-light mb-2">
                    Apple AirPods Max
                  </span>
                  <p className="text-gray-500 text-sm">
                    Computational audio.<br />
                    Listen, it's powerful
                  </p>
                </div>
              </div>

              <div className="relative bg-[#353535] flex-1 h-[272px] pr-12 pl-0">
                <img src="36.png" alt="Apple Vision Pro" className="absolute left-0 top-1/2 -translate-y-1/2 w-28" />
                <div className="h-full flex flex-col justify-center pl-[156px]">
                  <span className="text-white text-[49px] italic font-light mb-2">
                    Apple Vision Pro
                  </span>
                  <p className="text-gray-400 text-sm">
                    An immersive way to<br />
                    experience entertainment
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative bg-gray-100 flex-1 h-[600px] pt-11 pr-0 pb-11 pl-14">
            <div className="h-full flex flex-col justify-center">
              <span className="text-black text-[49px] italic font-light mb-4">
                Macbook Air
              </span>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-md">
                The new 15‑inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.
              </p>
              <button className="border border-gray-400 px-8 py-3 text-gray-600 italic w-fit cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
                Shop Now
              </button>
            </div>
            <img src="MacBook.png" alt="MacBook Air" className="absolute right-0 top-1/2 -translate-y-1/2 w-56" />
          </div>
        </div>
      </div> 

      <div className="bg-[#FAFAFA] flex justify-center py-10">
        <div className="w-full max-w-[1440px] px-8">
          <h5 className="mb-6 text-[24px] font-medium text-gray-800 italic">
            Browse By Category
          </h5>

          <div className="flex flex-wrap justify-center lg:justify-between gap-4">
            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic font-medium text-xs sm:text-sm">Phones</span>
            </div>

            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic text-xs sm:text-sm">Smart Watches</span>
            </div>

            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic text-xs sm:text-sm">Cameras</span>
            </div>

            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic text-xs sm:text-sm">Headphones</span>
            </div>

            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic text-xs sm:text-sm">Computers</span>
            </div>

            <div className="bg-gray-100 rounded-[15px] w-[135px] sm:w-[160px] h-[128px] flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-gray-200 transition-all">
              <img src="/Phones.png" className="w-10 h-10 sm:w-auto sm:h-auto" />
              <span className="text-gray-800 italic text-xs sm:text-sm">Gaming</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center lg:justify-start gap-6 lg:gap-10 lg:ml-60 mb-10">
        <h2 className="text-black italic underline text-base sm:text-[18px]">New Arrival</h2>
        <h2 className="text-gray-600 italic text-base sm:text-[18px]">Bestseller</h2>
        <h2 className="text-gray-600 italic text-base sm:text-[18px]">Featured Products</h2>
      </div>

      <div className="max-w-[1440px] w-full mx-auto px-8 py-6">
        <Products limit={8} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-row w-full h-auto pt-10 pb-10">
        <div className="bg-white flex-1 h-full flex flex-col p-8">
          <div className="flex items-center justify-center mb-8">
            <img src="/Macbook1.png" className="w-48 sm:w-64 lg:w-full h-auto object-contain" />
          </div>
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <span className="italic text-2xl sm:text-3xl lg:text-4xl">Popular Products</span>
            <p className="italic text-gray-500 text-sm sm:text-base">
              iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.
            </p>
            <button className="border border-black text-black italic px-8 sm:px-10 py-3 sm:py-4 w-fit mt-4 hover:bg-black hover:text-white transition-all mx-auto lg:mx-0">
              Shop Now
            </button>
          </div>
        </div>

        <div className="bg-[#F9F9F9] flex-1 h-full flex flex-col p-8">
          <div className="flex items-center justify-center mb-8">
            <img src="/Macbook1.png" alt="Product" className="w-48 sm:w-64 lg:w-full h-auto object-contain" />
          </div>
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <span className="italic text-2xl sm:text-3xl lg:text-4xl">iPad Pro</span>
            <p className="italic text-gray-500 text-sm sm:text-base">
              iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.
            </p>
            <button className="border border-black text-black italic px-8 sm:px-10 py-3 sm:py-4 w-fit mt-4 hover:bg-black hover:text-white transition-all mx-auto lg:mx-0">
              Shop Now
            </button>
          </div>
        </div>

        <div className="bg-[#EAEAEA] flex-1 h-full flex flex-col p-8">
          <div className="flex items-center justify-center mb-8">
            <img src="/Macbook1.png" alt="Product" className="w-48 sm:w-64 lg:w-full h-auto object-contain" />
          </div>
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <span className="italic text-2xl sm:text-3xl lg:text-4xl">Samsung Galaxy</span>
            <p className="italic text-gray-500 text-sm sm:text-base">
              iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.
            </p>
            <button className="border border-black text-black italic px-8 sm:px-10 py-3 sm:py-4 w-fit mt-4 hover:bg-black hover:text-white transition-all mx-auto lg:mx-0">
              Shop Now
            </button>
          </div>
        </div>

        <div className="bg-[#2C2C2C] flex-1 h-full flex flex-col p-8">
          <div className="flex items-center justify-center mb-8">
            <img src="/Macbook1.png" alt="Product" className="w-48 sm:w-64 lg:w-full h-auto" />
          </div>
          <div className="flex flex-col gap-4 text-center lg:text-left">
            <span className="italic text-2xl sm:text-3xl lg:text-4xl text-white">Macbook Pro</span>
            <p className="italic text-gray-400 text-sm sm:text-base">
              iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.
            </p>
            <button className="border border-white text-white italic px-8 sm:px-10 py-3 sm:py-4 w-fit mt-4 hover:bg-white hover:text-black transition-all mx-auto lg:mx-0">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white flex justify-center py-10">
        <div className="w-full max-w-[1440px] px-8">
          <h4 className="mb-6 text-[24px] font-medium text-gray-800 italic">
            Discounts up to -50%
          </h4>
          <Sales limit={4} />
        </div>
      </div>

      <div className="relative w-full h-[620px] flex items-center justify-center bg-linear-to-r from-[#2E2E2E] to-[#000000]">
        <div className="absolute left-0 top-0 h-auto flex flex-col overflow-visible">
          <div className="flex overflow-visible">
            <img src="/2.png" className="block" />
            <img src="/1.png" className="block" />
          </div>
          <img src="/3.png" className="block" />
        </div>

        <div className="absolute right-0 top-0 flex flex-col gap-0 overflow-visible">
          <img src="/4.png" className="h-[450px] block" />
          <img src="/5.png" className="h-[210px] w-[370px] block" />
        </div>

        <div className="flex flex-col justify-center py-20 z-10">
          <div className="text-center text-white">
            <h2 className="text-[72px] italic">Big Summer Sale</h2>
            <p className="mt-2 text-[#787878]">Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
            <Link href="/catalog">
              <button className="border px-14 py-3 mt-4 hover:bg-black hover:text-white transition-all">
                Shop Now
              </button>
            </Link>
          </div>
        </div>
      </div> 
    </div>
  );
}