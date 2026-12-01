import { useEffect, useState } from 'react'
import { Mail, Trash2, Eye, Search, Circle, CheckCircle2, Loader2 } from 'lucide-react'
import { getContactMessages, markMessageRead, deleteMessage, getContactInfo, saveContactInfo } from '../../services/firebase/firestore'
import { useSite } from '../../contexts/SiteContext'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import type { ContactMessage, ContactInfo } from '../../types'
import toast from 'react-hot-toast'

export default function ManageContact() {
  const { refreshSite } = useSite()
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [contactInfo, setContactInfo] = useState<Partial<ContactInfo>>({})
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<ContactMessage | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [savingInfo, setSavingInfo] = useState(false)
  const [activeTab, setActiveTab] = useState<'messages' | 'settings'>('messages')

  const load = async () => {
    const [m, ci] = await Promise.all([getContactMessages(), getContactInfo()])
    setMessages(m)
    if (ci) setContactInfo(ci)
  }

  useEffect(() => { load().finally(() => setLoading(false)) }, [])

  const filtered = messages.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  )

  const handleOpen = async (msg: ContactMessage) => {
    setSelected(msg)
    if (!msg.read) {
      await markMessageRead(msg.id, true)
      setMessages(prev => prev.map(m => m.id === msg.id ? { ...m, read: true } : m))
    }
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try { await deleteMessage(deleteId); await load(); setSelected(null); toast.success('Message deleted!') }
    catch { toast.error('Failed to delete.') }
    finally { setDeleting(false); setDeleteId(null) }
  }

  const handleSaveContactInfo = async () => {
    setSavingInfo(true)
    try { await saveContactInfo(contactInfo); await refreshSite(); toast.success('Contact info saved!') }
    catch { toast.error('Failed to save.') }
    finally { setSavingInfo(false) }
  }

  const setInfo = (key: keyof ContactInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setContactInfo(p => ({ ...p, [key]: e.target.value }))

  const unread = messages.filter(m => !m.read).length

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Manage Contact</h1>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit mb-6">
        <button onClick={() => setActiveTab('messages')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'messages' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          <Mail size={15} /> Messages {unread > 0 && <span className="w-5 h-5 bg-rose-500 text-white rounded-full text-xs flex items-center justify-center">{unread}</span>}
        </button>
        <button onClick={() => setActiveTab('settings')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'settings' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
          Contact Info
        </button>
      </div>

      {activeTab === 'messages' && (
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Message list */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search messages..." className="admin-input pl-9 py-2" />
              </div>
            </div>
            {loading ? (
              <div className="p-4 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-slate-100 rounded-lg animate-pulse" />)}</div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm">No messages found.</div>
            ) : (
              <div className="divide-y divide-slate-50 max-h-[500px] overflow-y-auto">
                {filtered.map(msg => (
                  <button key={msg.id} onClick={() => handleOpen(msg)}
                    className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${selected?.id === msg.id ? 'bg-indigo-50' : ''}`}>
                    <div className="flex items-start gap-2">
                      <div className="flex-shrink-0 mt-1">
                        {msg.read ? <CheckCircle2 size={14} className="text-slate-300" /> : <Circle size={14} className="text-blue-500 fill-current" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm truncate ${msg.read ? 'text-slate-600' : 'font-semibold text-slate-800'}`}>{msg.name}</p>
                        <p className="text-xs text-slate-400 truncate">{msg.subject}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Message detail */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 p-6">
            {!selected ? (
              <div className="text-center py-12 text-slate-400">
                <Mail size={32} className="mx-auto mb-3 opacity-30" />
                <p className="text-sm">Select a message to read it</p>
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg">{selected.subject}</h3>
                    <p className="text-sm text-slate-500 mt-0.5">From: <span className="font-medium text-slate-700">{selected.name}</span> ({selected.email})</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={async () => {
                      await markMessageRead(selected.id, !selected.read)
                      setMessages(prev => prev.map(m => m.id === selected.id ? { ...m, read: !m.read } : m))
                      setSelected(s => s ? { ...s, read: !s.read } : null)
                    }} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title={selected.read ? 'Mark unread' : 'Mark read'}>
                      {selected.read ? <Circle size={16} /> : <CheckCircle2 size={16} />}
                    </button>
                    <button onClick={() => setDeleteId(selected.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>
                <div className="mt-4 flex gap-3">
                  <a href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
                    <Mail size={14} /> Reply via Email
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="font-bold text-slate-800 mb-5">Public Contact Information</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="admin-label">Email</label>
              <input value={contactInfo.email || ''} onChange={setInfo('email')} className="admin-input" placeholder="your@email.com" />
            </div>
            <div>
              <label className="admin-label">Phone (optional)</label>
              <input value={contactInfo.phone || ''} onChange={setInfo('phone')} className="admin-input" placeholder="+91 ..." />
            </div>
            <div>
              <label className="admin-label">Location</label>
              <input value={contactInfo.location || ''} onChange={setInfo('location')} className="admin-input" placeholder="City, Country" />
            </div>
            <div>
              <label className="admin-label">GitHub URL</label>
              <input value={contactInfo.github || ''} onChange={setInfo('github')} className="admin-input" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="admin-label">LinkedIn URL</label>
              <input value={contactInfo.linkedin || ''} onChange={setInfo('linkedin')} className="admin-input" placeholder="https://linkedin.com/in/..." />
            </div>
            <div>
              <label className="admin-label">Twitter URL (optional)</label>
              <input value={contactInfo.twitter || ''} onChange={setInfo('twitter')} className="admin-input" placeholder="https://twitter.com/..." />
            </div>
          </div>
          <button onClick={handleSaveContactInfo} disabled={savingInfo}
            className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
            {savingInfo ? <Loader2 size={15} className="animate-spin" /> : null} Save Contact Info
          </button>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Message"
        message="Are you sure you want to delete this message? This cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </div>
  )
}
