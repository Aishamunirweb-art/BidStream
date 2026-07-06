import { useState } from 'react';
import PageHeader      from '../../components/layout/PageHeader';
import ProfileCard     from '../../components/profile/ProfileCard';
import ProfileStats    from '../../components/profile/ProfileStats';
import ProfileTabs     from '../../components/profile/ProfileTabs';
import ActivityTimeline from '../../components/profile/ActivityTimeline';

// ─── Dummy profile data ───────────────────────────────────────────────────────

const USER = {
  name:           'Ayesha Muneer',
  username:       'ayesha_m',
  email:          'ayesha@example.com',
  phone:          '+92 300 1234567',
  location:       'Lahore, Pakistan',
  bio:            'Passionate collector of vintage photography gear, luxury watches, and contemporary art. BidStream power buyer since 2023.',
  role:           'Buyer',
  memberSince:    'March 2023',
  avatarInitials: 'AM',
  avatarGradient: 'from-secondary-600 to-primary-700',
  online:         true,
};

const STATS = {
  auctionsJoined: 248,
  auctionsWon:    37,
  watchlistItems: 19,
  messages:       52,
};

// ─── Activity icons (inline so ActivityTimeline stays presentational) ─────────

const BidIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const WonIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const OutbidIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);
const WatchIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const MsgIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const ACTIVITIES = [
  { id: 'a1', type: 'bid',       icon: BidIcon,    title: 'Bid placed',               description: 'You placed a bid of $1,240',         auctionTitle: 'Vintage Leica M6 Camera',   time: '2 mins ago'   },
  { id: 'a2', type: 'outbid',    icon: OutbidIcon,  title: 'Outbid',                   description: 'Someone bid $1,380 — you were outbid', auctionTitle: 'Vintage Leica M6 Camera',   time: '5 mins ago'   },
  { id: 'a3', type: 'won',       icon: WonIcon,     title: 'Auction won',              description: 'Winning bid of $2,150',               auctionTitle: "Gibson Les Paul Standard",  time: '1 hour ago'   },
  { id: 'a4', type: 'watchlist', icon: WatchIcon,   title: 'Added to watchlist',       description: 'You saved this auction to watch',     auctionTitle: 'Rolex Submariner 2023',     time: '3 hours ago'  },
  { id: 'a5', type: 'bid',       icon: BidIcon,     title: 'Bid placed',               description: 'You placed a bid of $12,000',         auctionTitle: 'Rolex Submariner 2023',     time: '3 hours ago'  },
  { id: 'a6', type: 'message',   icon: MsgIcon,     title: 'New message received',     description: 'Ahmed Hassan sent you a message',     auctionTitle: 'Vintage Leica M6 Camera',   time: '4 hours ago'  },
  { id: 'a7', type: 'watchlist', icon: WatchIcon,   title: 'Added to watchlist',       description: 'You saved this auction to watch',     auctionTitle: 'Banksy Flower Thrower',     time: 'Yesterday'    },
  { id: 'a8', type: 'outbid',    icon: OutbidIcon,  title: 'Outbid',                   description: 'Someone placed $7,200',               auctionTitle: 'Apple Mac Pro M2 Ultra',    time: '2 days ago'   },
  { id: 'a9', type: 'won',       icon: WonIcon,     title: 'Auction won',              description: 'Winning bid of $62,000',              auctionTitle: 'Steinway Grand Piano',      time: '1 week ago'   },
];

// ─── Achievements data ────────────────────────────────────────────────────────

const ACHIEVEMENTS = [
  {
    id: 'ach1',
    title:       'Top Bidder',
    description: 'Placed 200+ bids on the platform',
    earned:      true,
    gradient:    'from-secondary-600 to-blue-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    id: 'ach2',
    title:       'Fast Responder',
    description: 'Replied to messages within 1 hour on average',
    earned:      true,
    gradient:    'from-emerald-600 to-teal-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: 'ach3',
    title:       'Verified User',
    description: 'Identity verified by BidStream',
    earned:      true,
    gradient:    'from-primary-700 to-secondary-600',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: 'ach4',
    title:       'Trusted Buyer',
    description: 'Completed 25+ successful purchases',
    earned:      true,
    gradient:    'from-accent-600 to-yellow-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    id: 'ach5',
    title:       'High Roller',
    description: 'Placed a bid over $10,000',
    earned:      true,
    gradient:    'from-violet-600 to-indigo-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: 'ach6',
    title:       'Auction Champion',
    description: 'Win 50 auctions to unlock',
    earned:      false,
    gradient:    'from-gray-400 to-gray-300',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 21h8" /><path d="M12 17v4" />
        <path d="M7 4H4a2 2 0 0 0-2 2v4a6 6 0 0 0 6 6 6 6 0 0 0 6-6V6a2 2 0 0 0-2-2h-3" />
        <path d="M20 4h-3v6a6 6 0 0 1-6 6" />
      </svg>
    ),
  },
];

// ─── Tab definitions ──────────────────────────────────────────────────────────

const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'activity',
    label: 'Activity',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'achievements',
    label: 'Achievements',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 21h8" /><path d="M12 17v4" />
        <path d="M7 4H4a2 2 0 0 0-2 2v4a6 6 0 0 0 6 6 6 6 0 0 0 6-6V6a2 2 0 0 0-2-2h-3" />
        <path d="M20 4h-3v6a6 6 0 0 1-6 6" />
      </svg>
    ),
  },
];

// ─── InfoRow helper ───────────────────────────────────────────────────────────

function InfoRow({ label, value, icon }) {
  return (
    <div className="flex items-start gap-4 py-3.5 border-b border-gray-100 last:border-0">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-400">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium text-gray-400">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-primary-900">{value}</p>
      </div>
    </div>
  );
}

// ─── Tab panels ───────────────────────────────────────────────────────────────

function OverviewPanel({ user }) {
  const infoRows = [
    {
      label: 'Full Name',
      value: user.name,
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    },
    {
      label: 'Email Address',
      value: user.email,
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
    },
    {
      label: 'Phone Number',
      value: user.phone,
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.4a16 16 0 0 0 5.1 5.1l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
    },
    {
      label: 'Location',
      value: user.location,
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>,
    },
    {
      label: 'Member Since',
      value: user.memberSince,
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Personal info card */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
        <div className="border-b border-gray-100 px-6 py-4">
          <h3 className="text-base font-bold text-primary-900">Personal Information</h3>
          <p className="text-xs text-gray-400">Your account details</p>
        </div>
        <div className="px-6 py-2">
          {infoRows.map(({ label, value, icon }) => (
            <InfoRow key={label} label={label} value={value} icon={icon} />
          ))}
        </div>
      </div>

      {/* Bio card */}
      <div className="flex flex-col gap-5">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h3 className="mb-3 text-base font-bold text-primary-900">About</h3>
          <p className="text-sm leading-relaxed text-gray-500">{user.bio}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {['Photography', 'Luxury Watches', 'Contemporary Art', 'Vintage Audio'].map((tag) => (
              <span key={tag} className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Account status */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h3 className="mb-4 text-base font-bold text-primary-900">Account Status</h3>
          <div className="flex flex-col gap-3">
            {[
              { label: 'Account', status: 'Verified',       color: 'text-success', bg: 'bg-green-100' },
              { label: 'Email',   status: 'Confirmed',      color: 'text-success', bg: 'bg-green-100' },
              { label: 'Phone',   status: 'Verified',       color: 'text-success', bg: 'bg-green-100' },
              { label: 'Role',    status: user.role,        color: 'text-secondary-600', bg: 'bg-secondary-100' },
            ].map(({ label, status, color, bg }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{label}</span>
                <span className={['rounded-full px-2.5 py-0.5 text-xs font-semibold', bg, color].join(' ')}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityPanel() {
  return <ActivityTimeline activities={ACTIVITIES} />;
}

function AchievementsPanel() {
  const earned  = ACHIEVEMENTS.filter((a) => a.earned);
  const locked  = ACHIEVEMENTS.filter((a) => !a.earned);

  return (
    <div className="flex flex-col gap-6">
      {/* Earned */}
      <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
        <div className="border-b border-gray-100 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-primary-900">Your Badges</h3>
              <p className="text-xs text-gray-400">Achievements unlocked</p>
            </div>
            <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-bold text-success">
              {earned.length} / {ACHIEVEMENTS.length} earned
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => (
            <div
              key={ach.id}
              className={[
                'flex items-start gap-4 rounded-2xl border p-4 transition-all duration-150',
                ach.earned
                  ? 'border-gray-200 bg-white hover:shadow-dropdown hover:-translate-y-0.5'
                  : 'border-dashed border-gray-200 bg-gray-50 opacity-50',
              ].join(' ')}
            >
              {/* Icon */}
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${ach.gradient} text-white shadow-card`}>
                {ach.icon}
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-primary-900">{ach.title}</p>
                  {ach.earned && (
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success">
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-gray-500">{ach.description}</p>
                {!ach.earned && (
                  <span className="mt-1.5 inline-block rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-semibold text-gray-500">
                    Locked
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Profile page ─────────────────────────────────────────────────────────────

function Profile() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col gap-6">

      {/* ── Page header ── */}
      <PageHeader
        title="Profile"
        subtitle="View and manage your profile information."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Profile'   },
        ]}
      />

      {/* ── Profile hero card ── */}
      <ProfileCard user={USER} />

      {/* ── Stats row ── */}
      <ProfileStats stats={STATS} />

      {/* ── Tabs ── */}
      <ProfileTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

      {/* ── Tab content ── */}
      {activeTab === 'overview'      && <OverviewPanel      user={USER} />}
      {activeTab === 'activity'      && <ActivityPanel      />}
      {activeTab === 'achievements'  && <AchievementsPanel  />}

    </div>
  );
}

export default Profile;
