import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import CustomerProfile from "@/components/CustomerProfile"
import ReviewSection from "@/components/ReviewSection"

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-pink-100 selection:text-pink-600">
      <Navbar />
      <Hero />
      <CustomerProfile />
      <ReviewSection />
      
      {/* Footer */}
      <footer className="py-12 bg-gray-900 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="text-2xl font-black italic mb-6 tracking-tighter">ALMA&apos;S PALETERIA</div>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            Crafting the finest Mexican ice pops with love and tradition since 1998.
          </p>
          <div className="flex justify-center gap-6 mb-8 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
          </div>
          <div className="pt-8 border-t border-gray-800 text-sm text-gray-500">
            © {new Date().getFullYear()} Alma&apos;s Paleteria. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
