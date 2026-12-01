import { useEffect, useState } from 'react'
import { Save, Loader2, Star, Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import { getProfile, saveProfile, getProjects, updateProject } from '../../services/firebase/firestore'
import { useSite } from '../../contexts/SiteContext'
import ImageUpload from '../../components/ui/ImageUpload'
import type { Profile, Project } from '../../types'
import toast from 'react-hot-toast'

const DEFAULT: Partial<Profile> = {
  heroGreeting: "HELLO, I'M",
  fullName: 'Muttamsetti Indira',
  displayName: 'Indira',
  professionalRole: 'Aspiring Front-End Developer',
  introduction: "I'm a Computer Science and Engineering student passionate about building clean, responsive, and user-friendly web experiences. I enjoy learning new technologies and turning ideas into practical digital solutions.",
  primaryCTA: 'Explore My Projects',
  primaryCTALink: '/projects',
  secondaryCTA: 'Download Resume',
  secondaryCTALink: '/resume',
  showSkillsPreview: true,
  showFeaturedProjects: true,
  showCertificatesPreview: true,
  showAboutPreview: true,
  showContactCTA: true,
  email: 'contact@indiramuttamsetti.dev',
  github: '',
  linkedin: '',
  location: '',
  profileImageUrl: '',
  profileImagePublicId: '',
}

export default function ManageHome() {
  const { refreshSite } = useSite()
  const [data, setData] = useState<Partial<Profile>>(DEFAULT)
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [togglingId, setTogglingId] = useState<string | null>(null)

  const load = async () => {
    const [p, pr] = await Promise.all([getProfile(), getProjects()])
    if (p) setData({ ...DEFAULT, ...p })
    setProjects(pr)
  }

  useEffect(() => {
    load().finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    if (!data.fullName?.trim()) {
      toast.error('Full Name is required')
      return
    }
    setSaving(true)
    try {
      await saveProfile(data)
      await refreshSite()
      toast.success('Home content saved!')
    } catch {
      toast.error('Failed to save. Check Firebase permissions.')
    } finally {
      setSaving(false)
    }
  }

  const toggleFeaturedProject = async (project: Project) => {
    setTogglingId(project.id)
    try {
      const next = !project.featured
      await updateProject(project.id, { featured: next })
      setProjects(prev => prev.map(p => (p.id === project.id ? { ...p, featured: next } : p)))
      toast.success(next ? `Added "${project.title}" to Featured Projects` : `Removed "${project.title}" from Featured Projects`)
    } catch {
      toast.error('Failed to update featured status.')
    } finally {
      setTogglingId(null)
    }
  }

  const set = (key: keyof Profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setData(p => ({ ...p, [key]: e.target.value }))

  const toggleSection = (key: keyof Profile) =>
    setData(p => ({ ...p, [key]: p[key] === false }))

  if (loading) return <div className="animate-pulse space-y-4">{[1, 2, 3, 4].map(i => <div key={i} className="h-12 bg-slate-200 rounded-xl" />)}</div>

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Home</h1>
          <p className="text-slate-500 text-sm mt-1">Edit hero section, CTA buttons, home sections, and featured projects.</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60 text-sm">
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Save Changes
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profile Image */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Profile Image</h2>
          <ImageUpload
            currentUrl={data.profileImageUrl}
            onUpload={(url, pid) => setData(p => ({ ...p, profileImageUrl: url, profileImagePublicId: pid }))}
            folder="portfolio/profile"
            label="Profile Photo (Upload or Delete)"
          />
        </div>

        {/* Hero Content */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <h2 className="font-semibold text-slate-800 mb-2">Hero Content</h2>
          <div>
            <label className="admin-label">Greeting Text</label>
            <input value={data.heroGreeting || ''} onChange={set('heroGreeting')} className="admin-input" placeholder="HELLO, I'M" />
          </div>
          <div>
            <label className="admin-label">Full Name *</label>
            <input value={data.fullName || ''} onChange={set('fullName')} className="admin-input" />
          </div>
          <div>
            <label className="admin-label">Display Name</label>
            <input value={data.displayName || ''} onChange={set('displayName')} className="admin-input" />
          </div>
          <div>
            <label className="admin-label">Professional Role</label>
            <input value={data.professionalRole || ''} onChange={set('professionalRole')} className="admin-input" />
          </div>
        </div>

        {/* Introduction */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Introduction</h2>
          <textarea
            value={data.introduction || ''}
            onChange={set('introduction')}
            rows={5}
            className="admin-input resize-none"
            placeholder="Short professional introduction..."
          />
        </div>

        {/* Contact & Links */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <h2 className="font-semibold text-slate-800 mb-2">Contact & Social Links</h2>
          <div>
            <label className="admin-label">Email</label>
            <input type="email" value={data.email || ''} onChange={set('email')} className="admin-input" />
          </div>
          <div>
            <label className="admin-label">GitHub URL</label>
            <input value={data.github || ''} onChange={set('github')} className="admin-input" placeholder="https://github.com/..." />
          </div>
          <div>
            <label className="admin-label">LinkedIn URL</label>
            <input value={data.linkedin || ''} onChange={set('linkedin')} className="admin-input" placeholder="https://linkedin.com/in/..." />
          </div>
          <div>
            <label className="admin-label">Location</label>
            <input value={data.location || ''} onChange={set('location')} className="admin-input" placeholder="City, Country" />
          </div>
        </div>

        {/* CTA Buttons & Links */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 lg:col-span-2">
          <h2 className="font-semibold text-slate-800 mb-2">CTA Buttons & Links</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="admin-label">Primary CTA Text</label>
              <input value={data.primaryCTA || ''} onChange={set('primaryCTA')} className="admin-input" placeholder="Explore My Projects" />
            </div>
            <div>
              <label className="admin-label">Primary CTA Link</label>
              <input value={data.primaryCTALink || ''} onChange={set('primaryCTALink')} className="admin-input" placeholder="/projects" />
            </div>
            <div>
              <label className="admin-label">Secondary CTA Text</label>
              <input value={data.secondaryCTA || ''} onChange={set('secondaryCTA')} className="admin-input" placeholder="Download Resume" />
            </div>
            <div>
              <label className="admin-label">Secondary CTA Link</label>
              <input value={data.secondaryCTALink || ''} onChange={set('secondaryCTALink')} className="admin-input" placeholder="/resume" />
            </div>
          </div>
        </div>

        {/* Home Sections Visibility */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Home Page Sections</h2>
          <div className="space-y-3">
            {([
              ['showSkillsPreview', 'Skills Preview Section'],
              ['showFeaturedProjects', 'Featured Projects Section'],
              ['showCertificatesPreview', 'Certificates Preview Section'],
              ['showAboutPreview', 'About Preview Section'],
              ['showContactCTA', 'Contact Call-To-Action Section'],
            ] as [keyof Profile, string][]).map(([key, label]) => {
              const visible = data[key] !== false
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleSection(key)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                    visible ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <span>{label}</span>
                  <span className="flex items-center gap-1.5 text-xs">
                    {visible ? <><Eye size={14} /> Visible</> : <><EyeOff size={14} /> Hidden</>}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Projects Manager */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-800">Featured Projects on Home</h2>
            <span className="text-xs text-slate-400">{projects.filter(p => p.featured).length} featured</span>
          </div>
          {projects.length === 0 ? (
            <p className="text-sm text-slate-400 py-6 text-center">
              No projects found yet. Add projects in Manage Projects first.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {projects.map(project => (
                <div key={project.id} className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{project.title}</p>
                    <p className="text-xs text-slate-400">{project.category}</p>
                  </div>
                  <button
                    type="button"
                    disabled={togglingId === project.id}
                    onClick={() => toggleFeaturedProject(project)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      project.featured
                        ? 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                        : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {togglingId === project.id ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : project.featured ? (
                      <><Trash2 size={12} /> Remove</>
                    ) : (
                      <><Plus size={12} /> <Star size={12} /> Feature</>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
