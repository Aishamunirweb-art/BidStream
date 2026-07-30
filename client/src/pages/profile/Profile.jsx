import { useState } from 'react';
import PageHeader      from '../../components/layout/PageHeader';
import ProfileCard     from '../../components/profile/ProfileCard';
import ProfileStats    from '../../components/profile/ProfileStats';
import ProfileTabs     from '../../components/profile/ProfileTabs';
import ActivityTimeline from '../../components/profile/ActivityTimeline';
import { useAuth }      from '../../context/AuthContext';

const BidIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const WonIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
const OutbidIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" />
  </svg>
);
const WatchIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);
const MsgIcon = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const ACTIVITIES = [
  { id: 'a1', type: 'bid',       icon: BidIcon,    title: 'Bid placed',               description: 'You placed a bid on live auction',   auctionTitle: 'Live Auction Item',   time: 'Recently'   },
  { id: 'a2', type: 'watchlist', icon: WatchIcon,   title: 'Added to watchlist',       description: 'You saved an auction to watch',     auctionTitle: 'Featured Item',     time: 'Today'    },
];

const ACHIEVEMENTS = [
  {
    id: 'ach1',
    title:       'Verified User',
    description: 'Account created and verified on BidStream',
    earned:      true,
    gradient:    'from-secondary-600 to-blue-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: 'ach2',
    title:       'Active Member',
    description: 'Participating in online auctions',
    earned:      true,
    gradient:    'from-emerald-600 to-teal-400',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

const TABS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    id: 'activity',
    label: 'Activity',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'achievements',
    label: 'Achievements',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 21h8" /><path d="M12 17v4" />
        <path d="M7 4H4a2 2 0 0 0-2 2v4a6 6 0 0 0 6 6 6 6 0 0 0 6-6V6a2 2 0 0 0-2-2h-3" />
        <path d="M20 4h-3v6a6 6 0 0 1-6 6" />
      </svg>
    ),
  },
];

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

function OverviewPanel({ user }) {
  const infoRows = [
    {
      label: 'Full Name',
      value: user?.name || 'N/A',
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    },
    {
      label: 'Email Address',
      value: user?.email || 'N/A',
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
    },
    {
      label: 'Role',
      value: (user?.role || 'buyer').toUpperCase(),
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /></svg>,
    },
    {
      label: 'Member Since',
      value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently',
      icon: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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

      <div className="flex flex-col gap-5">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card">
          <h3 className="mb-4 text-base font-bold text-primary-900">Account Status</h3>
          <div className="flex flex-col gap-3">
            {[
              { label: 'Account Status', status: 'Active', color: 'text-success', bg: 'bg-green-100' },
              { label: 'Role', status: user?.role || 'buyer', color: 'text-secondary-600', bg: 'bg-secondary-100' },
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
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white shadow-card">
        <div className="border-b border-gray-100 px-6 py-4">
          <h3 className="text-base font-bold text-primary-900">Your Badges</h3>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => (
            <div key={ach.id} className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-card">
              <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${ach.gradient} text-white`}>
                {ach.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-primary-900">{ach.title}</p>
                <p className="mt-0.5 text-xs text-gray-500">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const userData = {
    name: user?.name || 'User',
    email: user?.email || '',
    role: user?.role || 'buyer',
    avatarInitials: (user?.name || 'U').substring(0, 2).toUpperCase(),
    avatarGradient: 'from-secondary-600 to-primary-700',
    memberSince: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently',
  };

  const statsData = {
    auctionsJoined: 0,
    auctionsWon: 0,
    watchlistItems: 0,
    messages: 0,
  };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Profile"
        subtitle="View and manage your profile information."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Profile'   },
        ]}
      />

      <ProfileCard user={userData} />

      <ProfileStats stats={statsData} />

      <ProfileTabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

      {activeTab === 'overview'     && <OverviewPanel user={user} />}
      {activeTab === 'activity'     && <ActivityPanel />}
      {activeTab === 'achievements' && <AchievementsPanel />}
    </div>
  );
}

export default Profile;
