import { Trash2 } from 'lucide-react';

const ItemCard = ({ item, onClick, onDelete }) => {
  const handleDeleteClick = (e) => {
    e.stopPropagation(); // Prevent triggering onClick when clicking delete
    if (onDelete) {
      onDelete(item.id);
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group relative"
    >
      <div className="aspect-square relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <img
          src={item.image_url || item.image || 'https://via.placeholder.com/400?text=Clothing+Item'}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400?text=Clothing+Item';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Delete Button - Shows on hover */}
        {onDelete && (
          <button
            onClick={handleDeleteClick}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg z-10"
            title="Delete item"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm text-gray-900 truncate mb-1">{item.name}</h3>
        <p className="text-sm text-purple-600 font-medium">${item.price}</p>
      </div>
    </div>
  );
};

export default ItemCard;

