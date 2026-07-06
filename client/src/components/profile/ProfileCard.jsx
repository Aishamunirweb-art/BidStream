// ─── ProfileCard ──────────────────────────────────────────────────────────────

/**
 * Hero card displayed at the top of the Profile page.
 * Shows avatar, name, username, role badge, member since, and edit button.
 *
 * @param {object} user – profile data object
 */
function ProfileCard({ user }) {
  const {
    name, username, role, memberSince,
    avatarInitials, avatarGradient,
    online, bio, location,
  } = user;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">

      {/* ── Cover banner ── */}
      <div className="h-32 w-full bg-gradient-to-r from-primary-900 via-primary-700 to-secondary-600 lg:h-40">
        {/* Decorative blobs */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-secondary-600/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-600/15 blur-3xl" />
      </div>

      {/* ── Avatar + actions row ── */}
      <div className="relative px-6 pb-6">

        {/* Avatar — overlaps cover */}
        <div className="flex items-end justify-between">
          <div className="-mt-10 flex items-end gap-4">
            <div className="relative">
              <div className={`flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br ${avatarGradient} text-2xl font-bold text-white shadow-dropdown`}>
                {avatarInitials}
              </div>
              {/* Online dot */}
              {online && (
                <span className="absolute bottom-1 right-1 flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-success" />
                </span>
              )}
            </div>

            {/* Name block — visible alongside avatar on md+ */}
            <div className="mb-1 hidden md:block">
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-primary-900">{name}</h1>
                {/* Verified tick */}
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary-600" title="Verified">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
              </div>
              <p className="text-sm text-gray-400">@{username}</p>
            </div>
          </div>

          {/* Edit button */}
          <div className="mt-3 flex items-center gap-2">
            <a
              href="/settings"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-card transition-all duration-150 hover:border-secondary-600/40 hover:text-secondary-600 no-underline"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit Profile
            </a>
          </div>
        </div>

        {/* Name block on mobile */}
        <div className="mt-3 md:hidden">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-primary-900">{name}</h1>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary-600" title="Verified">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
          </div>
          <p className="text-sm text-gray-400">@{username}</p>
        </div>

        {/* ── Meta row ── */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {/* Role badge */}
          <span className={[
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
            role === 'Buyer'
              ? 'bg-secondary-100 text-secondary-600'
              : role === 'Seller'
              ? 'bg-accent-100 text-accent-600'
              : 'bg-primary-100 text-primary-700',
          ].join(' ')}>
            {role === 'Buyer' && (
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
            )}
            {role}
          </span>

          {/* Location */}
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {location}
          </span>

          {/* Member since */}
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            Member since {memberSince}
          </span>
        </div>

        {/* Bio */}
        {bio && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">{bio}</p>
        )}
      </div>
    </div>
  );
}

export default ProfileCard;
