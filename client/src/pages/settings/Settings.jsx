import { useState } from 'react';
import PageHeader      from '../../components/layout/PageHeader';
import SettingsSection from '../../components/settings/SettingsSection';
import ToggleSwitch    from '../../components/settings/ToggleSwitch';
import DangerZone      from '../../components/settings/DangerZone';
import { useAuth }      from '../../context/AuthContext';

const AccountIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const NotifIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const AppearanceIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    <line x1="2" y1="12" x2="22" y2="12" />
  </svg>
);

const PrivacyIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const SecurityIcon = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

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
      className="h-9 rounded-xl border border-gray-200 bg-white pl-3 pr-8 text-sm font-medium text-gray-700 outline-none transition-all duration-150 focus:border-secondary-600 focus:ring-2 focus:ring-secondary-500/20 cursor-pointer"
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
        'inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150',
        styles[variant],
      ].join(' ')}
    >
      {label}
    </button>
  );
}

function Settings() {
  const { user } = useAuth();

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

  const [privacySettings, setPrivacySettings] = useState({
    profilePublic:    true,
    activityPublic:   false,
    showOnlineStatus: true,
    showBidHistory:   false,
  });

  const setPrivacy = (key) => (val) =>
    setPrivacySettings((prev) => ({ ...prev, [key]: val }));

  const [twoFA, setTwoFA] = useState(false);
  const [theme,    setTheme]    = useState('system');
  const [language, setLanguage] = useState('en');
  const [timezone, setTimezone] = useState('UTC');

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your account preferences and configuration."
        breadcrumbs={[
          { label: 'Home',      href: '/'          },
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Settings'   },
        ]}
      />

      <SettingsSection
        title="Account"
        description="Manage your personal information and account details."
        icon={AccountIcon}
      >
        <div className="flex items-center gap-5 border-b border-gray-100 py-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary-600 to-primary-700 text-xl font-bold text-white shadow-card">
            {(user?.name || 'U').substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-primary-900">{user?.name || 'User'}</p>
            <p className="text-xs text-gray-400">{user?.email} · {(user?.role || 'buyer').toUpperCase()}</p>
          </div>
        </div>

        <FieldRow label="Full Name" description="Your display name on BidStream.">
          <span className="text-sm font-semibold text-gray-700">{user?.name || 'User'}</span>
        </FieldRow>

        <FieldRow label="Email Address" description="Used for login and notifications.">
          <span className="text-sm font-semibold text-gray-700">{user?.email}</span>
        </FieldRow>
      </SettingsSection>

      <SettingsSection
        title="Notification Preferences"
        description="Choose how and when you receive updates from BidStream."
        icon={NotifIcon}
      >
        <ToggleSwitch id="notif-email"     label="Email Notifications"  description="Receive updates to your email inbox."                    checked={notifSettings.email}     onChange={setNotif('email')}     />
        <ToggleSwitch id="notif-push"      label="Push Notifications"   description="Browser or mobile push notifications."                   checked={notifSettings.push}      onChange={setNotif('push')}      />
        <ToggleSwitch id="notif-outbid"     label="Outbid Alerts"       description="Notify me when someone places a higher bid."             checked={notifSettings.outbid}       onChange={setNotif('outbid')}       />
        <ToggleSwitch id="notif-won"        label="Auction Won"         description="Notify me when I win an auction."                        checked={notifSettings.auctionWon}   onChange={setNotif('auctionWon')}   />
      </SettingsSection>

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
      </SettingsSection>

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
      </SettingsSection>

      <SettingsSection
        title="Security"
        description="Keep your account protected with strong authentication."
        icon={SecurityIcon}
      >
        <ToggleSwitch
          id="security-2fa"
          label="Two-Factor Authentication"
          description="Add an extra layer of security."
          checked={twoFA}
          onChange={setTwoFA}
        />
      </SettingsSection>

      <DangerZone />
    </div>
  );
}

export default Settings;
