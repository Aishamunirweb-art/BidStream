import { useState, useEffect } from 'react';
import PageHeader        from '../../components/layout/PageHeader';
import ConversationList  from '../../components/messages/ConversationList';
import ChatWindow        from '../../components/messages/ChatWindow';
import EmptyConversation from '../../components/messages/EmptyConversation';
import Spinner           from '../../components/ui/Spinner';
import { messagesApi }   from '../../api/messages.api';
import { useAuth }        from '../../context/AuthContext';
import { useSocket }     from '../../context/SocketContext';

function Messages() {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [conversations, setConversations] = useState([]);
  const [activeId,      setActiveId]      = useState(null);
  const [showChat,      setShowChat]      = useState(false);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');

  const fetchConversations = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await messagesApi.getConversations();
      const raw = res.conversations || [];

      const formatted = raw.map((c) => {
        const participant = c.participants?.find((p) => (p._id || p) !== user?._id) || c.participants?.[0] || {};
        const pName = participant.name || 'User';
        return {
          id: c._id,
          user: {
            name: pName,
            avatar: pName.substring(0, 2).toUpperCase(),
            role: participant.role || 'Member',
            online: true,
            gradient: 'from-secondary-600 to-primary-700',
          },
          auction: c.auction ? { title: c.auction.title, id: c.auction._id } : null,
          unread: c.unreadCount || 0,
          messages: (c.messages || []).map((m) => ({
            id: m._id,
            senderId: m.sender === user?._id || m.sender?._id === user?._id ? 'me' : m.sender,
            text: m.body || m.text || '',
            time: m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
          })),
        };
      });

      setConversations(formatted);
      if (formatted.length > 0 && !activeId) {
        setActiveId(formatted[0].id);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch conversations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConversations();

    if (socket) {
      const handleMessage = (msg) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === msg.conversationId || c.id === msg.conversation) {
              const formattedMsg = {
                id: msg._id || Date.now(),
                senderId: msg.sender === user?._id || msg.sender?._id === user?._id ? 'me' : msg.sender,
                text: msg.body || msg.text || '',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              };
              return { ...c, messages: [...c.messages, formattedMsg] };
            }
            return c;
          })
        );
      };
      socket.on('new_message', handleMessage);
      return () => {
        socket.off('new_message', handleMessage);
      };
    }
  }, [user, socket]);

  const activeConversation = conversations.find((c) => c.id === activeId) ?? null;
  const totalUnread        = conversations.reduce((n, c) => n + c.unread, 0);

  async function handleSelectConversation(id) {
    setActiveId(id);
    setShowChat(true);
    try {
      await messagesApi.markRead(id);
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
      );
      const res = await messagesApi.getMessages(id);
      const rawMsgs = res.messages || [];
      const formattedMsgs = rawMsgs.map((m) => ({
        id: m._id,
        senderId: m.sender === user?._id || m.sender?._id === user?._id ? 'me' : m.sender,
        text: m.body || m.text || '',
        time: m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
      }));
      setConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, messages: formattedMsgs } : c))
      );
    } catch (err) {
      console.error('Error fetching conversation messages:', err);
    }
  }

  async function handleSend(conversationId, text) {
    try {
      const res = await messagesApi.sendMessage(conversationId, text);
      const sentMsg = res.message;
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== conversationId) return c;
          return {
            ...c,
            messages: [
              ...c.messages,
              {
                id: sentMsg?._id || `m${Date.now()}`,
                senderId: 'me',
                text,
                time,
              },
            ],
          };
        })
      );
    } catch (err) {
      alert(err.message || 'Failed to send message');
    }
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 4rem)' }}>
      {/* Page header */}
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
            </div>
          }
        />
      </div>

      {error && (
        <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-1 items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : (
        /* Two-column chat layout */
        <div className="flex flex-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
          {/* Left: Conversation list */}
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
            />
          </div>

          {/* Right: Chat window */}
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
              <EmptyConversation />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Messages;
