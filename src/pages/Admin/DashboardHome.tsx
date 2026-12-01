import { useEffect, useState } from 'react'
import { FolderKanban, Award, MessageSquare, Mail, TrendingUp, Clock } from 'lucide-react'
import { getProjects, getCertificates, getContactMessages } from '../../services/firebase/firestore'
import type { Project, Certificate, ContactMessage } from '../../types'

interface StatCard { label: string; value: number; icon: React.ElementType; color: string; bg: string }

export default function DashboardHome() {
  const [projects, setProjects] = useState<Project[]>([])
  const [certs, setCerts] = useState<Certificate[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getProjects(), getCertificates(), getContactMessages()]).then(([p, c, m]) => {
      setProjects(p); setCerts(c); setMessages(m)
    }).finally(() => setLoading(false))
  }, [])

  const unread = messages.filter(m => !m.read).length

  const stats: StatCard[] = [
    { label: 'Total Projects', value: projects.length, icon: FolderKanban, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Certificates', value: certs.length, icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'Total Messages', value: messages.length, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Unread Messages', value: unread, icon: Mail, color: 'text-rose-600', bg: 'bg-rose-50' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-sm transition-shadow">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            {loading ? (
              <div className="h-7 w-12 bg-slate-200 rounded animate-pulse mb-1" />
            ) : (
              <p className="text-2xl font-bold text-slate-800">{value}</p>
            )}
            <p className="text-xs text-slate-500 font-medium">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban size={18} className="text-indigo-600" />
            <h2 className="font-semibold text-slate-800">Recent Projects</h2>
          </div>
          {loading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded-lg animate-pulse" />)}</div>
          ) : projects.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-6">No projects yet. Add your first project!</p>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 5).map(p => (
                <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-indigo-600 text-xs font-bold">{p.title.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{p.title}</p>
                    <p className="text-xs text-slate-400">{p.category}</p>
                  </div>
                  {p.featured && <span className="badge bg-amber-50 text-amber-600 text-xs">Featured</span>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-800">Recent Messages</h2>
            {unread > 0 && <span className="badge bg-rose-100 text-rose-600 ml-auto">{unread} unread</span>}
          </div>
          {loading ? (
            <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded-lg animate-pulse" />)}</div>
          ) : messages.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-6">No messages yet.</p>
          ) : (
            <div className="space-y-3">
              {messages.slice(0, 5).map(m => (
                <div key={m.id} className={`flex items-start gap-3 p-2 rounded-lg ${!m.read ? 'bg-blue-50' : 'hover:bg-slate-50'} transition-colors`}>
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={14} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{m.name}</p>
                    <p className="text-xs text-slate-500 truncate">{m.subject}</p>
                  </div>
                  {!m.read && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
