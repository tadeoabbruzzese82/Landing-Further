'use client';

import { FaGraduationCap, FaHome, FaBookOpen, FaInfoCircle, FaPhoneAlt, FaShoppingCart } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-[#0F172A] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center space-x-2">
          <FaGraduationCap size={28} className="text-white" />
          <span className="font-bold text-lg">
            Further <span className="text-yellow-400">Academy</span>
          </span>
        </div>

        {/* Center - Menu */}
        <div className="hidden md:flex items-center space-x-6 text-gray-300 text-sm font-medium">
          <Link
            href="#"
            className="bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 rounded-full flex items-center space-x-2 text-white font-semibold"
          >
            <FaHome />
            <span>Home</span>
          </Link>

          <Link href="#" className="flex items-center space-x-1 hover:text-white transition">
            <FaBookOpen />
            <span>All Courses</span>
          </Link>

          <Link href="#" className="flex items-center space-x-1 hover:text-white transition">
            <FaInfoCircle />
            <span>About</span>
          </Link>

          <Link href="#" className="flex items-center space-x-1 hover:text-white transition">
            <FaPhoneAlt />
            <span>Contact</span>
          </Link>
        </div>

        {/* Right - Cart + Google Button */}
        <div className="flex items-center space-x-4">
          <Link href="#" className="flex items-center space-x-1 text-gray-300 hover:text-white transition">
            <FaShoppingCart />
            <span>Cart</span>
          </Link>

          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full flex items-center space-x-2 font-semibold hover:opacity-90 transition">
            <FcGoogle />
            <span>Sign in with Google</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
