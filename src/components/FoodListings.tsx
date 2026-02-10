import { Search, Filter, MapPin, Clock, Package } from 'lucide-react';
import Navigation from './Navigation';

interface FoodListingsProps {
  onNavigate: (page: 'analytics' | 'donor' | 'ngo') => void;
  onLogout: () => void;
  userType: 'donor' | 'ngo' | null;
}

export default function FoodListings({ onNavigate, onLogout, userType }: FoodListingsProps) {
  const listings = [
    {
      id: 1,
      foodType: 'Fresh Vegetables',
      quantity: '25 kg',
      expiry: '2 days',
      location: 'Downtown Market',
      category: 'Produce',
      donor: 'Fresh Mart',
      image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 2,
      foodType: 'Baked Goods',
      quantity: '50 items',
      expiry: '1 day',
      location: 'Main Street Bakery',
      category: 'Bakery',
      donor: 'Sunrise Bakery',
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      foodType: 'Packaged Meals',
      quantity: '40 portions',
      expiry: '1 day',
      location: 'Central Kitchen',
      category: 'Prepared',
      donor: 'City Restaurant',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      foodType: 'Dairy Products',
      quantity: '15 liters',
      expiry: '3 days',
      location: 'City Center',
      category: 'Dairy',
      donor: 'Dairy Fresh',
      image: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 5,
      foodType: 'Canned Foods',
      quantity: '100 cans',
      expiry: '30 days',
      location: 'Warehouse District',
      category: 'Pantry',
      donor: 'Bulk Foods Co',
      image: 'https://images.pexels.com/photos/3620411/pexels-photo-3620411.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 6,
      foodType: 'Fresh Fruits',
      quantity: '30 kg',
      expiry: '2 days',
      location: 'Farmers Market',
      category: 'Produce',
      donor: 'Green Valley Farm',
      image: 'https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation
        userType={userType}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Available Food Donations</h1>
          <p className="text-gray-600">Browse and search for food donations in your area</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search for food items..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Filter className="h-5 w-5 text-gray-600" />
              <span className="font-medium text-gray-700">Filters</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <button className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium hover:bg-emerald-200 transition">
              All Categories
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition">
              Produce
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition">
              Bakery
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition">
              Dairy
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition">
              Prepared
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.foodType}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-gray-700 shadow-sm">
                    {listing.category}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{listing.foodType}</h3>
                <p className="text-sm text-gray-600 mb-4">by {listing.donor}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Package className="h-4 w-4" />
                    <span className="text-sm">{listing.quantity}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Expires in {listing.expiry}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{listing.location}</span>
                  </div>
                </div>

                <button className="w-full py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
