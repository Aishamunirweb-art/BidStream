import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/layout/PageHeader';
import { auctionsApi } from '../../api/auctions.api';

const CATEGORIES = ['Photography', 'Fashion', 'Luxury', 'Music', 'Technology', 'Art', 'Collectibles'];
const GRADIENTS = [
  { label: 'Deep Blue', value: 'from-primary-900 to-secondary-900' },
  { label: 'Cyan Ocean', value: 'from-blue-600 to-cyan-400' },
  { label: 'Warm Orange', value: 'from-orange-500 to-yellow-300' },
  { label: 'Emerald Glow', value: 'from-emerald-600 to-cyan-400' },
  { label: 'Rose Violet', value: 'from-rose-600 to-fuchsia-400' },
  { label: 'Royal Indigo', value: 'from-violet-600 to-indigo-400' },
];

function CreateAuction() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [form, setForm] = useState({
    title: '',
    category: 'Photography',
    startingPrice: '',
    minBidIncrement: '10',
    durationDays: '3',
    gradient: GRADIENTS[0].value,
    description: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.title.trim()) {
      setError('Please enter a valid auction title');
      return;
    }
    if (!form.startingPrice || Number(form.startingPrice) <= 0) {
      setError('Starting price must be greater than $0');
      return;
    }

    setLoading(true);
    try {
      const endsAt = new Date(Date.now() + Number(form.durationDays) * 24 * 60 * 60 * 1000).toISOString();
      await auctionsApi.create({
        title: form.title,
        category: form.category,
        startingPrice: Number(form.startingPrice),
        minBidIncrement: Number(form.minBidIncrement) || 10,
        gradient: form.gradient,
        description: form.description,
        endsAt,
      });

      setSuccess('Auction created successfully! Redirecting to My Auctions...');
      setTimeout(() => {
        navigate('/seller/my-auctions');
      }, 1200);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to create auction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Create New Auction"
        subtitle="List a new item for live competitive bidding on BidStream."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Seller Dashboard', href: '/seller/dashboard' },
          { label: 'My Auctions', href: '/seller/my-auctions' },
          { label: 'Create Auction' },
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
          {/* Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Auction Title *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. 1972 Vintage Rolex Submariner"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              required
            />
          </div>

          {/* Category & Duration */}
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
                Duration (Days)
              </label>
              <select
                name="durationDays"
                value={form.durationDays}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              >
                <option value="1">1 Day (Express)</option>
                <option value="3">3 Days (Standard)</option>
                <option value="5">5 Days</option>
                <option value="7">7 Days (Popular)</option>
              </select>
            </div>
          </div>

          {/* Starting Price & Increment */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Starting Price ($) *
              </label>
              <input
                type="number"
                name="startingPrice"
                value={form.startingPrice}
                onChange={handleChange}
                placeholder="500"
                min="1"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                Min Bid Increment ($)
              </label>
              <input
                type="number"
                name="minBidIncrement"
                value={form.minBidIncrement}
                onChange={handleChange}
                placeholder="10"
                min="1"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Visual Style Banner */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Card Gradient Theme
            </label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {GRADIENTS.map((g) => (
                <button
                  type="button"
                  key={g.value}
                  onClick={() => setForm((p) => ({ ...p, gradient: g.value }))}
                  className={[
                    'flex items-center gap-2 rounded-xl border p-2.5 text-xs font-semibold text-gray-800 transition-all',
                    form.gradient === g.value
                      ? 'border-secondary-600 ring-2 ring-secondary-500/20 bg-secondary-50'
                      : 'border-gray-200 hover:border-gray-300',
                  ].join(' ')}
                >
                  <span className={`h-5 w-5 rounded-lg bg-gradient-to-br ${g.value}`} />
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="Provide detailed specifications, condition report, warranty, and seller notes..."
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm focus:border-secondary-600 focus:outline-none"
            />
          </div>

          {/* Submit */}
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
              disabled={loading}
              className="rounded-xl bg-secondary-600 px-6 py-2.5 text-sm font-bold text-white shadow-card hover:bg-secondary-500 disabled:opacity-50"
            >
              {loading ? 'Publishing...' : 'Publish Auction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateAuction;
