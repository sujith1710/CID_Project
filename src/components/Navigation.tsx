import { Leaf, LogOut, BarChart3, List } from 'lucide-react';

interface NavigationProps {
  userType: 'donor' | 'ngo' | null;
  onNavigate: (page: 'listings' | 'analytics' | 'donor' | 'ngo') => void;
  onLogout: () => void;
}

export default function Navigation({ userType, onNavigate, onLogout }: NavigationProps) {
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => userType === 'donor' ? onNavigate('donor') : userType === 'ngo' ? onNavigate('ngo') : onLogout()}
            className="flex items-center space-x-2 hover:opacity-80 transition"
          >
            <Leaf className="h-8 w-8 text-emerald-600" />
            <span className="text-2xl font-bold text-gray-800">FoodFlow</span>
          </button>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('listings')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition"
            >
              <List className="h-5 w-5" />
              <span>Browse Food</span>
            </button>
            <button
              onClick={() => onNavigate('analytics')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition"
            >
              <BarChart3 className="h-5 w-5" />
              <span>Analytics</span>
            </button>
            {userType && (
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
