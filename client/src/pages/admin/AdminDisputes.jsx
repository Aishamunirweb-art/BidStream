import { useState, useEffect } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/auctions/EmptyState';
import { adminApi } from '../../api/admin.api';

function AdminDisputes() {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDisputes = async () => {
      try {
        setLoading(true);
        const res = await adminApi.getDisputes();
        setDisputes(res.data?.disputes || res.disputes || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch disputes');
      } finally {
        setLoading(false);
      }
    };
    fetchDisputes();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Dispute Resolution Center"
        subtitle="Arbitrate transaction disputes between buyers and sellers."
        breadcrumbs={[
          { label: 'Admin', href: '/admin' },
          { label: 'Disputes' },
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
      ) : disputes.length === 0 ? (
        <EmptyState title="No active disputes" description="All buyer and seller transactions are currently dispute-free." />
      ) : (
        <div className="flex flex-col gap-4">
          {disputes.map((d) => (
            <div key={d._id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800 uppercase">
                  {d.status || 'Open Dispute'}
                </span>
                <span className="text-xs text-gray-400">
                  {d.createdAt ? new Date(d.createdAt).toLocaleDateString() : 'Recent'}
                </span>
              </div>
              <h4 className="mt-3 text-base font-bold text-primary-900">Order #{d.orderId}</h4>
              <p className="mt-1 text-sm text-gray-600">{d.issue || 'Item not received / defective'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminDisputes;
