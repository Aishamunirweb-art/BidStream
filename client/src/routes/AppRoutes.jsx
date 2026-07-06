import Landing from '../pages/landing/Landing';
import { Routes, Route, Navigate } from 'react-router-dom';

import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';

import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Dashboard from '../pages/dashboard/Dashboard';
import Auctions from '../pages/auctions/Auctions';
import MyBids from '../pages/bids/MyBids';
import Watchlist from '../pages/watchlist/Watchlist';
import Messages from '../pages/messages/Messages';
import Notifications from '../pages/notifications/Notifications';
import Profile from '../pages/profile/Profile';
import Settings from '../pages/settings/Settings';

// ── Seller ──────────────────────────────────────────────────────────────────
import SellerDashboard from '../pages/seller/Dashboard';
import SellerMyAuctions from '../pages/seller/MyAuctions';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login"           element={<Login />}           />
        <Route path="/register"        element={<Register />}        />
        <Route path="/forgot-password" element={<ForgotPassword />}  />
      </Route>

      {/* Buyer */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard"     element={<Dashboard />}     />
        <Route path="/auctions"      element={<Auctions />}      />
        <Route path="/bids"          element={<MyBids />}        />
        <Route path="/watchlist"     element={<Watchlist />}     />
        <Route path="/messages"      element={<Messages />}      />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile"       element={<Profile />}       />
        <Route path="/settings"      element={<Settings />}      />
      </Route>

      {/* Seller */}
      <Route element={<MainLayout />}>
        <Route path="/seller/dashboard"   element={<SellerDashboard />}   />
        <Route path="/seller/my-auctions" element={<SellerMyAuctions />}  />
      </Route>

      {/* Default */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRoutes;