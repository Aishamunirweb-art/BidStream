import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api';
import Spinner from '../../components/ui/Spinner';

function AdminReports() {
  const [activeTab, setActiveTab] = useState('reports'); // 'reports' | 'disputes'
  const [reports, setReports] = useState([]);
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [selectedItem, setSelectedItem] = useState(null);
  const [newStatus, setNewStatus] = useState('resolved');
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      const [reportsRes, disputesRes] = await Promise.all([
        adminApi.getReports().catch(() => ({ reports: [] })),
        adminApi.getDisputes().catch(() => ({ disputes: [] })),
      ]);
      setReports(reportsRes.reports || reportsRes || []);
      setDisputes(disputesRes.disputes || disputesRes || []);
    } catch (err) {
      console.error('Failed to fetch reports/disputes:', err);
      setError('Failed to load moderation records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;

    try {
      setActionLoading(true);
      if (activeTab === 'reports') {
        await adminApi.updateReportStatus(selectedItem._id, {
          status: newStatus,
          notes: resolutionNotes,
        });
        setSuccessMsg(`Report status updated to ${newStatus}.`);
      } else {
        await adminApi.updateDisputeStatus(selectedItem._id, {
          status: newStatus,
          resolutionNotes,
        });
        setSuccessMsg(`Dispute status updated to ${newStatus}.`);
      }
      setSelectedItem(null);
      fetchData();
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const currentList = activeTab === 'reports' ? reports : disputes;

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Trust &amp; Moderation Center</h1>
          <p className="text-sm text-gray-400">
            Review user-submitted policy flags, scam reports, and transaction disputes.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          {successMsg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-gray-800 pb-3">
        <button
          onClick={() => setActiveTab('reports')}
          className={[
            'rounded-xl px-4 py-2 text-sm font-bold transition-colors',
            activeTab === 'reports'
              ? 'bg-secondary-600 text-white shadow-card'
              : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white',
          ].join(' ')}
        >
          Flagged Reports ({reports.length})
        </button>
        <button
          onClick={() => setActiveTab('disputes')}
          className={[
            'rounded-xl px-4 py-2 text-sm font-bold transition-colors',
            activeTab === 'disputes'
              ? 'bg-secondary-600 text-white shadow-card'
              : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white',
          ].join(' ')}
        >
          Disputes ({disputes.length})
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900 shadow-card">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="border-b border-gray-800 bg-gray-950 text-xs font-bold uppercase text-gray-400">
              <tr>
                <th className="px-6 py-4">Type / Subject</th>
                <th className="px-6 py-4">Reporter</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {currentList.length > 0 ? (
                currentList.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-850 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-white capitalize">
                          {item.type || item.reason || 'Flagged Case'}
                        </span>
                        <span className="text-xs text-gray-500 font-mono">ID: {item._id}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-400">
                      {item.reporter?.email || item.user?.email || item.userId || 'Anonymous'}
                    </td>
                    <td className="px-6 py-4 max-w-xs text-xs text-gray-300 truncate">
                      {item.description || item.reason || 'No description provided.'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={[
                          'inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold capitalize',
                          item.status === 'resolved'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : item.status === 'dismissed'
                            ? 'bg-gray-700/50 text-gray-400 border border-gray-600/30'
                            : 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
                        ].join(' ')}
                      >
                        {item.status || 'pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedItem(item);
                          setNewStatus(item.status || 'resolved');
                          setResolutionNotes('');
                        }}
                        className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700 hover:text-white"
                      >
                        Manage Status
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    No {activeTab} recorded.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <form
            onSubmit={handleUpdateStatus}
            className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-dropdown flex flex-col gap-4"
          >
            <h3 className="text-xl font-bold text-white">Resolve Moderation Record</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Description: {selectedItem.description || selectedItem.reason}
            </p>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">New Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="rounded-xl border border-gray-800 bg-gray-950 px-4 py-2.5 text-sm text-white outline-none focus:border-secondary-500"
              >
                <option value="pending">Pending Review</option>
                <option value="under_review">Under Active Investigation</option>
                <option value="resolved">Resolved &amp; Closed</option>
                <option value="dismissed">Dismissed (No Violation)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">Resolution Notes</label>
              <textarea
                rows="3"
                value={resolutionNotes}
                onChange={(e) => setResolutionNotes(e.target.value)}
                placeholder="Audit notes or reasons for decision..."
                className="rounded-xl border border-gray-800 bg-gray-950 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-secondary-500"
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                disabled={actionLoading}
                className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={actionLoading}
                className="rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-secondary-500 disabled:opacity-50"
              >
                {actionLoading ? 'Updating...' : 'Save Decision'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AdminReports;
