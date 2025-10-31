import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import Closet from './pages/Closet';
import MyCloset from './pages/MyCloset';
import UniversalCloset from './pages/UniversalCloset';
import Looks from './pages/Looks';
import Calendar from './pages/Calendar';
import Packing from './pages/Packing';
import Stats from './pages/Stats';
import Inspiration from './pages/Inspiration';
import ComingSoon from './pages/ComingSoon';
import { ShoppingBag, Wand2, RefreshCw } from 'lucide-react';

// Wrapper component for protected routes with Navbar
const ProtectedLayout = ({ children }) => (
  <ProtectedRoute>
    <div className="App">
      {children}
      <Navbar />
    </div>
  </ProtectedRoute>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route path="/" element={<ProtectedLayout><Home /></ProtectedLayout>} />
          <Route path="/closet" element={<ProtectedLayout><Closet /></ProtectedLayout>} />
          <Route path="/my-closet" element={<ProtectedLayout><MyCloset /></ProtectedLayout>} />
          <Route path="/universal-closet" element={<ProtectedLayout><UniversalCloset /></ProtectedLayout>} />
          <Route path="/looks" element={<ProtectedLayout><Looks /></ProtectedLayout>} />
          <Route path="/calendar" element={<ProtectedLayout><Calendar /></ProtectedLayout>} />
          <Route path="/packing" element={<ProtectedLayout><Packing /></ProtectedLayout>} />
          <Route path="/stats" element={<ProtectedLayout><Stats /></ProtectedLayout>} />
          <Route path="/inspiration" element={<ProtectedLayout><Inspiration /></ProtectedLayout>} />
          <Route path="/shop" element={<ProtectedLayout><ComingSoon title="Shop" description="Find new pieces to add to your wardrobe" icon={ShoppingBag} /></ProtectedLayout>} />
          <Route path="/style-expert" element={<ProtectedLayout><ComingSoon title="Style Expert" description="Get AI-powered style recommendations" icon={Wand2} /></ProtectedLayout>} />
          <Route path="/sync" element={<ProtectedLayout><ComingSoon title="Sync" description="Backup and sync your wardrobe data" icon={RefreshCw} /></ProtectedLayout>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
