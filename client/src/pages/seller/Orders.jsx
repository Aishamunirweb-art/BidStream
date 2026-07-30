import { useState, useEffect, useMemo } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import { ordersApi } from '../../api/orders.api';

const MOCK_SELLER_ORDERS = [
  {
    _id: 'ord_s201',
    auctionTitle: "Air Jordan 1 Retro High OG Chicago",
    buyerName: 'Kamran A.',
    price: 3800,
    shippingFee: 25,
    total: 3825,
    paymentStatus: 'paid',
    status: 'processing',
    trackingNumber: '',
    createdAt: '2026-07-29T21:00:00Z',
  },
  {
    _id: 'ord_s202',
    auctionTitle: "Gibson Les Paul Standard '59",
    buyerName: 'Bilal C.',
    price: 2150,
    shippingFee: 35,
    total: 2185,
    paymentStatus: 'paid',
    status: 'shipped',
    trackingNumber: 'TRK9823411',
    createdAt: '2026-07-28T14:20:00Z',
  },
  {
    _id: 'ord_s203',
    auctionTitle: 'Sony PlayStation 5 Limited Edition',
    buyerName: 'Rehan M.',
    price: 8100,
    shippingFee: 50,
    total: 8150,
    paymentStatus: 'paid',
    status: 'delivered',
    trackingNumber: 'TRK4412099',
    createdAt: '2026-07-20T11:40:00Z',
  },
];

function SellerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await ordersApi.getSellerOrders();
      if (res.orders && res.orders.length > 0) {
        setOrders(res.orders);
      } else {
        setOrders(MOCK_SELLER_ORDERS);
      }
    } catch {
      setOrders(MOCK_SELLER_ORDERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      await ordersApi.updateStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error('Failed to update order status', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = useMemo(() => {
    return orders.filter((ord) => {
      const titleMatch =
        (ord.auctionTitle || ord.auction?.title || '').toLowerCase().includes(search.toLowerCase()) ||
        (ord.buyerName || ord.buyer?.name || '').toLowerCase().includes(search.toLowerCase());
      const statusMatch = statusFilter === 'all' || ord.status === statusFilter;
      return titleMatch && statusMatch;
    });
  }, [orders, search, statusFilter]);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.price || 0), 0);
  const pendingShipments = orders.filter((o) => o.status === 'processing').length;
  const completedSales = orders.filter((o) => o.status === 'delivered').length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Seller Orders"
        subtitle="Manage fulfillment and track shipping status for sold items."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Seller Dashboard', href: '/seller/dashboard' },
          { label: 'Orders' },
        ]}
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Total Sales Revenue</p>
          <p className="mt-2 text-2xl font-bold text-primary-900">${totalRevenue.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Pending Fulfillment</p>
          <p className="mt-2 text-2xl font-bold text-amber-600">{pendingShipments}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Completed Deliveries</p>
          <p className="mt-2 text-2xl font-bold text-success">{completedSales}</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-card">
        <input
          type="text"
          placeholder="Search buyer or item..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-secondary-600 focus:outline-none sm:w-72"
        />
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-500">Fulfillment Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-secondary-600"
          >
            <option value="all">All Statuses</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
        {loading ? (
          <div className="py-12 text-center text-sm text-gray-500">Loading sales orders...</div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-500">No orders found matching criteria.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left text-xs font-semibold uppercase text-gray-400">
                  <th className="px-6 py-3.5">Order ID</th>
                  <th className="px-6 py-3.5">Auction Item</th>
                  <th className="px-6 py-3.5">Buyer</th>
                  <th className="px-6 py-3.5">Price</th>
                  <th className="px-6 py-3.5">Update Status</th>
                  <th className="px-6 py-3.5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((ord) => (
                  <tr key={ord._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary-900">{ord._id}</td>
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {ord.auctionTitle || ord.auction?.title || 'Sold Item'}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{ord.buyerName || ord.buyer?.name || 'Buyer'}</td>
                    <td className="px-6 py-4 font-bold text-primary-900">${(ord.price || 0).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <select
                        disabled={updatingId === ord._id}
                        value={ord.status}
                        onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                        className={[
                          'rounded-xl border px-3 py-1.5 text-xs font-semibold outline-none cursor-pointer',
                          ord.status === 'delivered'
                            ? 'border-green-300 bg-green-50 text-green-700'
                            : ord.status === 'shipped'
                            ? 'border-blue-300 bg-blue-50 text-blue-700'
                            : 'border-amber-300 bg-amber-50 text-amber-700',
                        ].join(' ')}
                      >
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right text-xs text-gray-400">
                      {new Date(ord.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default SellerOrders;
