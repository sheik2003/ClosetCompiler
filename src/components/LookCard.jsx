import { Eye, Edit3, Trash2 } from 'lucide-react';

const LookCard = ({ look, onView, onEdit, onDelete }) => {
  // Extract items from Supabase structure (look_items relation)
  const lookItems = look.look_items?.map(li => li.items).filter(Boolean) || [];
  const itemCount = lookItems.length;

  const handleView = (e) => {
    e.stopPropagation();
    if (onView) onView(look);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    if (onEdit) onEdit(look);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) {
      if (window.confirm(`Are you sure you want to delete "${look.name}"?`)) {
        onDelete(look.id);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group">
      <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        {look.image_url ? (
          <img
            src={look.image_url}
            alt={look.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x600?text=Outfit';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4">
            {itemCount > 0 ? (
              <div className="grid grid-cols-2 gap-2 w-full">
                {lookItems.slice(0, 4).map((item) => (
                  <div key={item.id} className="aspect-square rounded-xl overflow-hidden bg-white shadow-sm">
                    <img
                      src={item.image_url || 'https://via.placeholder.com/200?text=Item'}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200?text=Item';
                      }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-400">
                <p className="text-sm">No items</p>
              </div>
            )}
          </div>
        )}
        
        {/* Hover Toolbar */}
        <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleView}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-md"
            title="View larger"
          >
            <Eye size={16} className="text-gray-700" />
          </button>
          <button
            onClick={handleEdit}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-purple-100 transition-colors shadow-md"
            title="Edit look"
          >
            <Edit3 size={16} className="text-gray-700" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-red-100 transition-colors shadow-md"
            title="Delete look"
          >
            <Trash2 size={16} className="text-red-600" />
          </button>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-base text-gray-900 mb-1">{look.name}</h3>
        <p className="text-sm text-gray-500">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
          {look.created_at && ` • ${new Date(look.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
        </p>
      </div>
    </div>
  );
};

export default LookCard;

