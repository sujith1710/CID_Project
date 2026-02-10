import { TrendingUp, TrendingDown, Package, Users, Calendar, AlertTriangle } from 'lucide-react';
import Navigation from './Navigation';

interface AnalyticsProps {
  onNavigate: (page: 'listings' | 'donor' | 'ngo') => void;
  onLogout: () => void;
}

export default function Analytics({ onNavigate, onLogout }: AnalyticsProps) {
  const predictions = [
    {
      location: 'Downtown Area',
      predictedWaste: '45 kg',
      trend: 'up',
      confidence: '89%',
      timeframe: 'Next 24 hours',
    },
    {
      location: 'Restaurant District',
      predictedWaste: '67 kg',
      trend: 'up',
      confidence: '92%',
      timeframe: 'Next 24 hours',
    },
    {
      location: 'Farmers Market',
      predictedWaste: '23 kg',
      trend: 'down',
      confidence: '85%',
      timeframe: 'Next 24 hours',
    },
  ];

  const wasteData = [
    { day: 'Mon', waste: 120, saved: 95 },
    { day: 'Tue', waste: 145, saved: 110 },
    { day: 'Wed', waste: 130, saved: 100 },
    { day: 'Thu', waste: 160, saved: 125 },
    { day: 'Fri', waste: 185, saved: 150 },
    { day: 'Sat', waste: 170, saved: 140 },
    { day: 'Sun', waste: 150, saved: 120 },
  ];

  const maxValue = Math.max(...wasteData.map(d => Math.max(d.waste, d.saved)));

  return (
    <div className="min-h-screen">
      <Navigation
        userType={null}
        onNavigate={onNavigate}
        onLogout={onLogout}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Waste Analytics & Predictions</h1>
          <p className="text-gray-600">AI-powered insights to reduce food waste</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <Package className="h-8 w-8 text-emerald-600" />
              <TrendingDown className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">840 kg</div>
            <div className="text-gray-600 text-sm">Food Saved This Week</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <Users className="h-8 w-8 text-teal-600" />
              <TrendingUp className="h-5 w-5 text-teal-600" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">1,247</div>
            <div className="text-gray-600 text-sm">People Fed</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <Calendar className="h-8 w-8 text-cyan-600" />
              <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2 py-1 rounded-full">
                Active
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">28</div>
            <div className="text-gray-600 text-sm">Active Donations</div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="h-8 w-8 text-rose-500" />
              <span className="text-xs font-medium text-rose-500 bg-rose-50 px-2 py-1 rounded-full">
                +22%
              </span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">94%</div>
            <div className="text-gray-600 text-sm">Efficiency Rate</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Weekly Waste Trends</h2>
            <div className="space-y-6">
              {wasteData.map((data, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">{data.day}</span>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-gray-600">
                        Potential: <span className="font-semibold">{data.waste} kg</span>
                      </span>
                      <span className="text-emerald-600">
                        Saved: <span className="font-semibold">{data.saved} kg</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-1 h-8">
                    <div
                      className="bg-gray-200 rounded transition-all"
                      style={{ width: `${(data.waste / maxValue) * 100}%` }}
                    />
                    <div
                      className="bg-emerald-500 rounded transition-all"
                      style={{ width: `${(data.saved / maxValue) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <span className="text-sm text-gray-600">Potential Waste</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-emerald-500 rounded"></div>
                <span className="text-sm text-gray-600">Food Saved</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Distribution by Category</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Produce</span>
                  <span className="text-sm font-semibold text-gray-900">35%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '35%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Bakery</span>
                  <span className="text-sm font-semibold text-gray-900">28%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-teal-500 h-3 rounded-full" style={{ width: '28%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Prepared Foods</span>
                  <span className="text-sm font-semibold text-gray-900">22%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-cyan-500 h-3 rounded-full" style={{ width: '22%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Dairy</span>
                  <span className="text-sm font-semibold text-gray-900">15%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: '15%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              <h2 className="text-2xl font-bold text-gray-900">Waste Predictions</h2>
            </div>
            <p className="text-gray-600 mt-2">AI-powered forecasts of potential food waste</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {predictions.map((prediction, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <h3 className="text-xl font-semibold text-gray-900">{prediction.location}</h3>
                        {prediction.trend === 'up' ? (
                          <div className="flex items-center space-x-1 text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                            <TrendingUp className="h-4 w-4" />
                            <span className="text-xs font-medium">Increasing</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                            <TrendingDown className="h-4 w-4" />
                            <span className="text-xs font-medium">Decreasing</span>
                          </div>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Predicted Waste</p>
                          <p className="text-lg font-semibold text-gray-900">{prediction.predictedWaste}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Confidence</p>
                          <p className="text-lg font-semibold text-gray-900">{prediction.confidence}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Timeframe</p>
                          <p className="text-lg font-semibold text-gray-900">{prediction.timeframe}</p>
                        </div>
                      </div>
                    </div>
                    <button className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium">
                      View Details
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
