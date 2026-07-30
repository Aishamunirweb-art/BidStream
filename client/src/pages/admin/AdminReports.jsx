import { useState, useEffect } from 'react';
import PageHeader from '../../components/layout/PageHeader';
import Spinner from '../../components/ui/Spinner';
import EmptyState from '../../components/auctions/EmptyState';
import { adminApi } from '../../api/admin.api';

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const res = await adminApi.getReports();
        setReports(res.data?.reports || res.reports || []);
      } catch (err) {
        setError(err.message || 'Failed to fetch reports');
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Flagged Reports"
        subtitle="Review and action user reports regarding suspicious listings or policy violations."
        breadcrumbs={[
          { label: 'Admin', href: '/admin' },
          { label: 'Reports' },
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
      ) : reports.length === 0 ? (
        <EmptyState title="No flagged reports" description="There are currently no active reports to review." />
      ) : (
        <div className="flex flex-col gap-4">
          {reports.map((rep) => (
            <div key={rep._id} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800 uppercase">
                  {rep.reason || 'Flagged Listing'}
                </span>
                <span className="text-xs text-gray-400">
                  {rep.createdAt ? new Date(rep.createdAt).toLocaleDateString() : 'Recent'}
                </span>
              </div>
              <h4 className="mt-3 text-base font-bold text-primary-900">{rep.auctionTitle || 'Reported Auction'}</h4>
              <p className="mt-1 text-sm text-gray-600">{rep.details || 'No additional details provided.'}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AdminReports;
