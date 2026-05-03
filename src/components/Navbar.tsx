"use client"

import { useState, useEffect } from "react"
import { IceCream, Menu } from "lucide-react"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-pink-500 p-2 rounded-xl text-white">
            <IceCream size={24} />
          </div>
          <span className="text-2xl font-black text-gray-900 tracking-tighter italic">ALMA&apos;S</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-semibold text-gray-700">
          <a href="#" className="hover:text-pink-500 transition-colors">Home</a>
          <a href="#menu" className="hover:text-pink-500 transition-colors">Menu</a>
          <a href="#membership" className="hover:text-pink-500 transition-colors">Membership</a>
          <a href="#reviews" className="hover:text-pink-500 transition-colors">Reviews</a>
          <button className="bg-gray-900 text-white px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all shadow-lg shadow-gray-200">
            Order Now
          </button>
        </div>

        <button className="md:hidden text-gray-900">
          <Menu size={28} />
        </button>
      </div>
    </nav>
  )
}
