import { useState } from 'react';

import PageHeader        from '../../components/layout/PageHeader';
import ConversationList  from '../../components/messages/ConversationList';
import ChatWindow        from '../../components/messages/ChatWindow';
import EmptyConversation from '../../components/messages/EmptyConversation';
import CONVERSATIONS     from '../../data/messages/MESSAGES_DATA';

// ─── Dummy users for the New Conversation modal ───────────────────────────────

const DUMMY_USERS = [
  { id: 'du1', name: 'Ahmed Hassan',    avatar: 'AH', role: 'Seller', gradient: 'from-blue-600 to-cyan-400',       online: true  },
  { id: 'du2', name: 'Sara Malik',      avatar: 'SM', role: 'Seller', gradient: 'from-orange-500 to-yellow-300',   online: true  },
  { id: 'du3', name: 'Kamran Ali',      avatar: 'KA', role: 'Buyer',  gradient: 'from-red-500 to-pink-400',        online: false },
  { id: 'du4', name: 'Zara Ahmed',      avatar: 'ZA', role: 'Seller', gradient: 'from-emerald-600 to-cyan-400',    online: true  },
  { id: 'du5', name: 'Usman Tariq',     avatar: 'UT', role: 'Buyer',  gradient: 'from-blue-700 to-violet-500',     online: false },
  { id: 'du6', name: 'Layla Tariq',     avatar: 'LT', role: 'Seller', gradient: 'from-pink-600 to-rose-400',       online: true  },
  { id: 'du7', name: 'Rehan Mirza',     avatar: 'RM', role: 'Seller', gradient: 'from-slate-600 to-slate-400',     online: false },
  { id: 'du8', name: 'Sana Javed',      avatar: 'SJ', role: 'Buyer',  gradient: 'from-yellow-600 to-orange-400',  online: true  },
];

// ─── NewConversationModal ─────────────────────────────────────────────────────

function NewConversationModal({ onClose }) {
  const [userSearch, setUserSearch] = useState('');
  const [selected,   setSelected]   = useState(null);

  const filteredUsers = DUMMY_USERS.filter((u) => {
    const q = userSearch.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q)
    );
  });

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4"
      onClick={onClose}
      aria-hidden="true"
    >
      {/* Panel — stop click propagation so the backdrop close doesn't trigger inside */}
      <div
        className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white shadow-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="New Conversation"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <div>
            <h3 className="text-base font-bold text-primary-900">New Conversation</h3>
            <p className="text-xs text-gray-400">Search a buyer or seller to message</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors duration-150 focus-visible:outline-none"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Search input */}
        <div className="px-5 pt-4">
          <div className="relative">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              placeholder="Search users…"
              autoFocus
              className="h-9 w-full rounded-xl border border-gray-200 bg-gray-50 pl-8 pr-4 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:border-secondary-600 focus:bg-white focus:ring-2 focus:ring-secondary-500/20"
            />
          </div>
        </div>

        {/* User list */}
        <div className="mt-3 max-h-56 overflow-y-auto px-3 pb-2">
          {filteredUsers.length === 0 ? (
            <p className="py-6 text-center text-xs text-gray-400">No users found.</p>
          ) : (
            <div className="flex flex-col gap-1">
              {filteredUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelected(u.id === selected ? null : u.id)}
                  className={[
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
                    u.id === selected
                      ? 'border border-secondary-600/20 bg-secondary-600/8'
                      : 'border border-transparent hover:bg-gray-50',
                  ].join(' ')}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${u.gradient} text-xs font-bold text-white`}>
                      {u.avatar}
                    </span>
                    {u.online && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-success" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-semibold text-primary-900">{u.name}</p>
                    <span className={[
                      'inline-block rounded-full px-1.5 py-px text-[10px] font-semibold',
                      u.role === 'Seller' ? 'bg-secondary-100 text-secondary-600' : 'bg-accent-100 text-accent-600',
                    ].join(' ')}>
                      {u.role}
                    </span>
                  </div>

                  {/* Selection check */}
                  {u.id === selected && (
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary-600">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="flex items-center justify-end gap-2 border-t border-gray-100 px-5 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 transition-colors duration-150 hover:bg-gray-50 focus-visible:outline-none"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={!selected}
            className={[
              'rounded-xl px-4 py-2 text-sm font-semibold text-white transition-all duration-150',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
              selected
                ? 'bg-secondary-600 shadow-card hover:bg-secondary-500 hover:-translate-y-0.5'
                : 'cursor-not-allowed bg-gray-200 text-gray-400',
            ].join(' ')}
          >
            Start Conversation
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Messages page ────────────────────────────────────────────────────────────

function Messages() {
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [activeId,      setActiveId]      = useState(null);
  const [showChat,      setShowChat]      = useState(false);
  const [showNewModal,  setShowNewModal]  = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? null;
  const totalUnread        = conversations.reduce((n, c) => n + c.unread, 0);

  function handleSelectConversation(id) {
    setActiveId(id);
    setShowChat(true);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
  }

  function handleSend(conversationId, text) {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== conversationId) return c;
        return {
          ...c,
          messages: [...c.messages, { id: `m${Date.now()}`, senderId: 'me', text, time }],
        };
      })
    );
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 4rem)' }}>

      {/* ── New Conversation modal ── */}
      {showNewModal && (
        <NewConversationModal onClose={() => setShowNewModal(false)} />
      )}

      {/* ── Page header ── */}
      <div className="shrink-0">
        <PageHeader
          title="Messages"
          subtitle="Communicate with buyers and sellers."
          breadcrumbs={[
            { label: 'Home',      href: '/'          },
            { label: 'Dashboard', href: '/dashboard' },
            { label: 'Messages'  },
          ]}
          actions={
            <div className="flex items-center gap-2">
              {totalUnread > 0 && (
                <span className="inline-flex items-center gap-2 rounded-xl border border-danger/30 bg-red-50 px-3 py-1.5 text-sm font-semibold text-danger">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-danger opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-danger" />
                  </span>
                  {totalUnread} unread
                </span>
              )}

              {/* + New Conversation button */}
              <button
                type="button"
                onClick={() => setShowNewModal(true)}
                className={[
                  'inline-flex items-center gap-2 rounded-xl bg-secondary-600 px-4 py-2',
                  'text-sm font-semibold text-white shadow-card',
                  'transition-all duration-150 hover:bg-secondary-500 hover:-translate-y-0.5',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-500/40',
                ].join(' ')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5"  y1="12" x2="19" y2="12" />
                </svg>
                New Conversation
              </button>
            </div>
          }
        />
      </div>

      {/* ── Two-column chat layout ── */}
      <div className="flex flex-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">

        {/* ── Left: Conversation list ── */}
        <div
          className={[
            'flex flex-col border-r border-gray-100',
            'lg:flex lg:w-72 xl:w-80',
            showChat ? 'hidden lg:flex' : 'flex w-full',
          ].join(' ')}
        >
          <ConversationList
            conversations={conversations}
            activeId={activeId}
            onSelect={handleSelectConversation}
            onNewConversation={() => setShowNewModal(true)}
          />
        </div>

        {/* ── Right: Chat window ── */}
        <div
          className={[
            'flex flex-1 flex-col',
            showChat ? 'flex w-full' : 'hidden lg:flex',
          ].join(' ')}
        >
          {activeConversation ? (
            <ChatWindow
              conversation={activeConversation}
              onSend={handleSend}
              onBack={() => setShowChat(false)}
            />
          ) : (
            <EmptyConversation onNew={() => setShowNewModal(true)} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Messages;
