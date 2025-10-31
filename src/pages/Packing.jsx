import { useState, useEffect } from 'react';
import { Plus, MapPin, Calendar } from 'lucide-react';
import { getPackingLists, createPackingList } from '../lib/supabaseHelpers';

const Packing = () => {
  const [packingLists, setPackingLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPackingLists();
  }, []);

  const loadPackingLists = async () => {
    try {
      setLoading(true);
      const lists = await getPackingLists();
      setPackingLists(lists);
    } catch (err) {
      console.error('Error loading packing lists:', err);
      setError('Failed to load packing lists. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async () => {
    try {
      const newList = {
        name: `Trip ${packingLists.length + 1}`,
        cover_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop',
        notes: '',
        trip_date: new Date().toISOString().split('T')[0]
      };
      const created = await createPackingList(newList);
      setPackingLists([created, ...packingLists]);
    } catch (err) {
      console.error('Error creating packing list:', err);
      alert('Failed to create packing list. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading packing lists...</p>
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
            onClick={loadPackingLists}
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Packing Lists</h1>
          <p className="text-gray-600">{packingLists.length} trips planned</p>
        </div>

        {/* Create New List Button */}
        <button
          onClick={handleCreateList}
          className="w-full mb-8 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl p-8 flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-300"
        >
          <Plus size={24} />
          <span className="text-lg font-semibold">Plan New Trip</span>
        </button>
        
        {/* Packing Lists Grid */}
        {packingLists.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <p className="text-gray-500 mb-4">No packing lists yet</p>
            <button
              onClick={handleCreateList}
              className="text-purple-500 hover:text-purple-600 font-medium"
            >
              + Create your first packing list
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packingLists.map((list) => {
              const itemCount = list.packing_list_items?.length || 0;
              return (
                <div
                  key={list.id}
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="aspect-[2/1] relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    <img
                      src={list.cover_url || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop'}
                      alt={list.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Trip Name Overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin size={20} className="text-white" />
                        <h3 className="text-2xl font-bold text-white">{list.name}</h3>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span className="flex items-center gap-1">
                        <span className="font-semibold text-gray-900">{itemCount}</span> items
                      </span>
                    </div>
                    
                    {list.notes && (
                      <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3 mb-3 italic">
                        {list.notes}
                      </p>
                    )}
                    
                    {list.trip_date && (
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar size={14} />
                        <span>{new Date(list.trip_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Packing;
