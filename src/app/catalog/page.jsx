'use client';

import Products from '@/components/Products';
import { useState } from 'react';

export default function Page() {
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOrder, setSortOrder] = useState('');

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const handleSortChange = (e) => {
        const value = e.target.value;
        if (value === 'price-asc') {
            setSortOrder('price-asc');
        } else if (value === 'price-desc') {
            setSortOrder('price-desc');
        } else {
            setSortOrder('');
        }
    };

    return (
        <div>
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                    
                    <div className="w-full md:w-[280px] ">
                        
                        <div className="mb-6">
                            <span className="text-sm font-medium text-gray-700 mb-2 block">Sort by</span>
                            <select
                                value={sortOrder}
                                onChange={handleSortChange}
                                className="w-full h-10 px-4 py-2 rounded-lg border border-gray-300 bg-white  cursor-pointer text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                                style={{ borderWidth: '0.5px' }}
                            >
                                <option value="">Choose</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                        </div>

                        <div className="mb-6">
                            <span className="text-sm font-medium text-gray-700 mb-2 block">Search</span>
                            <form className="relative" onSubmit={(e) => e.preventDefault()}>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={handleSearchChange}
                                    placeholder="Search products..."
                                    className="w-full bg-[#F5F5F5] rounded-xl px-4 py-3 pl-12 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300"
                                />
                                <img src='/Search.png' className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60" alt="search" />
                            </form>
                        </div>

                        <div className="mb-6">
                            <span className="text-sm font-medium text-gray-700 mb-3 block">Brands</span>
                            <div className="flex flex-col gap-3">
                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Apple</span>
                                    <span className="text-gray-400 text-sm">110</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Samsung</span>
                                    <span className="text-gray-400 text-sm">125</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Xiaomi</span>
                                    <span className="text-gray-400 text-sm">68</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Poco</span>
                                    <span className="text-gray-400 text-sm">44</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">OPPO</span>
                                    <span className="text-gray-400 text-sm">36</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Honor</span>
                                    <span className="text-gray-400 text-sm">10</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Motorola</span>
                                    <span className="text-gray-400 text-sm">34</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Nokia</span>
                                    <span className="text-gray-400 text-sm">22</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-2 py-1 rounded-md transition-colors">
                                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black" />
                                    <span className="text-gray-700 flex-1">Realme</span>
                                    <span className="text-gray-400 text-sm">35</span>
                                </label>
                            </div>
                        </div>

                    </div>

                    <div className="flex-1">
                        <Products 
                            limit={8}
                            searchQuery={searchQuery}
                            sortOrder={sortOrder}
                        />
                    </div>
                    
                </div>
            </div>
        </div>
    );
}