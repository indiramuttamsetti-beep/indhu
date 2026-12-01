import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Save, X, Loader2, Star, ArrowUp, ArrowDown, Search } from 'lucide-react'
import { getProjects, addProject, updateProject, deleteProject } from '../../services/firebase/firestore'
import ImageUpload from '../../components/ui/ImageUpload'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import type { Project } from '../../types'
import toast from 'react-hot-toast'

const EMPTY: Omit<Project, 'id'> = {
  title: '', description: '', thumbnailUrl: '', thumbnailPublicId: '',
  technologies: [], category: 'Web Development', githubUrl: '', demoUrl: '',
  featured: false, order: 0,
}

export default function ManageProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Omit<Project, 'id'>>(EMPTY)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [techInput, setTechInput] = useState('')
  const [search, setSearch] = useState('')

  const load = () => getProjects().then(setProjects).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const moveProject = async (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction
    if (targetIndex < 0 || targetIndex >= projects.length) return
    const current = projects[index]
    const target = projects[targetIndex]
    try {
      await Promise.all([
        updateProject(current.id, { order: targetIndex }),
        updateProject(target.id, { order: index }),
      ])
      await load()
    } catch {
      toast.error('Failed to reorder project.')
    }
  }

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error('Project title is required'); return }
    setSaving(true)
    try {
      if (editingId) {
        await updateProject(editingId, form); toast.success('Project updated!')
      } else {
        await addProject({ ...form, order: projects.length }); toast.success('Project added!')
      }
      await load()
      setForm(EMPTY); setEditingId(null); setShowForm(false); setTechInput('')
    } catch { toast.error('Failed to save project.') }
    finally { setSaving(false) }
  }

  const handleEdit = (p: Project) => {
    setForm({ title: p.title, description: p.description, thumbnailUrl: p.thumbnailUrl, thumbnailPublicId: p.thumbnailPublicId, technologies: p.technologies || [], category: p.category, githubUrl: p.githubUrl, demoUrl: p.demoUrl, featured: p.featured, order: p.order })
    setEditingId(p.id); setShowForm(true); setTechInput('')
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try { await deleteProject(deleteId); await load(); toast.success('Project deleted!') }
    catch { toast.error('Failed to delete.') }
    finally { setDeleting(false); setDeleteId(null) }
  }

  const addTech = () => {
    const t = techInput.trim()
    if (t && !form.technologies.includes(t)) {
      setForm(p => ({ ...p, technologies: [...p.technologies, t] }))
    }
    setTechInput('')
  }

  const removeTech = (t: string) => setForm(p => ({ ...p, technologies: p.technologies.filter(x => x !== t) }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Projects</h1>
          <p className="text-slate-500 text-sm mt-1">{projects.length} project{projects.length !== 1 ? 's' : ''} total</p>
        </div>
        <button onClick={() => { setForm(EMPTY); setEditingId(null); setShowForm(!showForm); setTechInput('') }}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
          <Plus size={16} /> Add Project
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 mb-6">
          <h2 className="font-bold text-slate-800 mb-5">{editingId ? 'Edit Project' : 'Add New Project'}</h2>
          <div className="grid lg:grid-cols-2 gap-5">
            <div>
              <label className="admin-label">Project Title *</label>
              <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className="admin-input" placeholder="My Awesome Project" />
            </div>
            <div>
              <label className="admin-label">Category</label>
              <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className="admin-input">
                <option>Web Development</option><option>Mobile App</option><option>Python</option><option>Java</option><option>Open Source</option><option>Other</option>
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="admin-label">Description</label>
              <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} rows={3} className="admin-input resize-none" placeholder="Describe your project..." />
            </div>
            <div>
              <label className="admin-label">GitHub URL</label>
              <input value={form.githubUrl} onChange={e => setForm(p => ({ ...p, githubUrl: e.target.value }))} className="admin-input" placeholder="https://github.com/..." />
            </div>
            <div>
              <label className="admin-label">Live Demo URL</label>
              <input value={form.demoUrl} onChange={e => setForm(p => ({ ...p, demoUrl: e.target.value }))} className="admin-input" placeholder="https://..." />
            </div>
            <div className="lg:col-span-2">
              <label className="admin-label">Technologies</label>
              <div className="flex gap-2 mb-2">
                <input value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTech() } }} className="admin-input flex-1" placeholder="Add technology, press Enter" />
                <button onClick={addTech} className="px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-200 transition-colors">Add</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.technologies.map(t => (
                  <span key={t} className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">
                    {t} <button onClick={() => removeTech(t)}><X size={12} /></button>
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <ImageUpload
                currentUrl={form.thumbnailUrl}
                onUpload={(url, pid) => setForm(p => ({ ...p, thumbnailUrl: url, thumbnailPublicId: pid }))}
                folder="portfolio/projects"
                label="Project Thumbnail"
              />
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} className="w-4 h-4 text-indigo-600 rounded" />
              <label htmlFor="featured" className="text-sm font-medium text-slate-700 flex items-center gap-1.5"><Star size={14} className="text-amber-500" /> Mark as Featured</label>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} {editingId ? 'Update' : 'Save'} Project
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null) }}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
              <X size={15} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* Project list */}
      {projects.length > 0 && (
        <div className="mb-4 relative max-w-sm">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="admin-input pl-9 py-2"
          />
        </div>
      )}

      {loading ? (
        <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />)}</div>
      ) : projects.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <div className="text-5xl mb-3">🚀</div>
          <p className="text-slate-500">No projects yet. Add your first project!</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Project</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden sm:table-cell">Category</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Featured</th>
                <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {projects
                .filter(p => !search.trim() || p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
                .map((p, idx) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg overflow-hidden flex-shrink-0">
                        {p.thumbnailUrl ? <img src={p.thumbnailUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-indigo-600 font-bold text-sm">{p.title.charAt(0)}</div>}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{p.title}</p>
                        <p className="text-xs text-slate-400 line-clamp-1">{p.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell"><span className="badge bg-slate-100 text-slate-600 text-xs">{p.category}</span></td>
                  <td className="px-4 py-3 hidden md:table-cell">{p.featured && <span className="badge bg-amber-50 text-amber-600 text-xs flex items-center gap-1 w-fit"><Star size={10} fill="currentColor" />Featured</span>}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex gap-1 justify-end">
                      {!search.trim() && (
                        <>
                          <button onClick={() => moveProject(idx, -1)} disabled={idx === 0} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-30" title="Move up"><ArrowUp size={14} /></button>
                          <button onClick={() => moveProject(idx, 1)} disabled={idx === projects.length - 1} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors disabled:opacity-30" title="Move down"><ArrowDown size={14} /></button>
                        </>
                      )}
                      <button onClick={() => handleEdit(p)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit"><Pencil size={15} /></button>
                      <button onClick={() => setDeleteId(p.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Project"
        message={`Are you sure you want to delete "${projects.find(p => p.id === deleteId)?.title}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </div>
  )
}
