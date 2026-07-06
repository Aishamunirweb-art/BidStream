import DashboardCard from '../layout/DashboardCard';
import { SELLER_STATS } from '../../data/seller/SELLER_DASHBOARD_DATA';

// ─── Icons ────────────────────────────────────────────────────────────────────

const ActiveAuctionsIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" />
    <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
    <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z" />
    <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z" />
    <path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z" />
    <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z" />
    <path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z" />
    <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z" />
  </svg>
);

const SoldIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const RevenueIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const BiddersIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// ─── SellerOverviewCards ──────────────────────────────────────────────────────

/**
 * 4-card overview row for the Seller Dashboard.
 * Reads from SELLER_STATS — no props required.
 */
function SellerOverviewCards() {
  const CARDS = [
    {
      label:    'Active Auctions',
      value:    String(SELLER_STATS.activeAuctions),
      trend:    '+2',
      trendDir: 'up',
      period:   'this week',
      iconBg:   'bg-secondary-100',
      iconColor:'text-secondary-600',
      icon:     ActiveAuctionsIcon,
    },
    {
      label:    'Items Sold',
      value:    String(SELLER_STATS.itemsSold),
      trend:    '+8',
      trendDir: 'up',
      period:   'this month',
      iconBg:   'bg-green-100',
      iconColor:'text-success',
      icon:     SoldIcon,
    },
    {
      label:    'Revenue',
      value:    `$${SELLER_STATS.revenue.toLocaleString()}`,
      trend:    '+18.4%',
      trendDir: 'up',
      period:   'vs last month',
      iconBg:   'bg-accent-100',
      iconColor:'text-accent-600',
      icon:     RevenueIcon,
    },
    {
      label:    'Active Bidders',
      value:    String(SELLER_STATS.activeBidders),
      trend:    '+24',
      trendDir: 'up',
      period:   'across all auctions',
      iconBg:   'bg-primary-100',
      iconColor:'text-primary-700',
      icon:     BiddersIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {CARDS.map((card) => (
        <DashboardCard key={card.label} {...card} />
      ))}
    </div>
  );
}

export default SellerOverviewCards;
