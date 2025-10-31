import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';

const ComingSoon = ({ title, description, icon: Icon }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-28 flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-purple-50">
      <div className="max-w-md w-full mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back</span>
        </button>

        {/* Coming Soon Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-12 text-center">
          {/* Icon */}
          <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto mb-6 flex items-center justify-center">
            {Icon && <Icon className="text-purple-600" size={48} />}
            {!Icon && <Clock className="text-purple-600" size={48} />}
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Clock size={16} />
            <span>Coming Soon</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
          
          {/* Description */}
          <p className="text-gray-600 mb-8">{description}</p>

          {/* Decorative Elements */}
          <div className="flex justify-center gap-2 mb-6">
            <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => navigate('/')}
            className="w-full py-3 px-6 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;

