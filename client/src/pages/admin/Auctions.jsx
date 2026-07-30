import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api';
import Spinner from '../../components/ui/Spinner';

function AdminAuctions() {
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [selectedAuction, setSelectedAuction] = useState(null);
  const [takedownTarget, setTakedownTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchAuctions = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await adminApi.getAuctions();
      setAuctions(res.auctions || res || []);
    } catch (err) {
      console.error('Failed to fetch platform auctions:', err);
      setError('Failed to load auctions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  const handleTakedown = async () => {
    if (!takedownTarget) return;
    try {
      setActionLoading(true);
      await adminApi.updateAuctionStatus(takedownTarget._id, { status: 'cancelled' });
      setSuccessMsg(`Auction "${takedownTarget.title}" was taken down (cancelled).`);
      setTakedownTarget(null);
      fetchAuctions();
    } catch (err) {
      setError(err.message || 'Failed to take down auction.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setActionLoading(true);
      await adminApi.deleteAuction(deleteTarget._id);
      setSuccessMsg(`Auction "${deleteTarget.title}" permanently purged.`);
      setDeleteTarget(null);
      fetchAuctions();
    } catch (err) {
      setError(err.message || 'Failed to delete auction.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const filteredAuctions = auctions.filter((a) => {
    const matchesSearch =
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.description?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Platform Auctions Moderation</h1>
          <p className="text-sm text-gray-400">
            Inspect, remove, or take down non-compliant auction listings across the platform.
          </p>
        </div>
        <span className="rounded-xl border border-gray-800 bg-gray-900 px-3.5 py-1.5 text-xs font-semibold text-gray-300">
          Total: {auctions.length} listings
        </span>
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

      {/* Search & Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          placeholder="Search listing title or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm rounded-xl border border-gray-800 bg-gray-900 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-secondary-500"
        />

        <div className="flex flex-wrap items-center gap-2">
          {['all', 'live', 'ending_soon', 'ended', 'cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={[
                'rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors',
                statusFilter === st
                  ? 'bg-secondary-600 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white',
              ].join(' ')}
            >
              {st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900 shadow-card">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="border-b border-gray-800 bg-gray-950 text-xs font-bold uppercase text-gray-400">
              <tr>
                <th className="px-6 py-4">Auction</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Current Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredAuctions.length > 0 ? (
                filteredAuctions.map((a) => (
                  <tr key={a._id} className="hover:bg-gray-850 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={a.imageUrl || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=100&q=80'}
                          alt={a.title}
                          className="h-10 w-10 rounded-lg object-cover bg-gray-800"
                        />
                        <div className="flex flex-col max-w-xs">
                          <span className="font-semibold text-white truncate">{a.title}</span>
                          <span className="text-xs text-gray-500 font-mono truncate">ID: {a._id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-gray-400">
                      {a.categoryName || a.category || 'General'}
                    </td>
                    <td className="px-6 py-4 font-bold text-emerald-400">
                      ${(a.currentPrice ?? a.startingPrice ?? 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={[
                          'inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold capitalize',
                          a.status === 'live' || a.status === 'active'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : a.status === 'ending_soon'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : a.status === 'cancelled'
                            ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                            : 'bg-gray-700/50 text-gray-400 border border-gray-600/30',
                        ].join(' ')}
                      >
                        {a.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedAuction(a)}
                          className="rounded-lg border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                        >
                          Details
                        </button>
                        {a.status !== 'cancelled' && (
                          <button
                            onClick={() => setTakedownTarget(a)}
                            className="rounded-lg bg-amber-600/20 px-2.5 py-1.5 text-xs font-semibold text-amber-400 hover:bg-amber-600/30"
                          >
                            Take Down
                          </button>
                        )}
                        <button
                          onClick={() => setDeleteTarget(a)}
                          className="rounded-lg bg-red-600/20 px-2.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-600/30"
                        >
                          Purge
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    No matching auction listings.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Details Modal */}
      {selectedAuction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-dropdown flex flex-col gap-4">
            <h3 className="text-xl font-bold text-white">Auction Inspection</h3>
            <img
              src={selectedAuction.imageUrl || 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=300&q=80'}
              alt={selectedAuction.title}
              className="h-48 w-full rounded-xl object-cover bg-gray-800"
            />
            <div className="flex flex-col gap-2 text-sm text-gray-300">
              <h4 className="text-base font-bold text-white">{selectedAuction.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{selectedAuction.description}</p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs border-t border-gray-800 pt-3">
                <div>Starting Price: <strong>${selectedAuction.startingPrice}</strong></div>
                <div>Current Bid: <strong className="text-emerald-400">${selectedAuction.currentPrice}</strong></div>
                <div>Bids Count: <strong>{selectedAuction.totalBids ?? selectedAuction.bidsCount ?? 0}</strong></div>
                <div>Status: <strong className="capitalize">{selectedAuction.status}</strong></div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedAuction(null)}
                className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Takedown Confirmation Modal */}
      {takedownTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-amber-500/30 bg-gray-900 p-6 shadow-dropdown">
            <h3 className="text-lg font-bold text-amber-400 mb-2">Confirm Listing Takedown</h3>
            <p className="text-sm text-gray-300 mb-6">
              Take down auction <strong className="text-white">{takedownTarget.title}</strong>? Status will be changed to cancelled.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setTakedownTarget(null)}
                disabled={actionLoading}
                className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleTakedown}
                disabled={actionLoading}
                className="rounded-xl bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-500 disabled:opacity-50"
              >
                {actionLoading ? 'Updating...' : 'Take Down Listing'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-gray-900 p-6 shadow-dropdown">
            <h3 className="text-lg font-bold text-red-400 mb-2">Confirm Permanent Purge</h3>
            <p className="text-sm text-gray-300 mb-6">
              Permanently purge listing <strong className="text-white">{deleteTarget.title}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={actionLoading}
                className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-300 hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={actionLoading}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {actionLoading ? 'Deleting...' : 'Purge Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminAuctions;
