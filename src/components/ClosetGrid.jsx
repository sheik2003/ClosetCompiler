import ClosetItemCard from './ClosetItemCard';

const ClosetGrid = ({ items, onAction, actionLabel, showRemove }) => {
  if (!items || items.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-16 py-12">
        <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">No items yet</h3>
        <p className="text-sm text-gray-500">Start adding items to your closet</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map((item, index) => (
        <div
          key={item.id || (item.item?.id || index)}
          style={{ animationDelay: `${index * 50}ms` }}
          className="animate-fade-in"
        >
          <ClosetItemCard
            item={item}
            onAction={onAction}
            actionLabel={actionLabel}
            showRemove={showRemove}
          />
        </div>
      ))}
    </div>
  );
};

export default ClosetGrid;

