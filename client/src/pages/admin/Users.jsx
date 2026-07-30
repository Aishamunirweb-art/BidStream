import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api';
import Spinner from '../../components/ui/Spinner';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modals state
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await adminApi.getUsers();
      setUsers(res.users || []);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      setError('Failed to load user accounts.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleStatusToggle = async (user) => {
    const newStatus = user.status === 'suspended' ? 'active' : 'suspended';
    try {
      setActionLoading(true);
      await adminApi.updateUserStatus(user._id, { status: newStatus });
      setSuccessMsg(`User ${user.name} set to ${newStatus}.`);
      fetchUsers();
    } catch (err) {
      setError(err.message || 'Failed to update user status.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteTarget) return;
    try {
      setActionLoading(true);
      await adminApi.deleteUser(deleteTarget._id);
      setSuccessMsg(`User account ${deleteTarget.email} permanently deleted.`);
      setDeleteTarget(null);
      fetchUsers();
    } catch (err) {
      setError(err.message || 'Failed to delete user account.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">User Accounts</h1>
          <p className="text-sm text-gray-400">
            Audit, inspect, suspend, or permanently purge buyer and seller profiles.
          </p>
        </div>
        <span className="rounded-xl border border-gray-800 bg-gray-900 px-3.5 py-1.5 text-xs font-semibold text-gray-300">
          Total: {users.length} accounts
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

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          placeholder="Search name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-sm rounded-xl border border-gray-800 bg-gray-900 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-secondary-500"
        />

        <div className="flex items-center gap-2">
          {['all', 'buyer', 'seller', 'admin'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={[
                'rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors',
                roleFilter === r
                  ? 'bg-secondary-600 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:text-white',
              ].join(' ')}
            >
              {r}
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
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((u) => (
                  <tr key={u._id} className="hover:bg-gray-850 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-800 font-bold text-white text-xs">
                          {u.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-semibold text-white">{u.name}</span>
                          <span className="text-xs text-gray-400">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={[
                          'inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold capitalize',
                          u.role === 'admin'
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                            : u.role === 'seller'
                            ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                            : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
                        ].join(' ')}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={[
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize',
                          u.status === 'suspended'
                            ? 'bg-red-500/10 text-red-400 border border-red-500/20'
                            : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
                        ].join(' ')}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            u.status === 'suspended' ? 'bg-red-400' : 'bg-emerald-400'
                          }`}
                        />
                        {u.status || 'active'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-400">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setSelectedUser(u);
                            setShowDetailModal(true);
                          }}
                          className="rounded-lg border border-gray-700 bg-gray-800 px-2.5 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                        >
                          View
                        </button>
                        {u.role !== 'admin' && (
                          <>
                            <button
                              onClick={() => handleStatusToggle(u)}
                              disabled={actionLoading}
                              className={[
                                'rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors',
                                u.status === 'suspended'
                                  ? 'bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30'
                                  : 'bg-amber-600/20 text-amber-400 hover:bg-amber-600/30',
                              ].join(' ')}
                            >
                              {u.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                            </button>
                            <button
                              onClick={() => setDeleteTarget(u)}
                              disabled={actionLoading}
                              className="rounded-lg bg-red-600/20 px-2.5 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-600/30"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500">
                    No matching users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* User Detail Modal */}
      {showDetailModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-dropdown">
            <h3 className="text-xl font-bold text-white mb-4">User Profile Details</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">ID:</span>
                <span className="font-mono text-xs">{selectedUser._id}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Name:</span>
                <span className="font-semibold text-white">{selectedUser.name}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Email:</span>
                <span>{selectedUser.email}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Role:</span>
                <span className="capitalize font-semibold">{selectedUser.role}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Status:</span>
                <span className="capitalize">{selectedUser.status || 'active'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Verified:</span>
                <span>{selectedUser.isVerified ? 'Yes' : 'No'}</span>
              </div>
              {selectedUser.businessName && (
                <div className="flex justify-between border-b border-gray-800 pb-2">
                  <span className="text-gray-400">Business:</span>
                  <span>{selectedUser.businessName}</span>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowDetailModal(false)}
                className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-gray-900 p-6 shadow-dropdown">
            <h3 className="text-lg font-bold text-red-400 mb-2">Confirm Permanent Deletion</h3>
            <p className="text-sm text-gray-300 mb-6">
              Are you sure you want to permanently delete the user account{' '}
              <strong className="text-white">{deleteTarget.email}</strong>? This action cannot be undone.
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
                onClick={handleDeleteUser}
                disabled={actionLoading}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {actionLoading ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsers;
