import { useState, useEffect } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/auctions/EmptyState';
import { ordersApi } from '../../api/orders.api';

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await ordersApi.getAllAdmin();
        setOrders(res.data?.orders || res.orders || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch admin orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Orders Management"
        subtitle="Platform-wide transactions, order statuses, and fulfillment tracking."
        breadcrumbs={[
          { label: 'Admin', href: '/admin' },
          { label: 'Orders' },
        ]}
      />

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : orders.length === 0 ? (
        <EmptyState title="No orders found" description="No platform transactions recorded yet." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-card">
          <table className="w-full text-left text-sm text-gray-700">
            <thead className="border-b border-gray-100 bg-gray-50 text-xs font-bold uppercase tracking-wider text-gray-400">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Item</th>
                <th className="px-6 py-4">Buyer</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((ord) => (
                <tr key={ord._id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500">
                    #{ord._id?.substring(0, 8)}
                  </td>
                  <td className="px-6 py-4 font-semibold text-primary-900">
                    {ord.auction?.title || ord.itemTitle || 'Auction Item'}
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-600">
                    {ord.buyer?.name || 'Buyer'}
                  </td>
                  <td className="px-6 py-4 font-bold text-primary-900">
                    ${(ord.amount || ord.price || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700 capitalize">
                      {ord.status || 'paid'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-gray-400">
                    {ord.createdAt ? new Date(ord.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
