"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-[#2a3441] px-4 py-3 sm:px-6 lg:px-8">
      <div className="flex w-full max-w-7xl mx-auto items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-4 text-white">
          <div className="size-6 text-[#4285f4]">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fillRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-lg font-bold">AutoCap</h2>
        </Link>
        
        <div className="hidden sm:flex items-center gap-8">
          <Link href="/dashboard" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link href="/my-projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            My Projects
          </Link>
          <Link href="#" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
            Account
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-orange-400" />
          
          {/* Mobile menu button */}
          <button
            className="sm:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="sm:hidden border-t border-[#2a3441] bg-[#1a1f2e] mt-3">
          <div className="px-4 py-3 space-y-3">
            <Link 
              href="/dashboard" 
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/my-projects" 
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              My Projects
            </Link>
            <Link 
              href="#" 
              className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}