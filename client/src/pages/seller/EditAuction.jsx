import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { auctionsApi } from '../../api/auctions.api';
import SELLER_MY_AUCTIONS from '../../data/seller/SELLER_AUCTIONS_DATA';

const CATEGORIES = ['Photography', 'Fashion', 'Luxury', 'Music', 'Technology', 'Art', 'Collectibles'];

function EditAuction() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: 'Photography',
    startingPrice: '',
    minBidIncrement: '10',
    description: '',
  });

  const loadAuction = async () => {
    setLoading(true);
    try {
      const res = await auctionsApi.getById(id);
      if (res.auction) {
        setForm({
          title: res.auction.title || '',
          category: typeof res.auction.category === 'object' ? res.auction.category.name : res.auction.category || 'Photography',
          startingPrice: res.auction.startingPrice || '',
          minBidIncrement: res.auction.minBidIncrement || '10',
          description: res.auction.description || '',
        });
      } else {
        throw new Error('Not found');
      }
    } catch {
      const found = SELLER_MY_AUCTIONS.find((a) => a.id === id);
      if (found) {
        setForm({
          title: found.title,
          category: found.category || 'Photography',
          startingPrice: found.startingPrice || 500,
          minBidIncrement: 10,
          description: found.description || `Authentication and listing details for ${found.title}.`,
        });
      } else {
        setForm({
          title: `Auction #${id}`,
          category: 'Photography',
          startingPrice: 500,
          minBidIncrement: 10,
          description: 'Verified seller listing.',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadAuction();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.title.trim()) {
      setError('Title cannot be empty');
      return;
    }

    setSubmitting(true);
    try {
      await auctionsApi.update(id, {
        title: form.title,
        category: form.category,
        startingPrice: Number(form.startingPrice),
        minBidIncrement: Number(form.minBidIncrement),
        description: form.description,
      });

      setSuccess('Auction updated successfully!');
      setTimeout(() => {
        navigate('/seller/my-auctions');
      }, 1000);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to update auction');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={`Edit Auction: ${form.title}`}
        subtitle="Update your auction listing details."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Seller Dashboard', href: '/seller/dashboard' },
          { label: 'My Auctions', href: '/seller/my-auctions' },
          { label: 'Edit' },
        ]}
      />

      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-200 bg-white p-6 shadow-card md:p-8">
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 text-xs font-semibold text-red-600">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 rounded-xl bg-green-50 p-4 text-xs font-semibold text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Min Increment ($)
              </label>
              <input
                type="number"
                name="minBidIncrement"
                value={form.minBidIncrement}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => navigate('/seller/my-auctions')}
              className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-secondary-600 px-6 py-2.5 text-sm font-bold text-white shadow-card hover:bg-secondary-500 disabled:opacity-50"
            >
              {submitting ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditAuction;
