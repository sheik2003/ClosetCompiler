import { useState, useEffect, useRef } from 'react';
import { Rnd } from 'react-rnd';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, RotateCcw, Sparkles, ZoomIn, Trash2, RotateCw, Grid3x3, Minus, Plus, Loader2 } from 'lucide-react';
import { createLook, updateLook } from '../lib/supabaseHelpers';

// Draggable Resizable Item Component with Premium Styling
const CanvasItem = ({ item, id, position, size, onUpdate, onRemove, onView, isSelected, onSelect }) => {
  return (
    <Rnd
      size={{ width: size.width, height: size.height }}
      position={{ x: position.x, y: position.y }}
      onDragStop={(e, d) => {
        onUpdate(id, { position: { x: d.x, y: d.y } });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        onUpdate(id, {
          position: { x: position.x, y: position.y },
          size: { width: ref.offsetWidth, height: ref.offsetHeight }
        });
      }}
      bounds="parent"
      lockAspectRatio={false}
      minWidth={80}
      minHeight={80}
      resizeHandleClasses={{
        bottomRight: 'resize-handle'
      }}
      resizeHandleStyles={{
        bottomRight: {
          width: '24px',
          height: '24px',
          right: '-6px',
          bottom: '-6px',
          background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.9), rgba(168, 85, 247, 0.9))',
          border: '3px solid white',
          borderRadius: '50%',
          cursor: 'nwse-resize',
          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        }
      }}
      style={{
        zIndex: isSelected ? 1000 : 10,
      }}
      onMouseDown={() => onSelect(id)}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        className={`relative w-full h-full cursor-move group`}
      >
        {/* Item Container with Premium Shadow and Glow */}
        <div
          className={`relative w-full h-full rounded-2xl overflow-hidden transition-all duration-300 ${
            isSelected
              ? 'ring-4 ring-purple-400/60 ring-offset-2'
              : 'ring-0'
          }`}
          style={{
            filter: isSelected
              ? 'drop-shadow(0 8px 24px rgba(147, 51, 234, 0.4)) drop-shadow(0 2px 8px rgba(0,0,0,0.15))'
              : 'drop-shadow(0 4px 12px rgba(0,0,0,0.15)) drop-shadow(0 1px 3px rgba(0,0,0,0.1))',
            transform: isSelected ? 'scale(1.02)' : 'scale(1)',
          }}
        >
          {/* Image - Transparent PNG support */}
          <motion.img
            src={item.image_url || item.image || 'https://via.placeholder.com/400?text=Item'}
            alt={item.name}
            className="w-full h-full object-contain select-none pointer-events-none"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400?text=Item';
            }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            style={{
              imageRendering: 'high-quality',
            }}
          />

          {/* Subtle overlay gradient for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          {/* Control buttons - appear on hover */}
          <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-200 z-20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                if (onView) onView(item);
              }}
              className="p-2 bg-white/95 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-lg border border-gray-200/50"
              title="View larger"
            >
              <ZoomIn size={16} className="text-gray-700" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                if (onRemove) onRemove(id);
              }}
              className="p-2 bg-red-500/95 backdrop-blur-md rounded-full hover:bg-red-500 transition-colors shadow-lg"
              title="Remove"
            >
              <Trash2 size={16} className="text-white" />
            </motion.button>
          </div>

          {/* Item info tooltip - appears on hover */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          >
            <p className="text-sm font-semibold text-white truncate">{item.name}</p>
            <p className="text-xs text-white/90 capitalize mt-0.5">{item.category}</p>
          </motion.div>

          {/* Selection indicator - premium style */}
          {isSelected && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-3 -left-3 w-6 h-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full border-3 border-white shadow-lg flex items-center justify-center z-30"
            >
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </Rnd>
  );
};

const OutfitBuilder = ({ isOpen, onClose, closetItems, editingLook }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [itemPositions, setItemPositions] = useState({});
  const [itemSizes, setItemSizes] = useState({});
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [outfitName, setOutfitName] = useState('');
  const [viewingItem, setViewingItem] = useState(null);
  const [canvasZoom, setCanvasZoom] = useState(1);
  const [showGrid, setShowGrid] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const canvasRef = useRef(null);

  // Helper to get default position (scattered for visual interest)
  const getDefaultPosition = (index) => {
    const positions = [
      { x: 120, y: 120 },
      { x: 350, y: 180 },
      { x: 180, y: 350 },
      { x: 450, y: 250 },
      { x: 250, y: 500 },
    ];
    return positions[index % positions.length];
  };

  // Helper to get default size based on category
  const getDefaultSize = (category) => {
    const defaults = {
      'Shoes': { width: 160, height: 110 },
      'Bottoms': { width: 200, height: 260 },
      'Tops': { width: 220, height: 300 },
      'Outerwear': { width: 240, height: 340 },
      'Accessories': { width: 140, height: 140 },
    };
    return defaults[category] || { width: 200, height: 220 };
  };

  // Load editing look data when opened
  useEffect(() => {
    if (isOpen && editingLook) {
      setOutfitName(editingLook.name || '');
      const lookItems = editingLook.look_items?.map(li => li.items).filter(Boolean) || [];
      setSelectedItems(lookItems);
      const positions = {};
      const sizes = {};
      lookItems.forEach((item, index) => {
        positions[item.id] = getDefaultPosition(index);
        sizes[item.id] = getDefaultSize(item.category);
      });
      setItemPositions(positions);
      setItemSizes(sizes);
    } else if (isOpen && !editingLook) {
      setOutfitName('');
      setSelectedItems([]);
      setItemPositions({});
      setItemSizes({});
      setSelectedItemId(null);
      setCanvasZoom(1);
      setShowGrid(false);
    }
  }, [isOpen, editingLook]);

  const updateItem = (itemId, updates) => {
    if (updates.position) {
      setItemPositions({
        ...itemPositions,
        [itemId]: updates.position,
      });
    }
    if (updates.size) {
      setItemSizes({
        ...itemSizes,
        [itemId]: updates.size,
      });
    }
  };

  // Keyboard controls for fine-tuning selected item position
  useEffect(() => {
    if (!selectedItemId || !isOpen) return;

    const handleKeyDown = (e) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      e.preventDefault();
      const step = e.shiftKey ? 10 : 1;
      const currentPos = itemPositions[selectedItemId] || { x: 0, y: 0 };

      let newX = currentPos.x;
      let newY = currentPos.y;

      switch (e.key) {
        case 'ArrowUp':
          newY = Math.max(0, currentPos.y - step);
          break;
        case 'ArrowDown':
          newY = currentPos.y + step;
          break;
        case 'ArrowLeft':
          newX = Math.max(0, currentPos.x - step);
          break;
        case 'ArrowRight':
          newX = currentPos.x + step;
          break;
      }

      updateItem(selectedItemId, { position: { x: newX, y: newY } });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemId, itemPositions, isOpen]);

  const addItemToOutfit = (item) => {
    if (!selectedItems.find(i => i.id === item.id)) {
      const newItem = { ...item };
      const index = selectedItems.length;
      setSelectedItems([...selectedItems, newItem]);
      setItemPositions({
        ...itemPositions,
        [item.id]: getDefaultPosition(index),
      });
      setItemSizes({
        ...itemSizes,
        [item.id]: getDefaultSize(item.category),
      });
    }
  };

  const removeItemFromOutfit = (itemId) => {
    setSelectedItems(selectedItems.filter(i => i.id !== itemId));
    const newPositions = { ...itemPositions };
    const newSizes = { ...itemSizes };
    delete newPositions[itemId];
    delete newSizes[itemId];
    setItemPositions(newPositions);
    setItemSizes(newSizes);
    if (selectedItemId === itemId) {
      setSelectedItemId(null);
    }
  };

  const handleSave = async () => {
    if (selectedItems.length > 0 && outfitName.trim() && !isSaving) {
      try {
        setIsSaving(true);
        if (editingLook) {
          await updateLook(
            editingLook.id,
            { name: outfitName, image_url: null },
            selectedItems.map(i => i.id)
          );
        } else {
          await createLook(
            { name: outfitName, image_url: null },
            selectedItems.map(i => i.id)
          );
        }

        setSelectedItems([]);
        setItemPositions({});
        setItemSizes({});
        setOutfitName('');
        setSelectedItemId(null);
        setCanvasZoom(1);
        setIsSaving(false);
        onClose();
      } catch (err) {
        console.error('Error saving look:', err);
        setIsSaving(false);
        const errorMessage = err.message || 'Failed to save outfit. Please try again.';
        alert(errorMessage);
      }
    }
  };

  const handleClear = () => {
    setSelectedItems([]);
    setItemPositions({});
    setItemSizes({});
    setSelectedItemId(null);
  };

  const resetItemPosition = (itemId) => {
    const item = selectedItems.find(i => i.id === itemId);
    if (item) {
      const index = selectedItems.findIndex(i => i.id === itemId);
      setItemPositions({
        ...itemPositions,
        [itemId]: getDefaultPosition(index),
      });
      setItemSizes({
        ...itemSizes,
        [itemId]: getDefaultSize(item.category),
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl shadow-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-500 via-purple-600 to-purple-500 text-white p-6 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              {editingLook ? 'Edit Outfit' : 'Create New Outfit'}
            </h2>
            <p className="text-purple-100 text-sm">Drag to move • Corner handle to resize • Arrow keys to fine-tune</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row bg-gray-50/50">
          {/* Main Canvas Area */}
          <div className="flex-1 flex flex-col p-6 overflow-hidden">
            {/* Canvas Controls */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Canvas</h3>
              <div className="flex items-center gap-2">
                {/* Grid Toggle */}
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={`p-2 rounded-lg transition-all ${
                    showGrid
                      ? 'bg-purple-100 text-purple-700 shadow-[0_0_8px_rgba(167,139,250,0.4)]'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  title="Toggle grid"
                >
                  <Grid3x3 size={18} />
                </button>
                {/* Zoom Controls */}
                <button
                  onClick={() => setCanvasZoom(Math.max(0.5, canvasZoom - 0.1))}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Zoom out"
                >
                  <Minus size={16} className="text-gray-700" />
                </button>
                <span className="text-sm text-gray-600 min-w-[60px] text-center font-medium">
                  {Math.round(canvasZoom * 100)}%
                </span>
                <button
                  onClick={() => setCanvasZoom(Math.min(2, canvasZoom + 0.1))}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Zoom in"
                >
                  <Plus size={16} className="text-gray-700" />
                </button>
                <button
                  onClick={() => setCanvasZoom(1)}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium"
                  title="Reset zoom"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Outfit Name Input */}
            <input
              type="text"
              value={outfitName}
              onChange={(e) => setOutfitName(e.target.value)}
              placeholder="Give your outfit a name..."
              className="w-full px-4 py-3 mb-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-sm transition-all"
            />

            {/* Premium Canvas - Photo Studio Style */}
            <div
              ref={canvasRef}
              className="relative flex-1 min-h-[600px] rounded-2xl overflow-hidden shadow-inner border border-gray-200/50"
              style={{
                background: 'radial-gradient(circle at center, #fefefe 0%, #f3f3f3 100%)',
              }}
            >
              {/* Optional grid overlay */}
              {showGrid && (
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.03]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                  }}
                />
              )}

              {/* Light vignette edges for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-50/30 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50/20 pointer-events-none" />

              {/* Canvas content with zoom */}
              <div
                style={{
                  transform: `scale(${canvasZoom})`,
                  transformOrigin: 'top left',
                  width: `${100 / canvasZoom}%`,
                  height: `${100 / canvasZoom}%`,
                  position: 'relative',
                }}
              >
                {selectedItems.length === 0 ? (
                  <div className="absolute inset-0 flex items-center justify-center text-center">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                        <Sparkles className="text-purple-500" size={36} />
                      </div>
                      <p className="text-gray-600 font-semibold mb-2 text-lg">Start building your outfit</p>
                      <p className="text-sm text-gray-500 max-w-md mx-auto">
                        Click items from your closet to add them to the canvas<br />
                        Drag to position • Resize from corner • Use arrow keys for precision
                      </p>
                    </motion.div>
                  </div>
                ) : (
                  <AnimatePresence>
                    {selectedItems.map((item) => (
                      <CanvasItem
                        key={item.id}
                        item={item}
                        id={item.id}
                        position={itemPositions[item.id] || getDefaultPosition(0)}
                        size={itemSizes[item.id] || getDefaultSize(item.category)}
                        onUpdate={updateItem}
                        onRemove={removeItemFromOutfit}
                        onView={setViewingItem}
                        isSelected={selectedItemId === item.id}
                        onSelect={setSelectedItemId}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleClear}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
              >
                <RotateCcw size={18} />
                <span className="font-medium">Clear</span>
              </button>
              {selectedItemId && (
                <button
                  onClick={() => resetItemPosition(selectedItemId)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-purple-50 border border-purple-200 text-purple-700 rounded-xl hover:bg-purple-100 transition-all shadow-sm hover:shadow-md"
                >
                  <RotateCw size={18} />
                  <span className="font-medium">Reset Position</span>
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={selectedItems.length === 0 || !outfitName.trim() || isSaving}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-500 via-purple-600 to-purple-500 text-white rounded-xl hover:shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={18} />
                    <span>Save Outfit</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Closet Sidebar - Premium Style */}
          <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-gray-200 bg-white/90 backdrop-blur-sm p-4 overflow-y-auto flex-shrink-0 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Closet</h3>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
              {closetItems.map((item) => {
                const isAdded = selectedItems.find(i => i.id === item.id);
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => addItemToOutfit(item)}
                    disabled={isAdded}
                    whileHover={{ scale: isAdded ? 1 : 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative group rounded-xl overflow-hidden transition-all ${
                      isAdded
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:shadow-lg cursor-pointer'
                    }`}
                  >
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                      <img
                        src={item.image_url || item.image || 'https://via.placeholder.com/200?text=Item'}
                        alt={item.name}
                        className="w-full h-32 object-cover"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/200?text=Item';
                        }}
                      />
                      <div className="p-2.5">
                        <p className="text-xs font-semibold text-gray-900 truncate">{item.name}</p>
                        <p className="text-[10px] text-gray-500 capitalize mt-0.5">{item.category}</p>
                      </div>
                    </div>
                    {isAdded && (
                      <div className="absolute inset-0 bg-purple-500/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                          Added
                        </div>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Image View Modal - Enhanced */}
      {viewingItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-md z-[60] flex items-center justify-center p-4"
          onClick={() => setViewingItem(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-5xl w-full max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setViewingItem(null)}
              className="absolute top-4 right-4 p-3 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all z-10 backdrop-blur-sm"
            >
              <X size={20} />
            </button>

            <div className="relative bg-gradient-to-b from-gray-50 to-white">
              <img
                src={viewingItem.image_url || viewingItem.image || 'https://via.placeholder.com/800?text=Item'}
                alt={viewingItem.name}
                className="w-full h-auto max-h-[75vh] object-contain"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800?text=Item';
                }}
              />
            </div>

            <div className="p-6 bg-gradient-to-b from-white via-gray-50/50 to-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{viewingItem.name}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span className="capitalize font-semibold px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                  {viewingItem.category}
                </span>
                {viewingItem.color && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="capitalize">{viewingItem.color}</span>
                  </>
                )}
                {viewingItem.price && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="font-bold text-purple-600">${parseFloat(viewingItem.price).toFixed(2)}</span>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default OutfitBuilder;
