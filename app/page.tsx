import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar Placeholder (Visual only, real nav is in layout) */}
      <div className="h-16"></div>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-20 lg:pt-20 lg:pb-28">
        <div className="container relative z-10">
          <div className="grid grid-2 items-center gap-12 lg:gap-20">
            <div className="text-left animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                The new standard for booking
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-6 leading-[1.1]">
                Book trusted <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
                  professionals
                </span>
              </h1>

              <p className="text-xl text-gray-500 mb-8 max-w-lg leading-relaxed">
                Elevate your lifestyle with top-tier barbers, massage therapists, and wellness experts. Verified, rated, and ready to book.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/search" className="btn btn-accent text-lg px-8 py-4 shadow-glow hover:shadow-glow-lg transition-all">
                  Find a Professional
                </Link>
                <Link href="/signup" className="btn btn-outline text-lg px-8 py-4">
                  List Your Business
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-4 text-sm text-gray-500">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 shadow-sm overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p>Trusted by <span className="font-bold text-gray-900">2,000+</span> professionals</p>
              </div>
            </div>

            {/* Hero UI Mockup */}
            <div className="relative hidden md:block">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-gradient-subtle opacity-50 rounded-full blur-3xl -z-10"></div>

              <div className="relative z-10">
                {/* Main Profile Card */}
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 max-w-md mx-auto relative">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Pro" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">Alex Rivera</h3>
                        <p className="text-indigo-600 font-medium text-sm">Master Barber</p>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-yellow-400 text-sm">★★★★★</span>
                          <span className="text-gray-400 text-xs">(128 reviews)</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold">
                      Available
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-indigo-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm">✂️</div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">Signature Cut</p>
                          <p className="text-gray-500 text-xs">45 mins</p>
                        </div>
                      </div>
                      <span className="font-bold text-gray-900">$45</span>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-indigo-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-sm">🧔</div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">Beard Trim</p>
                          <p className="text-gray-500 text-xs">30 mins</p>
                        </div>
                      </div>
                      <span className="font-bold text-gray-900">$25</span>
                    </div>
                  </div>

                  <button className="w-full btn btn-primary py-3 shadow-lg shadow-indigo-200">
                    Book Appointment
                  </button>
                </div>

                {/* Floating Notification Card */}
                <div className="absolute top-1/2 -right-8 bg-white rounded-xl shadow-xl p-4 border border-gray-50 animate-float z-20 max-w-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-lg">
                      ✓
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Status</p>
                      <p className="text-sm font-bold text-gray-900">Booking Confirmed!</p>
                    </div>
                  </div>
                </div>

                {/* Floating Calendar Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 border border-gray-50 animate-float z-20" style={{ animationDelay: '1.5s' }}>
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-50 text-indigo-600 rounded-lg p-2 text-center min-w-[3rem]">
                      <p className="text-xs font-bold uppercase">Oct</p>
                      <p className="text-lg font-bold">24</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">10:00 AM</p>
                      <p className="text-xs text-gray-500">Signature Cut</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section bg-gray-50/50 border-y border-gray-100">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Explore Categories</h2>
              <p className="text-gray-500">Curated professionals for your every need.</p>
            </div>
            <Link href="/search" className="text-indigo-600 font-medium hover:text-indigo-700 hidden md:block">
              View all categories →
            </Link>
          </div>

          <div className="grid grid-2 md:grid-3 lg:grid-6 gap-4">
            {[
              { icon: "✂️", name: "Barber", count: "120+" },
              { icon: "💆", name: "Massage", count: "85+" },
              { icon: "🦴", name: "Chiro", count: "40+" },
              { icon: "💅", name: "Nails", count: "200+" },
              { icon: "💄", name: "Makeup", count: "90+" },
              { icon: "🧘", name: "Yoga", count: "50+" },
            ].map((cat) => (
              <Link href={`/search?category=${cat.name.toLowerCase()}`} key={cat.name} className="group">
                <div className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:border-indigo-300 hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                  <h3 className="font-semibold text-gray-900">{cat.name}</h3>
                  <p className="text-xs text-gray-400 mt-1">{cat.count} Pros</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section bg-gray-50 py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-indigo-600 text-sm font-medium mb-4 shadow-sm">
              Why Prexi?
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Redefining the booking experience</h2>
            <p className="text-gray-500 text-lg">We've reimagined every step to be simple, secure, and premium.</p>
          </div>

          <div className="grid grid-1 md:grid-3 gap-8">
            <div className="group p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                🛡️
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Professionals</h3>
              <p className="text-gray-500 leading-relaxed">
                Every professional undergoes a strict license verification process. We ensure safety so you can book with peace of mind.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                ⚡
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Booking</h3>
              <p className="text-gray-500 leading-relaxed">
                See real-time availability and book in seconds. Say goodbye to phone tag and waiting for confirmation texts.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
              <div className="w-14 h-14 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center text-2xl mb-6 group-hover:bg-pink-600 group-hover:text-white transition-colors duration-300">
                💎
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Premium Experience</h3>
              <p className="text-gray-500 leading-relaxed">
                From discovery to cashless payment, enjoy a seamless, high-end experience designed for your modern lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        {/* Simple decorative background */}
        <div className="absolute inset-0 bg-indigo-900/20"></div>

        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Ready to elevate your business?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join the fastest-growing network of top-tier professionals. <br />
            Zero upfront fees. Full control.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link href="/signup" className="btn btn-accent text-lg px-12 py-5 shadow-glow hover:scale-105 transition-transform w-full sm:w-auto">
              Get Started Now
            </Link>
            <Link href="/search" className="btn btn-outline border-gray-600 text-gray-300 hover:bg-white/10 hover:border-white hover:text-white text-lg px-12 py-5 transition-all w-full sm:w-auto">
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
