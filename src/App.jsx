import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Login      from './pages/Login';
import FarmerHome from './pages/FarmerHome';
import BuyerHome  from './pages/BuyerHome';
import Cart       from './pages/Cart';
import Checkout   from './pages/Checkout';

function ProtectedRoute({ children, role }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && user?.role !== role) return <Navigate to={`/${user?.role}`} replace />;
  return children;
}

function AppRoutes() {
  const { isAuthenticated, user } = useAuth();
  return (
    <Routes>
      <Route path="/"        element={<Navigate to={isAuthenticated ? `/${user?.role}` : '/login'} replace />} />
      <Route path="/login"   element={isAuthenticated ? <Navigate to={`/${user?.role}`} replace /> : <Login />} />
      <Route path="/farmer"  element={<ProtectedRoute role="farmer"><FarmerHome /></ProtectedRoute>} />
      <Route path="/buyer"   element={<ProtectedRoute role="buyer"><BuyerHome /></ProtectedRoute>} />
      <Route path="/cart"    element={<ProtectedRoute><Cart /></ProtectedRoute>} />
      <Route path="/checkout"element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
      <Route path="*"        element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
