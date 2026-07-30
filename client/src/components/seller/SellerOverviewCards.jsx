import DashboardCard from '../layout/DashboardCard';

const ActiveAuctionsIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z" />
    <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>
);

const SoldIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const RevenueIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);

const BiddersIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
  </svg>
);

function SellerOverviewCards({ stats }) {
  const activeCount = stats?.activeAuctions ?? 0;
  const soldCount = stats?.itemsSold ?? 0;
  const revenueAmt = stats?.revenue ?? 0;
  const biddersCount = stats?.activeBidders ?? 0;

  const CARDS = [
    {
      label:    'Active Auctions',
      value:    String(activeCount),
      trend:    'Live',
      trendDir: 'up',
      period:   'currently active',
      iconBg:   'bg-secondary-100',
      iconColor:'text-secondary-600',
      icon:     ActiveAuctionsIcon,
    },
    {
      label:    'Items Sold',
      value:    String(soldCount),
      trend:    'Completed',
      trendDir: 'up',
      period:   'total completed',
      iconBg:   'bg-green-100',
      iconColor:'text-success',
      icon:     SoldIcon,
    },
    {
      label:    'Revenue',
      value:    `$${revenueAmt.toLocaleString()}`,
      trend:    'Total',
      trendDir: 'up',
      period:   'gross revenue',
      iconBg:   'bg-accent-100',
      iconColor:'text-accent-600',
      icon:     RevenueIcon,
    },
    {
      label:    'Active Bidders',
      value:    String(biddersCount),
      trend:    'Bidders',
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
