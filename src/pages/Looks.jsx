import { useState, useEffect } from 'react';
import { Plus, Sparkles, X } from 'lucide-react';
import LookCard from '../components/LookCard';
import OutfitBuilder from '../components/OutfitBuilder';
import { getLooks, getMyCloset, getItems, deleteLook } from '../lib/supabaseHelpers';

const Looks = () => {
  const [looks, setLooks] = useState([]);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [editingLook, setEditingLook] = useState(null);
  const [viewingLook, setViewingLook] = useState(null);
  const [closetItems, setClosetItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const looksData = await getLooks();
      setLooks(looksData);
      
      // Try to get items from new system first, fallback to old system
      let itemsData = [];
      try {
        const closetData = await getMyCloset();
        itemsData = closetData.map(closetEntry => closetEntry.item).filter(Boolean);
      } catch (err) {
        // Fallback to old items table if new system not set up
        console.log('New closet system not available, using old items table');
        try {
          itemsData = await getItems();
        } catch (itemsErr) {
          console.error('Error loading items:', itemsErr);
        }
      }
      setClosetItems(itemsData);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load looks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateLook = () => {
    setEditingLook(null);
    setIsBuilderOpen(true);
  };

  const handleEditLook = (look) => {
    setEditingLook(look);
    setIsBuilderOpen(true);
  };

  const handleDeleteLook = async (lookId) => {
    try {
      await deleteLook(lookId);
      // Refresh looks from Supabase
      const looksData = await getLooks();
      setLooks(looksData);
    } catch (err) {
      console.error('Error deleting look:', err);
      alert('Failed to delete look. Please try again.');
    }
  };

  const handleViewLook = (look) => {
    // Open the Outfit Builder with this look loaded so user sees the canvas format
    setEditingLook(look);
    setIsBuilderOpen(true);
  };

  const handleCloseBuilder = async () => {
    setIsBuilderOpen(false);
    setEditingLook(null);
    // Refresh looks from Supabase
    try {
      const looksData = await getLooks();
      setLooks(looksData);
    } catch (err) {
      console.error('Error refreshing looks:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pb-28 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your looks...</p>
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
            onClick={loadData}
            className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen pb-28">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Looks</h1>
            <p className="text-gray-600">{looks.length} outfit combinations created</p>
          </div>

          {/* Create New Look Card */}
          <button
            onClick={handleCreateLook}
            className="w-full mb-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl p-8 flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-1 transition-all duration-300"
          >
            <Plus size={24} />
            <span className="text-lg font-semibold">Create New Look</span>
            <Sparkles size={20} />
          </button>
        
        {/* Looks Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {looks.map((look, index) => (
            <div
              key={look.id}
              style={{ animationDelay: `${index * 50}ms` }}
              className="animate-fade-in"
            >
              <LookCard
                look={look}
                onView={handleViewLook}
                onEdit={handleEditLook}
                onDelete={handleDeleteLook}
              />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {looks.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Sparkles className="text-purple-500" size={32} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No looks yet</h3>
            <p className="text-gray-500 mb-6">Create your first outfit combination</p>
            <button
              onClick={handleCreateLook}
              className="inline-flex items-center gap-2 bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors"
            >
              <Plus size={20} />
              <span>Create Look</span>
            </button>
          </div>
        )}
        </div>
      </div>

      {/* Outfit Builder Modal */}
      <OutfitBuilder
        isOpen={isBuilderOpen}
        onClose={handleCloseBuilder}
        closetItems={closetItems}
        editingLook={editingLook}
      />

      {/* Look View Modal removed; viewing now reuses OutfitBuilder canvas */}
    </>
  );
};

export default Looks;

