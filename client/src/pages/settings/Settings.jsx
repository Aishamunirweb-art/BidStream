import { useState } from 'react';

import PageHeader      from '../../components/layout/PageHeader';
import SettingsSection from '../../components/settings/SettingsSection';
import ToggleSwitch    from '../../components/settings/ToggleSwitch';
import DangerZone      from '../../components/settings/DangerZone';

// ─── Section icons ────────────────────────────────────────────────────────────

const AccountIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const NotifIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const AppearanceIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const PrivacyIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const SecurityIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

// ─── Shared row helpers ───────────────────────────────────────────────────────

function FieldRow({ label, description, children }) {
  return (
    <div className="flex flex-col gap-1.5 border-b border-gray-100 py-4 last:border-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-gray-800">{label}</p>
        {description && <p className="mt-0.5 text-xs text-gray-400">{description}</p>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function SelectField({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={[
        'h-9 rounded-xl border border-gray-200 bg-white pl-3 pr-8 text-sm font-medium text-gray-700',
        'outline-none transition-all duration-150',
        'focus:border-secondary-600 focus:ring-2 focus:ring-secondary-500/20',
        'appearance-none cursor-pointer',
      ].join(' ')}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

function ActionButton({ label, onClick, variant = 'default' }) {
  const styles = {
    default: 'border border-gray-200 bg-white text-gray-700 hover:border-secondary-600/40 hover:text-secondary-600',
    primary: 'bg-secondary-600 text-white shadow-card hover:bg-secondary-500',
    outline: 'border border-primary-900/30 bg-white text-primary-900 hover:bg-primary-100',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold',
        'transition-all duration-150 hover:-translate-y-0.5',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
        styles[variant],
      ].join(' ')}
    >
      {label}
    </button>
  );
}

// ─── Settings page ────────────────────────────────────────────────────────────

function Settings() {

  // ── Notification toggles ──────────────────────────────────────────────────
  const [notifSettings, setNotifSettings] = useState({
    email:     true,
    sms:       false,
    push:      true,
    marketing: false,
    outbid:    true,
    auctionWon:  true,
    endingSoon:  true,
    newMessage:  true,
    payments:    true,
    system:      false,
  });

  const setNotif = (key) => (val) =>
    setNotifSettings((prev) => ({ ...prev, [key]: val }));

  // ── Privacy toggles ───────────────────────────────────────────────────────
  const [privacySettings, setPrivacySettings] = useState({
    profilePublic:    true,
    activityPublic:   false,
    showOnlineStatus: true,
    showBidHistory:   false,
  });

  const setPrivacy = (key) => (val) =>
    setPrivacySettings((prev) => ({ ...prev, [key]: val }));

  // ── Security toggles ──────────────────────────────────────────────────────
  const [twoFA, setTwoFA] = useState(false);

  // ── Appearance state ──────────────────────────────────────────────────────
  const [theme,    setTheme]    = useState('system');
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('Asia/Karachi');

  return (
    <div className="flex flex-col gap-6">

      {/* ── Page header ── */}
      <PageHeader
        title="Settings"
        subtitle="Manage your account preferences and configuration."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Settings'   },
        ]}
      />

      {/* ── Account ── */}
      <SettingsSection
        title="Account"
        description="Manage your personal information and account details."
        icon={AccountIcon}
      >
        {/* Avatar row */}
        <div className="flex items-center gap-5 border-b border-gray-100 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary-600 to-primary-700 text-xl font-bold text-white shadow-card">
            AM
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-primary-900">Ayesha Muneer</p>
            <p className="text-xs text-gray-400">ayesha@example.com · Buyer</p>
          </div>
          <ActionButton label="Change Avatar" variant="default" />
        </div>

        <FieldRow label="Full Name" description="Your display name on BidStream.">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">Ayesha Muneer</span>
            <ActionButton label="Edit" variant="default" />
          </div>
        </FieldRow>

        <FieldRow label="Email Address" description="Used for login and notifications.">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">ayesha@example.com</span>
            <ActionButton label="Change" variant="default" />
          </div>
        </FieldRow>

        <FieldRow label="Phone Number" description="Used for SMS alerts and account recovery.">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">+92 300 1234567</span>
            <ActionButton label="Edit" variant="default" />
          </div>
        </FieldRow>

        <div className="py-4">
          <ActionButton label="Save Account Changes" variant="primary" />
        </div>
      </SettingsSection>

      {/* ── Notification Preferences ── */}
      <SettingsSection
        title="Notification Preferences"
        description="Choose how and when you receive updates from BidStream."
        icon={NotifIcon}
      >
        {/* Channels */}
        <p className="pb-1 pt-4 text-xs font-bold uppercase tracking-widest text-gray-400">Channels</p>
        <ToggleSwitch id="notif-email"     label="Email Notifications"  description="Receive updates to your email inbox."                    checked={notifSettings.email}     onChange={setNotif('email')}     />
        <ToggleSwitch id="notif-sms"       label="SMS Notifications"    description="Get critical alerts via text message."                   checked={notifSettings.sms}       onChange={setNotif('sms')}       />
        <ToggleSwitch id="notif-push"      label="Push Notifications"   description="Browser or mobile push notifications."                   checked={notifSettings.push}      onChange={setNotif('push')}      />
        <ToggleSwitch id="notif-marketing" label="Marketing Emails"     description="Product updates, tips, and promotional content."         checked={notifSettings.marketing} onChange={setNotif('marketing')} />

        {/* Event types */}
        <p className="pb-1 pt-5 text-xs font-bold uppercase tracking-widest text-gray-400">Events</p>
        <ToggleSwitch id="notif-outbid"     label="Outbid Alerts"       description="Notify me when someone places a higher bid."             checked={notifSettings.outbid}       onChange={setNotif('outbid')}       />
        <ToggleSwitch id="notif-won"        label="Auction Won"         description="Notify me when I win an auction."                        checked={notifSettings.auctionWon}   onChange={setNotif('auctionWon')}   />
        <ToggleSwitch id="notif-ending"     label="Ending Soon"         description="Alert me 1 hour before a watched auction ends."          checked={notifSettings.endingSoon}   onChange={setNotif('endingSoon')}   />
        <ToggleSwitch id="notif-message"    label="New Messages"        description="Notify me when I receive a new chat message."            checked={notifSettings.newMessage}   onChange={setNotif('newMessage')}   />
        <ToggleSwitch id="notif-payments"   label="Payment Updates"     description="Confirmations and reminders for payments and refunds."   checked={notifSettings.payments}     onChange={setNotif('payments')}    />
        <ToggleSwitch id="notif-system"     label="System Alerts"       description="Platform maintenance and security notifications."        checked={notifSettings.system}       onChange={setNotif('system')}      />
      </SettingsSection>

      {/* ── Appearance ── */}
      <SettingsSection
        title="Appearance"
        description="Customise how BidStream looks and feels."
        icon={AppearanceIcon}
      >
        <FieldRow label="Theme" description="Choose your preferred colour scheme.">
          <SelectField
            value={theme}
            onChange={setTheme}
            options={[
              { value: 'light',  label: 'Light'       },
              { value: 'dark',   label: 'Dark'        },
              { value: 'system', label: 'System Default' },
            ]}
          />
        </FieldRow>

        <FieldRow label="Language" description="Interface language.">
          <SelectField
            value={language}
            onChange={setLanguage}
            options={[
              { value: 'en',  label: 'English'  },
              { value: 'ur',  label: 'Urdu'     },
              { value: 'ar',  label: 'Arabic'   },
              { value: 'fr',  label: 'French'   },
              { value: 'de',  label: 'German'   },
            ]}
          />
        </FieldRow>

        <FieldRow label="Timezone" description="Used for auction times and notifications.">
          <SelectField
            value={timezone}
            onChange={setTimezone}
            options={[
              { value: 'Asia/Karachi',  label: 'PKT — Asia/Karachi'     },
              { value: 'UTC',           label: 'UTC'                     },
              { value: 'America/New_York', label: 'EST — New York'       },
              { value: 'Europe/London', label: 'GMT — London'            },
              { value: 'Asia/Dubai',    label: 'GST — Dubai'             },
            ]}
          />
        </FieldRow>
      </SettingsSection>

      {/* ── Privacy ── */}
      <SettingsSection
        title="Privacy"
        description="Control who can see your profile and activity."
        icon={PrivacyIcon}
      >
        <ToggleSwitch
          id="privacy-profile"
          label="Public Profile"
          description="Allow other users to view your profile page."
          checked={privacySettings.profilePublic}
          onChange={setPrivacy('profilePublic')}
        />
        <ToggleSwitch
          id="privacy-activity"
          label="Public Activity"
          description="Show your bid activity and won auctions to others."
          checked={privacySettings.activityPublic}
          onChange={setPrivacy('activityPublic')}
        />
        <ToggleSwitch
          id="privacy-online"
          label="Show Online Status"
          description="Let other users see when you are online."
          checked={privacySettings.showOnlineStatus}
          onChange={setPrivacy('showOnlineStatus')}
        />
        <ToggleSwitch
          id="privacy-bids"
          label="Show Bid History"
          description="Allow others to see your historical bids."
          checked={privacySettings.showBidHistory}
          onChange={setPrivacy('showBidHistory')}
        />
      </SettingsSection>

      {/* ── Security ── */}
      <SettingsSection
        title="Security"
        description="Keep your account protected with strong authentication."
        icon={SecurityIcon}
      >
        <FieldRow
          label="Password"
          description="Last changed 3 months ago. We recommend updating it regularly."
        >
          <ActionButton label="Change Password" variant="outline" />
        </FieldRow>

        <ToggleSwitch
          id="security-2fa"
          label="Two-Factor Authentication"
          description="Add an extra layer of security. A one-time code will be required at login."
          checked={twoFA}
          onChange={setTwoFA}
        />

        <FieldRow
          label="Active Sessions"
          description="You are currently signed in on 1 device."
        >
          <ActionButton label="Manage Sessions" variant="default" />
        </FieldRow>

        <FieldRow
          label="Login History"
          description="Review recent login activity on your account."
        >
          <ActionButton label="View History" variant="default" />
        </FieldRow>
      </SettingsSection>

      {/* ── Danger Zone ── */}
      <DangerZone />

    </div>
  );
}

export default Settings;
