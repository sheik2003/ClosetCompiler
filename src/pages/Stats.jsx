import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import StatCard from '../components/StatCard';
import { getItems, getLooks, getCalendarEntries } from '../lib/supabaseHelpers';
import { Package, DollarSign, TrendingUp, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Stats = () => {
  const [items, setItems] = useState([]);
  const [looks, setLooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [itemsData, looksData] = await Promise.all([
        getItems(),
        getLooks()
      ]);
      setItems(itemsData);
      setLooks(looksData);
    } catch (err) {
      console.error('Error loading stats:', err);
      setError('Failed to load statistics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats from data
  const itemCount = items.length;
  const totalValue = items.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
  
  // Color distribution
  const colorDistribution = items.reduce((acc, item) => {
    const color = item.color || 'Unknown';
    acc[color] = (acc[color] || 0) + 1;
    return acc;
  }, {});

  const colorData = {
    labels: Object.keys(colorDistribution),
    datasets: [
      {
        label: 'Items',
        data: Object.values(colorDistribution),
        backgroundColor: 'rgba(139, 92, 246, 0.8)',
        borderColor: 'rgba(139, 92, 246, 1)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const colorOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading statistics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button 
            onClick={loadStats}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Style Stats</h1>
          <p className="text-gray-600">Your wardrobe analytics</p>
        </div>
        
        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="Total Items"
            value={itemCount}
            icon={Package}
          />
          <StatCard
            title="Closet Value"
            value={`$${totalValue.toLocaleString()}`}
            subtitle="Estimated total"
            icon={DollarSign}
          />
          <StatCard
            title="Total Looks"
            value={looks.length}
            subtitle="outfits created"
            icon={TrendingUp}
          />
          <StatCard
            title="Categories"
            value={new Set(items.map(i => i.category)).size}
            subtitle="different types"
            icon={Award}
          />
        </div>

        {/* Color Distribution Chart */}
        {Object.keys(colorDistribution).length > 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Color Distribution</h3>
            <Bar data={colorData} options={colorOptions} />
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8 text-center text-gray-500">
            <p>No color data available yet. Add items to see color distribution.</p>
          </div>
        )}

        {/* Category Distribution */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Items by Category</h3>
          <div className="space-y-4">
            {['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Shoes'].map((category) => {
              const count = items.filter(i => i.category === category).length;
              if (count === 0) return null;
              return (
                <div key={category} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {count}
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">{category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-purple-500 to-purple-600 h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${(count / itemCount) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium w-12 text-right">{count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
