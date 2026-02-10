import { Heart, MapPin, Clock, Package, TrendingUp, Users } from 'lucide-react';
import Navigation from './Navigation';

interface NGODashboardProps {
  onNavigate: (page: 'listings' | 'analytics') => void;
  onLogout: () => void;
}

export default function NGODashboard({ onNavigate, onLogout }: NGODashboardProps) {
  const availableFood = [
    {
      id: 1,
      foodType: 'Fresh Vegetables',
      quantity: '25 kg',
      expiry: '2 days',
      location: 'Downtown Market',
      distance: '1.2 km',
      donor: 'Fresh Mart',
    },
    {
      id: 2,
      foodType: 'Packaged Meals',
      quantity: '40 portions',
      expiry: '1 day',
      location: 'Central Kitchen',
      distance: '3.5 km',
      donor: 'City Restaurant',
    },
    {
      id: 3,
      foodType: 'Dairy Products',
      quantity: '15 liters',
      expiry: '3 days',
      location: 'City Center',
      distance: '2.8 km',
      donor: 'Dairy Fresh',
    },
  ];

  const claimedFood = [
    {
      id: 1,
      foodType: 'Baked Goods',
      quantity: '50 items',
      pickupTime: 'Today, 3:00 PM',
      location: 'Main Street Bakery',
      status: 'Ready for Pickup',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation
        userType="ngo"
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">NGO Dashboard</h1>
          <p className="text-gray-600">Browse available food donations and manage pickups</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <Heart className="h-8 w-8 text-rose-500" />
              <span className="text-sm font-medium text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
                This Week
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">24</div>
            <div className="text-gray-600">Donations Received</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <Users className="h-8 w-8 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Impact
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">486</div>
            <div className="text-gray-600">People Fed</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-8 w-8 text-teal-600" />
              <span className="text-sm font-medium text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                Growth
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">+18%</div>
            <div className="text-gray-600">vs Last Month</div>
          </div>
        </div>

        {claimedFood.length > 0 && (
          <div className="bg-white rounded-xl shadow-md mb-8">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Active Pickups</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {claimedFood.map((food) => (
                  <div
                    key={food.id}
                    className="border-2 border-emerald-200 bg-emerald-50 rounded-lg p-5"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900">{food.foodType}</h3>
                          <span className="text-xs font-medium px-3 py-1 rounded-full bg-emerald-600 text-white">
                            {food.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-3">
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Package className="h-4 w-4" />
                            <span className="text-sm">{food.quantity}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{food.pickupTime}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-gray-600">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">{food.location}</span>
                          </div>
                        </div>
                      </div>
                      <button className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium">
                        Get Directions
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Available Donations</h2>
            <p className="text-gray-600 mt-1">Claim donations near your location</p>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {availableFood.map((food) => (
                <div
                  key={food.id}
                  className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{food.foodType}</h3>
                        <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                          {food.donor}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-4 mt-3">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Package className="h-4 w-4" />
                          <span className="text-sm">{food.quantity}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">Expires in {food.expiry}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{food.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-emerald-600">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm font-medium">{food.distance} away</span>
                        </div>
                      </div>
                    </div>
                    <button className="px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium shadow-sm">
                      Claim Donation
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
