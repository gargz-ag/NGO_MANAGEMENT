import Link from "next/link";
import { ArrowRight, Heart, Users, Globe } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 opacity-90"></div>
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8">
            Empower Change, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Transform Lives.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10">
            Join our global community of changemakers. Your contribution, no matter how small, creates a ripple effect of hope and opportunity.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/dashboard/user"
              className="px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-300 flex items-center"
            >
              Start Donating <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/register"
              className="px-8 py-4 bg-white text-indigo-600 border border-indigo-100 rounded-full font-semibold text-lg hover:bg-indigo-50 transition-all shadow-sm flex items-center"
            >
              Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <Heart className="h-8 w-8 text-red-600" />
                </div>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">$5M+</h3>
              <p className="text-gray-500 font-medium">Funds Raised</p>
            </div>
            <div className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">50k+</h3>
              <p className="text-gray-500 font-medium">Active Donors</p>
            </div>
            <div className="p-6">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <Globe className="h-8 w-8 text-green-600" />
                </div>
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-2">120+</h3>
              <p className="text-gray-500 font-medium">Countries Reached</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Impact Areas</h2>
            <p className="mt-4 text-lg text-gray-500">We focus on sustainable development goals to ensure long-term change.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Education", color: "bg-orange-500", desc: "Providing quality education to underprivileged children." },
              { title: "Clean Water", color: "bg-cyan-500", desc: "Ensuring access to clean and safe drinking water." },
              { title: "Healthcare", color: "bg-emerald-500", desc: "Delivering essential medical supplies and care." }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className={`h-48 ${item.color} opacity-80 flex items-center justify-center`}>
                  <span className="text-white text-5xl font-bold opacity-20">{item.title[0]}</span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 mb-6">{item.desc}</p>
                  <Link href="/dashboard/user" className="text-indigo-600 font-semibold hover:text-indigo-800 inline-flex items-center">
                    Support this cause <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
