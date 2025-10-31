import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getMyCloset, removeItemFromMyCloset } from '../lib/supabaseHelpers';
import ClosetGrid from '../components/ClosetGrid';
import PageHeader from '../components/PageHeader';
import AddItemModal from '../components/AddItemModal';
import { Loader2, Plus } from 'lucide-react';

const MyCloset = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      fetchMyCloset();
    } else {
      setLoading(false);
      setError('Please log in to view your closet.');
    }
  }, [user]);

  const fetchMyCloset = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getMyCloset();
      setItems(data || []);
      setError(null); // Clear any previous errors
    } catch (err) {
      console.error('Error loading my closet:', err);
      // Check if it's a table doesn't exist error
      if (err.message?.includes('relation') || err.message?.includes('does not exist')) {
        setError('Database tables not set up. Please run universal-closet-schema.sql in Supabase Dashboard → SQL Editor.');
      } else {
        setError(err.message || 'Failed to load your closet. Please try again.');
      }
      setItems([]); // Ensure items is empty array on error
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = async (itemId) => {
    if (!window.confirm('Remove this item from your closet?')) {
      return;
    }

    try {
      await removeItemFromMyCloset(itemId);
      fetchMyCloset(); // Refresh
    } catch (err) {
      console.error('Error removing item:', err);
      alert('Failed to remove item. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_#fafafa,_#f1f1f1,_#ececec)]">
        <div className="text-center">
          <Loader2 className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4 text-purple-500" />
          <p className="text-gray-600 font-medium">Loading your closet...</p>
        </div>
      </div>
    );
  }

  if (error && !loading) {
    // Only show full error screen if it's a critical setup error
    if (error.includes('Database tables not set up')) {
      return (
        <div className="min-h-screen pb-28 flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_#fafafa,_#f1f1f1,_#ececec)]">
          <div className="text-center max-w-md px-6">
            <div className="w-20 h-20 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Setup Required</h3>
            <p className="text-red-600 mb-4">{error}</p>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4 text-left">
              <p className="text-sm text-gray-700 mb-2 font-semibold">Quick Fix:</p>
              <ol className="text-sm text-gray-600 space-y-1 list-decimal list-inside">
                <li>Go to Supabase Dashboard → SQL Editor</li>
                <li>Open <code className="bg-gray-200 px-1 rounded">universal-closet-schema.sql</code></li>
                <li>Copy and run the SQL</li>
                <li>Then run <code className="bg-gray-200 px-1 rounded">setup-universal-closet-storage.sql</code></li>
              </ol>
            </div>
            <button
              onClick={fetchMyCloset}
              className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="min-h-screen pb-28 bg-[radial-gradient(circle_at_top_left,_#fafafa,_#f1f1f1,_#ececec)]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <PageHeader
          title="My Closet"
          subtitle={`Your personal wardrobe collection • ${items.length} items`}
        />
        
        {/* Show error banner if there's an error but still show content */}
        {error && !loading && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-xl text-sm">
            <p className="font-semibold mb-1">⚠️ {error}</p>
            <button
              onClick={fetchMyCloset}
              className="text-yellow-900 underline hover:text-yellow-700"
            >
              Try refreshing
            </button>
          </div>
        )}
        
        <ClosetGrid
          items={items}
          onAction={handleRemoveItem}
          showRemove={true}
        />
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsAddModalOpen(true)}
        className="fixed bottom-28 right-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white p-5 rounded-full shadow-2xl hover:shadow-purple-500/50 hover:scale-110 transition-all duration-300 z-40"
        title="Add new item"
      >
        <Plus size={24} />
      </button>

      {/* Add Item Modal */}
      <AddItemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onItemAdded={fetchMyCloset}
      />
    </div>
  );
};

export default MyCloset;

