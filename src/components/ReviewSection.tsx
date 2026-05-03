"use client"

import { Star, StarHalf } from "lucide-react"
import { motion } from "framer-motion"

const reviews = [
  {
    id: 1,
    name: "Maria Garcia",
    rating: 5,
    comment: "The best paletas in town! The mango chili is to die for. Authentic and fresh.",
    date: "2 days ago",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
  },
  {
    id: 2,
    name: "John Smith",
    rating: 4,
    comment: "Great variety and friendly service. The coconut paleta was amazing, just wish they stayed open later!",
    date: "1 week ago",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    rating: 4.5,
    comment: "Absolutely delicious. You can taste the real fruit in every bite. My kids love the strawberry cream.",
    date: "2 weeks ago",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100",
  },
]

export default function ReviewSection() {
  return (
    <section className="py-20 bg-white" id="reviews">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              <Star className="fill-current" />
              <Star className="fill-current" />
              <Star className="fill-current" />
              <Star className="fill-current" />
              <StarHalf className="fill-current" />
            </div>
            <span className="text-2xl font-bold text-gray-900">4.5</span>
          </div>
          <p className="text-gray-600">Average based on 500+ happy customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-pink-50 p-8 rounded-3xl shadow-sm border border-pink-100 flex flex-col"
            >
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.floor(review.rating) ? "fill-current" : i < review.rating ? "fill-current opacity-50" : "text-gray-300"}
                  />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6">&ldquo;{review.comment}&rdquo;</p>
              <div className="flex items-center gap-3 mt-auto">
                <img src={review.image} alt={review.name} className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                <div className="flex flex-col">
                  <span className="font-bold text-gray-900 text-sm">{review.name}</span>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
