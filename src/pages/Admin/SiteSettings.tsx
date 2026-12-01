import { useEffect, useState } from 'react'
import { Save, Loader2 } from 'lucide-react'
import { getSiteSettings, saveSiteSettings } from '../../services/firebase/firestore'
import { useSite } from '../../contexts/SiteContext'
import type { SiteSettings } from '../../types'
import toast from 'react-hot-toast'

const DEFAULT: Partial<SiteSettings> = {
  siteTitle: 'Indira | Front-End Developer Portfolio',
  logoInitials: 'MI',
  seoDescription: 'Portfolio of Muttamsetti Indira, Aspiring Front-End Developer and CSE student.',
  footerText: 'Aspiring Front-End Developer & CSE Student',
}

export default function SiteSettingsPage() {
  const { refreshSite } = useSite()
  const [data, setData] = useState<Partial<SiteSettings>>(DEFAULT)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getSiteSettings().then(s => { if (s) setData(s) }).finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try { await saveSiteSettings(data); await refreshSite(); toast.success('Settings saved!') }
    catch { toast.error('Failed to save settings.') }
    finally { setSaving(false) }
  }

  const set = (key: keyof SiteSettings) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData(p => ({ ...p, [key]: e.target.value }))

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-14 bg-slate-100 rounded-xl animate-pulse" />)}</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Site Settings</h1>
          <p className="text-slate-500 text-sm mt-1">Global settings for your portfolio website.</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save Settings
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 mb-1">General</h2>
          <div>
            <label className="admin-label">Site Title</label>
            <input value={data.siteTitle || ''} onChange={set('siteTitle')} className="admin-input" placeholder="Indira | Portfolio" />
          </div>
          <div>
            <label className="admin-label">Logo Initials</label>
            <input value={data.logoInitials || ''} onChange={set('logoInitials')} className="admin-input" placeholder="MI" maxLength={3} />
          </div>
          <div>
            <label className="admin-label">Footer Tagline</label>
            <input value={data.footerText || ''} onChange={set('footerText')} className="admin-input" placeholder="Aspiring Front-End Developer" />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 mb-1">SEO</h2>
          <div>
            <label className="admin-label">SEO Description</label>
            <textarea value={data.seoDescription || ''} onChange={set('seoDescription')} rows={4} className="admin-input resize-none" placeholder="Meta description for search engines..." />
          </div>
          <div className="p-4 bg-amber-50 rounded-xl text-sm text-amber-700">
            💡 SEO changes apply after a rebuild and deploy.
          </div>
        </div>
      </div>
    </div>
  )
}
