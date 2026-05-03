"use client"

import { User, Award, Zap, Heart } from "lucide-react"
import { motion } from "framer-motion"

export default function CustomerProfile() {
  return (
    <section className="py-20 bg-pink-50" id="membership">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Join the <span className="text-pink-600">Paleteria Club</span>
            </h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Become a VIP member and earn rewards with every bite. Track your favorite flavors, get exclusive deals, and be the first to try our seasonal creations.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-pink-200 p-3 rounded-2xl text-pink-600">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Loyalty Rewards</h3>
                  <p className="text-gray-600">Earn 1 point for every $1 spent. 100 points = Free Paleta!</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-pink-200 p-3 rounded-2xl text-pink-600">
                  <Zap size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Priority Access</h3>
                  <p className="text-gray-600">Skip the line and get notified of limited-edition drops.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full max-w-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-white"
            >
              <div className="bg-gradient-to-br from-pink-500 to-orange-400 p-8 text-white">
                <div className="flex justify-between items-start mb-12">
                  <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
                    <User size={40} className="text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs uppercase tracking-widest opacity-80">Membership Level</div>
                    <div className="text-xl font-bold">Gold Member</div>
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-1">Alma Paleta</div>
                  <div className="text-sm opacity-80">Member since 2023</div>
                </div>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Points Progress</span>
                    <span className="text-sm font-bold text-pink-600">85/100</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: "85%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="bg-pink-500 h-full rounded-full"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Favorite Flavors</div>
                  <div className="flex flex-wrap gap-2">
                    {["Mango Chili", "Strawberry Cream", "Horchata"].map(flavor => (
                      <span key={flavor} className="px-4 py-2 bg-pink-50 text-pink-600 rounded-full text-sm font-semibold border border-pink-100">
                        {flavor}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="w-full bg-gray-900 text-white font-bold py-4 rounded-2xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                  <Heart size={20} className="fill-current text-pink-500" />
                  View My Rewards
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
