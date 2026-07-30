import { useState, useEffect, useMemo } from 'react';
import PageHeader                from '../../components/layout/PageHeader';
import NotificationSummaryCards  from '../../components/notifications/NotificationSummaryCards';
import NotificationFilters       from '../../components/notifications/NotificationFilters';
import NotificationCard          from '../../components/notifications/NotificationCard';
import EmptyNotifications        from '../../components/notifications/EmptyNotifications';
import Spinner                   from '../../components/ui/Spinner';
import { notificationsApi }      from '../../api/notifications.api';

const DEFAULT_FILTERS = {
  search: '',
  type:   'all',
  sort:   'newest',
};

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await notificationsApi.getNotifications();
      const raw = res.data?.notifications || res.notifications || [];

      const formatted = raw.map((n) => ({
        id: n._id,
        type: n.type || 'bid_outbid',
        title: n.title || 'Notification',
        description: n.message || n.description || '',
        auctionTitle: n.auction?.title || '',
        time: n.createdAt ? new Date(n.createdAt).toLocaleTimeString() : 'Recently',
        read: n.isRead || n.read || false,
      }));

      setNotifications(formatted);
    } catch (err) {
      setError(err.message || 'Failed to fetch notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleChange    = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));
  const handleClear     = () => setFilters(DEFAULT_FILTERS);

  const handleMarkRead = async (id) => {
    try {
      await notificationsApi.markRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      alert(err.message || 'Failed to mark notification as read');
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationsApi.markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      alert(err.message || 'Failed to mark all as read');
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationsApi.delete(id);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete notification');
    }
  };

  const hasActive =
    filters.search !== DEFAULT_FILTERS.search ||
    filters.type   !== DEFAULT_FILTERS.type   ||
    filters.sort   !== DEFAULT_FILTERS.sort;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = useMemo(() => {
    let list = [...notifications];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (n) =>
          n.title.toLowerCase().includes(q)       ||
          n.description.toLowerCase().includes(q) ||
          (n.auctionTitle ?? '').toLowerCase().includes(q)
      );
    }

    if (filters.type !== 'all') {
      list = list.filter((n) => n.type === filters.type);
    }

    switch (filters.sort) {
      case 'oldest':
        list = [...list].reverse();
        break;
      case 'unread':
        list = [
          ...list.filter((n) => !n.read),
          ...list.filter((n) =>  n.read),
        ];
        break;
      case 'newest':
      default:
        break;
    }

    return list;
  }, [notifications, filters]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Notifications"
        subtitle="Stay updated with your auctions and bids."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Notifications' },
        ]}
        actions={
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <span className="inline-flex items-center gap-2 rounded-xl border border-danger/30 bg-red-50 px-3 py-1.5 text-sm font-semibold text-danger">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
                </span>
                {unreadCount} unread
              </span>
            )}

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-card hover:border-secondary-600/40 hover:text-secondary-600"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Mark all read
              </button>
            )}
          </div>
        }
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
      ) : (
        <>
          <NotificationSummaryCards notifications={notifications} />

          <NotificationFilters
            filters={filters}
            onChange={handleChange}
            onClear={handleClear}
            hasActive={hasActive}
          />

          {notifications.length > 0 && filtered.length > 0 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-primary-900">{filtered.length}</span> of{' '}
                <span className="font-semibold text-primary-900">{notifications.length}</span> notifications
                {hasActive && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="ml-2 text-secondary-600 hover:text-secondary-500 focus-visible:outline-none"
                  >
                    (clear filters)
                  </button>
                )}
              </p>
            </div>
          )}

          {notifications.length === 0 ? (
            <EmptyNotifications onReset={handleClear} allGone />
          ) : filtered.length === 0 ? (
            <EmptyNotifications onReset={handleClear} />
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onMarkRead={handleMarkRead}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Notifications;
