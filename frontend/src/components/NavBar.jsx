import React from 'react';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Stylized Branding Frame */}
        <div className="flex items-center gap-0.5 cursor-pointer">
          <span className="text-3xl font-extrabold tracking-tighter text-black">Change</span>
          <span className="text-3xl font-extrabold tracking-tighter text-red-600">Makers</span>
        </div>

        {/* Minimal Navigation Hooks */}
        <div className="flex items-center gap-10">
          <span className="text-sm font-semibold text-emerald-800 cursor-pointer">Explore Missions</span>
          <span className="text-sm font-semibold text-gray-500 cursor-pointer">Donations</span>
          
          {/* Accent Button */}
          <button className="bg-emerald-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md hover:bg-emerald-700 transition">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}