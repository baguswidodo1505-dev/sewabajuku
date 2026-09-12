import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { chatApi } from '../api/index.js'
import { useAuth } from '../context/AuthContext.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Chat() {
  const { user } = useAuth()
  const routerLocation = useLocation()
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeId, setActiveId] = useState(routerLocation.state?.openConversationId || null)
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const pollRef = useRef(null)

  useEffect(() => {
    chatApi.conversations()
      .then((data) => {
        setConversations(data)
        if (!activeId && data.length && !routerLocation.state?.openConversationId) {
          // Jangan auto-pilih di desktop kosong; biarkan user memilih kecuali di-arahkan dari halaman produk
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!activeId) return
    const fetchMessages = () => chatApi.messages(activeId).then(setMessages).catch(() => {})
    fetchMessages()
    pollRef.current = setInterval(fetchMessages, 4000) // polling sederhana, bukan real-time websocket
    return () => clearInterval(pollRef.current)
  }, [activeId])

  const active = conversations.find((c) => c.id === activeId)

  const otherParty = (conv) => {
    if (!conv) return null
    return conv.userId === user.id ? conv.provider : conv.user
  }

  const openConversation = (id) => setActiveId(id)

  const sendMessage = async () => {
    if (!draft.trim() || !activeId) return
    const text = draft
    setDraft('')
    try {
      const message = await chatApi.sendMessage(activeId, text)
      setMessages((prev) => [...prev, message])
    } catch (err) {
      setDraft(text)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-content px-4 py-14 text-center text-sm text-ink-300">Memuat percakapan...</div>
  }

  return (
    <div className="mx-auto max-w-content px-4 py-4 sm:px-6 sm:py-6">
      <h1 className="mb-4 text-xl font-extrabold text-ink-900">Chat</h1>

      <div className="grid overflow-hidden rounded-card border border-ink-100 lg:grid-cols-[320px_1fr]" style={{ minHeight: '60vh' }}>
        {/* Conversation list */}
        <div className={`border-ink-100 lg:border-r ${activeId ? 'hidden lg:block' : 'block'}`}>
          {conversations.length === 0 ? (
            <div className="p-6"><EmptyState title="Belum ada percakapan" description="Mulai chat dari halaman detail produk." icon="💬" /></div>
          ) : (
            conversations.map((c) => {
              const other = otherParty(c)
              const lastMsg = c.messages?.[0]
              return (
                <button
                  key={c.id}
                  onClick={() => openConversation(c.id)}
                  className={`flex w-full items-start gap-3 border-b border-ink-100 p-4 text-left hover:bg-ink-100/40 ${activeId === c.id ? 'bg-primary-50' : ''}`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                    {other?.name?.charAt(0) || '?'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{other?.name}</p>
                    <p className="mt-0.5 truncate text-xs text-ink-500">{lastMsg?.text || 'Belum ada pesan'}</p>
                  </div>
                </button>
              )
            })
          )}
        </div>

        {/* Chat window */}
        <div className={`flex flex-col ${activeId ? 'block' : 'hidden lg:flex'}`}>
          {active ? (
            <>
              <div className="flex items-center gap-3 border-b border-ink-100 p-4">
                <button onClick={() => setActiveId(null)} className="lg:hidden" aria-label="Kembali">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                  {otherParty(active)?.name?.charAt(0)}
                </div>
                <p className="text-sm font-semibold text-ink-900">{otherParty(active)?.name}</p>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] rounded-2xl px-3.5 py-2 text-sm ${m.senderId === user.id ? 'bg-primary-600 text-white' : 'bg-ink-100/60 text-ink-900'}`}>
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-ink-100 p-3">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Tulis pesan..."
                  className="w-full rounded-pill border border-ink-100 px-4 py-2.5 text-sm outline-none focus:border-primary-400"
                />
                <button
                  onClick={sendMessage}
                  aria-label="Kirim"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white hover:bg-primary-700"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2v7z" /></svg>
                </button>
              </div>
            </>
          ) : (
            <div className="hidden h-full items-center justify-center p-10 lg:flex">
              <p className="text-sm text-ink-300">Pilih percakapan untuk mulai chat</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
