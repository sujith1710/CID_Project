import { TrendingDown, Users, BarChart3, Leaf, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onLogin: (type: 'donor' | 'ngo') => void;
  onNavigate: (page: 'listings' | 'analytics') => void;
}

export default function LandingPage({ onLogin, onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-emerald-600" />
              <span className="text-2xl font-bold text-gray-800">FoodFlow</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigate('listings')}
                className="text-gray-600 hover:text-gray-900 font-medium transition"
              >
                Browse Food
              </button>
              <button
                onClick={() => onNavigate('analytics')}
                className="text-gray-600 hover:text-gray-900 font-medium transition"
              >
                Analytics
              </button>
              <button
                onClick={() => onLogin('donor')}
                className="px-5 py-2 text-emerald-600 hover:bg-emerald-50 rounded-lg font-medium transition"
              >
                Donor Login
              </button>
              <button
                onClick={() => onLogin('ngo')}
                className="px-5 py-2 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg font-medium transition shadow-sm"
              >
                NGO Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Food Waste into
            <span className="text-emerald-600"> Hope</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Connect surplus food with those in need through intelligent prediction and seamless coordination.
            Join the movement to reduce waste and fight hunger.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => onLogin('donor')}
              className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition shadow-lg hover:shadow-xl flex items-center space-x-2"
            >
              <span>Start Donating</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => onLogin('ngo')}
              className="px-8 py-4 bg-white text-emerald-600 border-2 border-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition"
            >
              Join as NGO
            </button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingDown className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Predictions</h3>
            <p className="text-gray-600 leading-relaxed">
              AI-powered analytics predict food waste patterns, enabling proactive donation coordination
              before food spoils.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition">
            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
              <Users className="h-6 w-6 text-teal-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Instant Matching</h3>
            <p className="text-gray-600 leading-relaxed">
              Real-time connection between donors and NGOs with location-based matching for faster
              food redistribution.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Impact Dashboard</h2>
            <p className="text-xl text-gray-600">Real-time statistics on our collective impact</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl">
              <div className="text-5xl font-bold text-emerald-600 mb-2">12,458</div>
              <div className="text-gray-600 font-medium">Meals Saved</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl">
              <div className="text-5xl font-bold text-teal-600 mb-2">247</div>
              <div className="text-gray-600 font-medium">Active Donors</div>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-cyan-50 to-emerald-50 rounded-2xl">
              <div className="text-5xl font-bold text-cyan-600 mb-2">89</div>
              <div className="text-gray-600 font-medium">Partner NGOs</div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <BarChart3 className="h-16 w-16 mx-auto mb-6 opacity-90" />
          <h2 className="text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of donors and NGOs in creating a sustainable future
          </p>
          <button
            onClick={() => onLogin('donor')}
            className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold hover:bg-gray-50 transition shadow-lg"
          >
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  );
}
