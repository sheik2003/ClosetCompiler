import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Shirt, Sparkles, Lightbulb, Calendar, Package, BarChart3, ShoppingBag, Wand2, RefreshCw, LogOut, User, Globe } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/login');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const mainActions = [
    { path: '/my-closet', icon: Shirt, label: 'My Closet', description: 'Your personal wardrobe' },
    { path: '/universal-closet', icon: Globe, label: 'Universal Closet', description: 'Discover shared styles', highlight: true },
    { path: '/looks', icon: Sparkles, label: 'Looks', description: 'Create outfit combinations' },
  ];

  const organizationTools = [
    { path: '/calendar', icon: Calendar, label: 'Calendar', description: 'Track daily outfits' },
    { path: '/packing', icon: Package, label: 'Packing', description: 'Plan your trips' },
    { path: '/stats', icon: BarChart3, label: 'Style Stats', description: 'View your analytics' },
  ];

  const extras = [
    { path: '/shop', icon: ShoppingBag, label: 'Shop', description: 'Find new pieces' },
    { path: '/style-expert', icon: Wand2, label: 'Style Expert', description: 'Get recommendations' },
    { path: '/sync', icon: RefreshCw, label: 'Sync', description: 'Backup your data' },
  ];

  const CardSection = ({ title, items }) => (
    <div className="mb-8">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`${
                item.highlight
                  ? 'bg-gradient-to-br from-purple-500 to-purple-600 text-white border-purple-600'
                  : 'bg-white text-gray-900 border-gray-100'
              } border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 rounded-2xl p-6 flex flex-col items-start text-left group relative`}
            >
              {item.comingSoon && (
                <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  Coming Soon
                </div>
              )}
              <div className={`p-3 ${
                item.highlight
                  ? 'bg-white/20'
                  : 'bg-gradient-to-br from-purple-100 to-white'
              } rounded-full mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className={`${item.highlight ? 'text-white' : 'text-purple-500'} w-6 h-6`} />
              </div>
              <span className={`font-semibold mb-1 ${item.highlight ? 'text-white' : 'text-gray-900'}`}>
                {item.label}
              </span>
              <span className={`text-sm ${item.highlight ? 'text-purple-100' : 'text-gray-500'}`}>
                {item.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pb-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="mb-12 flex items-start justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">My Closet</h1>
            <p className="text-lg text-gray-600">Your digital wardrobe, reimagined.</p>
          </div>
          
          {/* User Menu / Sign Out */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full">
              <User size={18} className="text-purple-600" />
              <span className="text-sm font-medium text-purple-900">{user?.email?.split('@')[0] || 'User'}</span>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors text-gray-700"
              title="Sign Out"
            >
              <LogOut size={18} />
              <span className="text-sm font-medium">Sign Out</span>
            </button>
          </div>
        </div>
        
        {/* Main Actions */}
        <CardSection title="Main Actions" items={mainActions} />
        
        {/* Organization Tools */}
        <CardSection title="Organization" items={organizationTools} />
        
        {/* Extras */}
        <CardSection title="More" items={extras.map(item => ({ ...item, comingSoon: true }))} />
      </div>
    </div>
  );
};

export default Home;

