import { Heart, Bookmark } from 'lucide-react';

const Inspiration = () => {
  const inspirationItems = [
    { id: 1, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=600&fit=crop', title: 'Casual Elegance', likes: 234 },
    { id: 2, image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=600&fit=crop', title: 'Street Style', likes: 567 },
    { id: 3, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=600&fit=crop', title: 'Formal Attire', likes: 189 },
    { id: 4, image: 'https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400&h=600&fit=crop', title: 'Business Casual', likes: 345 },
    { id: 5, image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=600&fit=crop', title: 'Weekend Vibes', likes: 423 },
    { id: 6, image: 'https://images.unsplash.com/photo-1564257572744-de7c0c1a7bf8?w=400&h=600&fit=crop', title: 'Minimalist Style', likes: 678 },
    { id: 7, image: 'https://images.unsplash.com/photo-1506629905607-7eae8f78c8a9?w=400&h=600&fit=crop', title: 'Boho Chic', likes: 234 },
    { id: 8, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop', title: 'Classic Look', likes: 456 },
    { id: 9, image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=600&fit=crop', title: 'Summer Style', likes: 789 },
  ];

  return (
    <div className="min-h-screen pb-28">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Inspiration</h1>
          <p className="text-gray-600">Discover new style ideas and trends</p>
        </div>
        
        {/* Pinterest-style Masonry Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
          {inspirationItems.map((item, index) => (
            <div
              key={item.id}
              style={{ animationDelay: `${index * 50}ms` }}
              className="break-inside-avoid rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300 group bg-white animate-fade-in"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x600?text=Inspiration';
                  }}
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-white text-sm">
                        <Heart size={16} />
                        <span>{item.likes}</span>
                      </div>
                      <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                        <Bookmark size={16} className="text-white" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg">
                    <Heart size={18} className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Inspiration;
