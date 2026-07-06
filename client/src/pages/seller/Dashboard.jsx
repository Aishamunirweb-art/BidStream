import PageHeader          from '../../components/layout/PageHeader';
import SellerOverviewCards  from '../../components/seller/SellerOverviewCards';
import RecentOrdersTable    from '../../components/seller/RecentOrdersTable';
import RecentActivity       from '../../components/seller/RecentActivity';
import QuickActions         from '../../components/seller/QuickActions';

// ─── Seller Dashboard ─────────────────────────────────────────────────────────

function SellerDashboard() {
  return (
    <div className="flex flex-col gap-8">

      {/* ── Page header ── */}
      <PageHeader
        title="Seller Dashboard"
        subtitle="Manage your auctions and monitor sales."
        breadcrumbs={[
          { label: 'Home',             href: '/'                 },
          { label: 'Seller Dashboard'                           },
        ]}
        actions={
          <a
            href="/seller/auctions/new"
            className="inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2 text-sm font-semibold text-white shadow-card transition-all duration-150 hover:bg-secondary-500 no-underline"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5"  y1="12" x2="19" y2="12" />
            </svg>
            Create Auction
          </a>
        }
      />

      {/* ── Welcome banner ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 p-6 lg:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-secondary-600/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-accent-600/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm font-medium text-blue-200">Monday, 7 July 2026</p>
            <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
              Good morning, Ahmed 👋
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-200">
              You have{' '}
              <span className="font-semibold text-white">2 auctions ending soon</span>{' '}
              and{' '}
              <span className="font-semibold text-white">$38,420 in total revenue</span>{' '}
              this month. Keep it up!
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href="/seller/auctions"
              className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:bg-white/20 no-underline"
            >
              Manage Auctions
            </a>
            <a
              href="/seller/auctions/new"
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-900 transition-all duration-150 hover:bg-gray-100 no-underline"
            >
              + Create Auction
            </a>
          </div>
        </div>
      </div>

      {/* ── Overview cards ── */}
      <SellerOverviewCards />

      {/* ── Main content: table + sidebar ── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">

        {/* Auctions table */}
        <RecentOrdersTable />

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <QuickActions />
          <RecentActivity />
        </div>
      </div>

    </div>
  );
}

export default SellerDashboard;
