import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getPublicItems, addItemToMyCloset } from '../lib/supabaseHelpers';
import ClosetGrid from '../components/ClosetGrid';
import PageHeader from '../components/PageHeader';
import { Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UniversalCloset = () => {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedItems, setAddedItems] = useState(new Set());

  useEffect(() => {
    fetchUniversalCloset();
  }, []);

  const fetchUniversalCloset = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getPublicItems();
      setItems(data);
    } catch (err) {
      console.error('Error loading universal closet:', err);
      setError('Failed to load universal closet. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCloset = async (itemId) => {
    if (!user) {
      alert('Please log in to add items to your closet');
      return;
    }

    try {
      const result = await addItemToMyCloset(itemId);
      
      if (result.alreadyAdded) {
        alert('This item is already in your closet!');
      } else {
        // Show success feedback
        setAddedItems(new Set([...addedItems, itemId]));
        setTimeout(() => {
          setAddedItems(new Set());
        }, 2000);
      }
    } catch (err) {
      console.error('Error adding item:', err);
      if (err.message?.includes('duplicate') || err.message?.includes('unique')) {
        alert('This item is already in your closet!');
      } else {
        alert('Failed to add item. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_#f0f0f0,_#e5e5e5,_#dcdcdc)]">
        <div className="text-center">
          <Loader2 className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4 text-purple-500" />
          <p className="text-gray-600 font-medium">Loading universal closet...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_#f0f0f0,_#e5e5e5,_#dcdcdc)]">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchUniversalCloset}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-28 bg-[radial-gradient(circle_at_top_left,_#f0f0f0,_#e5e5e5,_#dcdcdc)]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <PageHeader
          title="Universal Closet"
          subtitle={`Discover and add styles from others • ${items.length} items available`}
        />
        <ClosetGrid
          items={items}
          onAction={handleAddToCloset}
          actionLabel="+ Add to My Closet"
        />
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {addedItems.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-28 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 z-50"
          >
            <Check size={20} />
            <span className="font-semibold">Added to your closet!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UniversalCloset;

