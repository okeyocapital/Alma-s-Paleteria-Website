"use client"

import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-orange-50 to-transparent" />
      <div className="absolute -top-20 -left-20 -z-10 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-50" />
      
      <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
              <Star size={16} className="fill-current" />
              <span>The City&apos;s #1 Rated Paleteria</span>
            </div>
            <h1 className="text-6xl lg:text-8xl font-black text-gray-900 leading-[0.9] mb-8">
              FRUITFUL <br />
              <span className="text-pink-500">FRESHNESS</span> <br />
              IN EVERY BITE.
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg mx-auto lg:mx-0">
              Handcrafted gourmet paletas made with 100% natural ingredients and recipes passed down through generations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto bg-pink-500 text-white text-lg font-bold px-10 py-5 rounded-[2rem] hover:bg-pink-600 transition-all shadow-xl shadow-pink-100 flex items-center justify-center gap-2 group">
                Order Delivery
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="w-full sm:w-auto bg-white text-gray-900 text-lg font-bold px-10 py-5 rounded-[2rem] border-2 border-gray-100 hover:border-gray-200 transition-all">
                Find a Location
              </button>
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: -5 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative z-10"
          >
            <div className="w-full aspect-[4/5] rounded-[4rem] shadow-2xl relative overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1501443762994-82bd5dabb87f?auto=format&fit=crop&q=80&w=800" 
                 alt="Gourmet Paleteria Ice Cream"
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>
            
            {/* Floating badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -right-8 top-20 bg-white p-6 rounded-3xl shadow-xl z-20 border border-gray-50"
            >
              <div className="text-3xl font-black text-pink-500">100%</div>
              <div className="text-xs font-bold text-gray-500 uppercase tracking-widest">Natural Fruit</div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -left-8 bottom-40 bg-white p-6 rounded-3xl shadow-xl z-20 border border-gray-50"
            >
              <div className="flex gap-1 text-yellow-400 mb-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-current" />)}
              </div>
              <div className="text-sm font-bold text-gray-900 italic">&ldquo;Pure Bliss!&rdquo;</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
