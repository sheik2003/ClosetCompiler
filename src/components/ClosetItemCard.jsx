import { motion } from 'framer-motion';
import { X } from 'lucide-react';

const ClosetItemCard = ({ item, onAction, actionLabel, showRemove }) => {
  const displayItem = item.item || item;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      <div className="aspect-square relative overflow-hidden bg-gray-50 rounded-t-2xl">
        <img
          src={displayItem.image_url || displayItem.image || 'https://via.placeholder.com/400?text=Item'}
          alt={displayItem.name}
          className="w-full h-full object-contain p-2"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400?text=Item';
          }}
        />
      </div>
      
      <div className="p-3 text-center">
        <h3 className="font-medium text-gray-800 truncate text-sm mb-1">{displayItem.name}</h3>
        <p className="text-xs text-gray-500 capitalize">{displayItem.category}</p>
      </div>

      {onAction && actionLabel && (
        <button
          onClick={() => onAction(displayItem.id)}
          className="absolute inset-0 bg-black/40 text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-2xl"
        >
          {actionLabel}
        </button>
      )}

      {showRemove && onAction && (
        <button
          onClick={() => onAction(displayItem.id)}
          className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-gray-500 hover:text-red-500 p-1.5 rounded-full shadow-md transition-colors opacity-0 group-hover:opacity-100"
          title="Remove from closet"
        >
          <X size={16} />
        </button>
      )}
    </motion.div>
  );
};

export default ClosetItemCard;

