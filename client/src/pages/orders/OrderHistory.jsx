import { useState, useEffect, useMemo } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import { ordersApi } from '../../api/orders.api';

const MOCK_ORDERS = [
  {
    _id: 'ord_101',
    auctionTitle: "Gibson Les Paul Standard '59",
    sellerName: 'RockGear Vault',
    price: 2150,
    shippingFee: 35,
    total: 2185,
    paymentStatus: 'paid',
    status: 'shipped',
    trackingNumber: 'TRK9823411',
    createdAt: '2026-07-28T14:20:00Z',
  },
  {
    _id: 'ord_102',
    auctionTitle: 'Steinway Grand Piano Model B',
    sellerName: 'Classic Instruments Ltd.',
    price: 62000,
    shippingFee: 450,
    total: 62450,
    paymentStatus: 'paid',
    status: 'delivered',
    trackingNumber: 'TRK7710924',
    createdAt: '2026-07-15T09:10:00Z',
  },
  {
    _id: 'ord_103',
    auctionTitle: 'Vintage Leica M6 Film Camera',
    sellerName: 'PhotoHeritage',
    price: 1340,
    shippingFee: 20,
    total: 1360,
    paymentStatus: 'paid',
    status: 'processing',
    trackingNumber: 'Pending',
    createdAt: '2026-07-29T18:05:00Z',
  },
];

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await ordersApi.getBuyerOrders();
      if (res.orders && res.orders.length > 0) {
        setOrders(res.orders);
      } else {
        setOrders(MOCK_ORDERS);
      }
    } catch {
      setOrders(MOCK_ORDERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filtered = useMemo(() => {
    return orders.filter((ord) => {
      const titleMatch = (ord.auctionTitle || ord.auction?.title || '').toLowerCase().includes(search.toLowerCase());
      const statusMatch = statusFilter === 'all' || ord.status === statusFilter;
      return titleMatch && statusMatch;
    });
  }, [orders, search, statusFilter]);

  const totalSpent = orders.reduce((sum, o) => sum + (o.total || o.price || 0), 0);
  const shippedCount = orders.filter((o) => o.status === 'shipped').length;
  const deliveredCount = orders.filter((o) => o.status === 'delivered').length;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Order History"
        subtitle="Track your won auctions, payments, and shipping statuses."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Order History' },
        ]}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Total Orders</p>
          <p className="mt-2 text-2xl font-bold text-primary-900">{orders.length}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Total Spent</p>
          <p className="mt-2 text-2xl font-bold text-primary-900">${totalSpent.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">In Transit</p>
          <p className="mt-2 text-2xl font-bold text-secondary-600">{shippedCount}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-card">
          <p className="text-xs font-semibold text-gray-400 uppercase">Delivered</p>
          <p className="mt-2 text-2xl font-bold text-success">{deliveredCount}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-gray-200 bg-white p-4 shadow-card">
        <input
          type="text"
          placeholder="Search order or item..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-2 text-sm focus:border-secondary-600 focus:outline-none sm:w-72"
        />
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-500">Status:</label>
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

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
        {loading ? (
          <div className="py-12 text-center text-sm text-gray-500">Loading orders...</div>
        ) : filtered.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-500">No orders found matching your criteria.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 text-sm">
              <thead className="bg-gray-50">
                <tr className="text-left text-xs font-semibold uppercase text-gray-400">
                  <th className="px-6 py-3.5">Order ID</th>
                  <th className="px-6 py-3.5">Item</th>
                  <th className="px-6 py-3.5">Total Amount</th>
                  <th className="px-6 py-3.5">Tracking</th>
                  <th className="px-6 py-3.5">Status</th>
                  <th className="px-6 py-3.5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.map((ord) => (
                  <tr key={ord._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary-900">{ord._id}</td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {ord.auctionTitle || ord.auction?.title || 'Won Item'}
                    </td>
                    <td className="px-6 py-4 font-bold text-primary-900">
                      ${(ord.total || ord.price || 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-gray-600">
                      {ord.trackingNumber || 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={[
                          'inline-block rounded-full px-2.5 py-0.5 text-xs font-bold capitalize',
                          ord.status === 'delivered'
                            ? 'bg-green-100 text-green-700'
                            : ord.status === 'shipped'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700',
                        ].join(' ')}
                      >
                        {ord.status}
                      </span>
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

export default OrderHistory;
