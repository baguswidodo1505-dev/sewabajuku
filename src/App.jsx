import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell.jsx'
import DashboardLayout from './components/DashboardLayout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Booking from './pages/Booking.jsx'
import Payment from './pages/Payment.jsx'
import RequestPakaian from './pages/RequestPakaian.jsx'
import RequestStatus from './pages/RequestStatus.jsx'
import Chat from './pages/Chat.jsx'
import Profile from './pages/Profile.jsx'
import Help from './pages/Help.jsx'
import Notifications from './pages/Notifications.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'

import DashboardOverview from './pages/dashboard/DashboardOverview.jsx'
import MyBooking from './pages/dashboard/MyBooking.jsx'
import Wishlist from './pages/dashboard/Wishlist.jsx'
import MyReviews from './pages/dashboard/MyReviews.jsx'

import ProviderOverview from './pages/provider/ProviderOverview.jsx'
import ProviderProducts from './pages/provider/ProviderProducts.jsx'
import AddProduct from './pages/provider/AddProduct.jsx'
import ProviderRequests from './pages/provider/ProviderRequests.jsx'
import ProviderEarnings from './pages/provider/ProviderEarnings.jsx'

const userMenu = [
  { to: '/dashboard', label: 'Overview', icon: '🏠', end: true },
  { to: '/dashboard/booking', label: 'Booking', icon: '🧾' },
  { to: '/dashboard/request', label: 'Request', icon: '📨' },
  { to: '/dashboard/wishlist', label: 'Wishlist', icon: '🤍' },
  { to: '/dashboard/review', label: 'Review', icon: '⭐' }
]

const providerMenu = [
  { to: '/provider/dashboard', label: 'Dashboard', icon: '🏠', end: true },
  { to: '/provider/products', label: 'Produk Saya', icon: '👗' },
  { to: '/provider/products/tambah', label: 'Tambah Produk', icon: '➕' },
  { to: '/provider/requests', label: 'Request', icon: '📥' },
  { to: '/provider/earnings', label: 'Pendapatan', icon: '💰' }
]

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        {/* Publik */}
        <Route path="/" element={<Home />} />
        <Route path="/cari" element={<Explore />} />
        <Route path="/produk/:id" element={<ProductDetail />} />
        <Route path="/bantuan" element={<Help />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Wajib login (role apa saja) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/produk/:id/booking" element={<Booking />} />
          <Route path="/booking/:bookingId/bayar" element={<Payment />} />
          <Route path="/request" element={<RequestPakaian />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/profil" element={<Profile />} />
          <Route path="/notifikasi" element={<Notifications />} />
          <Route path="/wishlist" element={<Wishlist />} />

          <Route path="/dashboard" element={<DashboardLayout title="Dashboard Saya" menu={userMenu} />}>
            <Route index element={<DashboardOverview />} />
            <Route path="booking" element={<MyBooking />} />
            <Route path="request" element={<RequestStatus />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="review" element={<MyReviews />} />
          </Route>
        </Route>

        {/* Wajib login sebagai PENYEDIA */}
        <Route element={<ProtectedRoute role="PENYEDIA" />}>
          <Route path="/provider" element={<DashboardLayout title="Dashboard Penyedia" menu={providerMenu} />}>
            <Route path="dashboard" element={<ProviderOverview />} />
            <Route path="products" element={<ProviderProducts />} />
            <Route path="products/tambah" element={<AddProduct />} />
            <Route path="requests" element={<ProviderRequests />} />
            <Route path="earnings" element={<ProviderEarnings />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
