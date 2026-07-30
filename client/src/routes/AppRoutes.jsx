import { Routes, Route, Navigate } from 'react-router-dom';

import Landing from '../pages/landing/Landing';
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Dashboard from '../pages/dashboard/Dashboard';
import Auctions from '../pages/auctions/Auctions';
import AuctionDetail from '../pages/auctions/AuctionDetail';
import MyBids from '../pages/bids/MyBids';
import Watchlist from '../pages/watchlist/Watchlist';
import OrderHistory from '../pages/orders/OrderHistory';
import Messages from '../pages/messages/Messages';
import Notifications from '../pages/notifications/Notifications';
import Profile from '../pages/profile/Profile';
import Settings from '../pages/settings/Settings';
import NotFound from '../pages/NotFound';

// ── Seller ──────────────────────────────────────────────────────────────────
import SellerDashboard from '../pages/seller/Dashboard';
import SellerMyAuctions from '../pages/seller/MyAuctions';
import CreateAuction from '../pages/seller/CreateAuction';
import EditAuction from '../pages/seller/EditAuction';
import SellerOrders from '../pages/seller/Orders';
import SellerAnalytics from '../pages/seller/Analytics';

// ── Admin ───────────────────────────────────────────────────────────────────
import AdminLogin from '../pages/admin/AdminLogin';
import AdminLayout from '../layouts/AdminLayout';
import AdminDashboard from '../pages/admin/Dashboard';
import AdminUsers from '../pages/admin/Users';
import AdminCategories from '../pages/admin/Categories';
import AdminAuctions from '../pages/admin/Auctions';
import AdminReports from '../pages/admin/Reports';

// ── Guards ──────────────────────────────────────────────────────────────────
import ProtectedRoute from '../components/auth/ProtectedRoute';

function AppRoutes() {
  return (
    <Routes>
      {/* Landing */}
      <Route path="/" element={<Landing />} />

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login"           element={<Login />}           />
        <Route path="/register"        element={<Register />}        />
        <Route path="/forgot-password" element={<ForgotPassword />}  />
        <Route path="/admin/login"     element={<AdminLogin />}      />
      </Route>

      {/* Protected Admin Environment */}
      <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
        <Route element={<AdminLayout />}>
          <Route path="/admin"            element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard"  element={<AdminDashboard />} />
          <Route path="/admin/users"      element={<AdminUsers />} />
          <Route path="/admin/categories" element={<AdminCategories />} />
          <Route path="/admin/auctions"   element={<AdminAuctions />} />
          <Route path="/admin/reports"    element={<AdminReports />} />
        </Route>
      </Route>

      {/* Protected Buyer Environment */}
      <Route element={<ProtectedRoute allowedRoles={['buyer']} />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard"     element={<Dashboard />}     />
          <Route path="/auctions"      element={<Auctions />}      />
          <Route path="/auctions/:id"  element={<AuctionDetail />} />
          <Route path="/bids"          element={<MyBids />}        />
          <Route path="/watchlist"     element={<Watchlist />}     />
          <Route path="/orders"        element={<OrderHistory />}  />
        </Route>
      </Route>

      {/* Protected Seller Environment */}
      <Route element={<ProtectedRoute allowedRoles={['seller']} />}>
        <Route element={<MainLayout />}>
          <Route path="/seller"                  element={<Navigate to="/seller/dashboard" replace />} />
          <Route path="/seller/dashboard"        element={<SellerDashboard />} />
          <Route path="/seller/my-auctions"      element={<SellerMyAuctions />} />
          <Route path="/seller/auctions/new"     element={<CreateAuction />}    />
          <Route path="/seller/auctions/:id/edit" element={<EditAuction />}     />
          <Route path="/seller/orders"           element={<SellerOrders />}    />
          <Route path="/seller/analytics"        element={<SellerAnalytics />} />
        </Route>
      </Route>

      {/* Protected Shared Environment (Buyer & Seller) */}
      <Route element={<ProtectedRoute allowedRoles={['buyer', 'seller', 'admin']} />}>
        <Route element={<MainLayout />}>
          <Route path="/messages"      element={<Messages />}      />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile"       element={<Profile />}       />
          <Route path="/settings"      element={<Settings />}      />
        </Route>
      </Route>

      {/* Fallback 404 */}
      <Route element={<ProtectedRoute allowedRoles={['buyer', 'seller', 'admin']} />}>
        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRoutes;
