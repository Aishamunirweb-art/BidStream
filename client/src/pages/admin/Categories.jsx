import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api';
import Spinner from '../../components/ui/Spinner';

function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [categoryGradient, setCategoryGradient] = useState('from-blue-500 to-indigo-600');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await adminApi.getCategories();
      setCategories(res.categories || res || []);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
      setError('Failed to load categories list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openCreateModal = () => {
    setEditItem(null);
    setCategoryName('');
    setCategoryGradient('from-blue-500 to-indigo-600');
    setShowModal(true);
  };

  const openEditModal = (cat) => {
    setEditItem(cat);
    setCategoryName(cat.name);
    setCategoryGradient(cat.gradient || 'from-blue-500 to-indigo-600');
    setShowModal(true);
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!categoryName.trim()) return;

    try {
      setActionLoading(true);
      if (editItem) {
        await adminApi.updateCategory(editItem._id, {
          name: categoryName,
          gradient: categoryGradient,
        });
        setSuccessMsg(`Category "${categoryName}" updated successfully.`);
      } else {
        await adminApi.createCategory({
          name: categoryName,
          gradient: categoryGradient,
        });
        setSuccessMsg(`Category "${categoryName}" created successfully.`);
      }
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      setError(err.message || 'Failed to save category.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  const handleDeleteCategory = async () => {
    if (!deleteTarget) return;
    try {
      setActionLoading(true);
      await adminApi.deleteCategory(deleteTarget._id);
      setSuccessMsg(`Category "${deleteTarget.name}" deleted.`);
      setDeleteTarget(null);
      fetchCategories();
    } catch (err) {
      setError(err.message || 'Failed to delete category.');
    } finally {
      setActionLoading(false);
      setTimeout(() => setSuccessMsg(''), 4000);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories Taxonomy</h1>
          <p className="text-sm text-gray-400">
            Create, edit, or purge item categories for auction listings.
          </p>
        </div>
        <button
          onClick={openCreateModal}
          className="rounded-xl bg-secondary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-secondary-500 transition-colors shadow-card"
        >
          + Add New Category
        </button>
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

      {/* Categories Grid */}
      {loading ? (
        <div className="flex h-48 items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="flex items-center justify-between rounded-2xl border border-gray-800 bg-gray-900 p-5 shadow-card hover:border-gray-700 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${cat.gradient || 'from-gray-700 to-gray-800'} flex items-center justify-center text-white font-bold`}>
                  {cat.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-white">{cat.name}</h3>
                  <p className="text-xs text-gray-500 font-mono">slug: {cat.slug}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(cat)}
                  className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteTarget(cat)}
                  className="rounded-lg bg-red-600/20 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-600/30"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <form
            onSubmit={handleSaveCategory}
            className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-dropdown flex flex-col gap-4"
          >
            <h3 className="text-xl font-bold text-white">
              {editItem ? 'Edit Category' : 'Create Category'}
            </h3>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">Category Name</label>
              <input
                type="text"
                required
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                placeholder="e.g. Fine Art, Watches, Electronics"
                className="rounded-xl border border-gray-800 bg-gray-950 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-secondary-500"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-300">Visual Gradient Class</label>
              <input
                type="text"
                value={categoryGradient}
                onChange={(e) => setCategoryGradient(e.target.value)}
                placeholder="from-blue-500 to-indigo-600"
                className="rounded-xl border border-gray-800 bg-gray-950 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-secondary-500"
              />
            </div>

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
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
                {actionLoading ? 'Saving...' : 'Save Category'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Target Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="w-full max-w-md rounded-2xl border border-red-500/30 bg-gray-900 p-6 shadow-dropdown">
            <h3 className="text-lg font-bold text-red-400 mb-2">Confirm Category Removal</h3>
            <p className="text-sm text-gray-300 mb-6">
              Are you sure you want to delete category <strong className="text-white">{deleteTarget.name}</strong>?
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
                onClick={handleDeleteCategory}
                disabled={actionLoading}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
              >
                {actionLoading ? 'Deleting...' : 'Delete Category'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCategories;
