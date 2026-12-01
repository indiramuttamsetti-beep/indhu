import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Save, X, Loader2, Award, Star } from 'lucide-react'
import { getCertificates, addCertificate, updateCertificate, deleteCertificate } from '../../services/firebase/firestore'
import ImageUpload from '../../components/ui/ImageUpload'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import type { Certificate } from '../../types'
import toast from 'react-hot-toast'

const EMPTY: Omit<Certificate, 'id'> = {
  title: '', organization: '', issueDate: '', imageUrl: '', imagePublicId: '',
  pdfUrl: '', description: '', credentialId: '', verificationUrl: '', featured: false, order: 0,
}

export default function ManageCertificates() {
  const [certs, setCerts] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState<Omit<Certificate, 'id'>>(EMPTY)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = () => getCertificates().then(setCerts).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const handleSave = async () => {
    if (!form.title.trim() || !form.organization.trim()) { toast.error('Title and organization are required'); return }
    setSaving(true)
    try {
      if (editingId) { await updateCertificate(editingId, form); toast.success('Certificate updated!') }
      else { await addCertificate({ ...form, order: certs.length }); toast.success('Certificate added!') }
      await load(); setForm(EMPTY); setEditingId(null); setShowForm(false)
    } catch { toast.error('Failed to save certificate.') }
    finally { setSaving(false) }
  }

  const handleEdit = (c: Certificate) => {
    setForm({ title: c.title, organization: c.organization, issueDate: c.issueDate, imageUrl: c.imageUrl, imagePublicId: c.imagePublicId, pdfUrl: c.pdfUrl, description: c.description, credentialId: c.credentialId, verificationUrl: c.verificationUrl, featured: c.featured, order: c.order })
    setEditingId(c.id); setShowForm(true)
  }

  const handleDelete = async () => {
    if (!deleteId) return
    setDeleting(true)
    try { await deleteCertificate(deleteId); await load(); toast.success('Certificate deleted!') }
    catch { toast.error('Failed to delete.') }
    finally { setDeleting(false); setDeleteId(null) }
  }

  const set = (key: keyof Omit<Certificate, 'id'>) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [key]: e.target.value }))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Certificates</h1>
          <p className="text-slate-500 text-sm mt-1">{certs.length} certificate{certs.length !== 1 ? 's' : ''} total</p>
        </div>
        <button onClick={() => { setForm(EMPTY); setEditingId(null); setShowForm(!showForm) }}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
          <Plus size={16} /> Add Certificate
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 mb-6">
          <h2 className="font-bold text-slate-800 mb-5">{editingId ? 'Edit Certificate' : 'Add Certificate'}</h2>
          <div className="grid lg:grid-cols-2 gap-5">
            <div>
              <label className="admin-label">Certificate Title *</label>
              <input value={form.title} onChange={set('title')} className="admin-input" placeholder="e.g. NxtWave Certification" />
            </div>
            <div>
              <label className="admin-label">Issuing Organization *</label>
              <input value={form.organization} onChange={set('organization')} className="admin-input" placeholder="e.g. NxtWave" />
            </div>
            <div>
              <label className="admin-label">Issue Date</label>
              <input value={form.issueDate} onChange={set('issueDate')} className="admin-input" placeholder="e.g. January 2024" />
            </div>
            <div>
              <label className="admin-label">Credential ID</label>
              <input value={form.credentialId} onChange={set('credentialId')} className="admin-input" placeholder="Credential ID (if any)" />
            </div>
            <div>
              <label className="admin-label">Verification URL</label>
              <input value={form.verificationUrl} onChange={set('verificationUrl')} className="admin-input" placeholder="https://..." />
            </div>
            <div>
              <label className="admin-label">PDF URL (optional)</label>
              <input value={form.pdfUrl} onChange={set('pdfUrl')} className="admin-input" placeholder="Paste PDF link or upload below" />
            </div>
            <div className="lg:col-span-2">
              <label className="admin-label">Description</label>
              <textarea value={form.description} onChange={set('description')} rows={2} className="admin-input resize-none" placeholder="Brief description of this certificate..." />
            </div>
            <div>
              <ImageUpload
                currentUrl={form.imageUrl}
                onUpload={(url, pid) => setForm(p => ({ ...p, imageUrl: url, imagePublicId: pid }))}
                folder="portfolio/certificates"
                label="Certificate Image"
              />
            </div>
            <div>
              <ImageUpload
                currentUrl={form.pdfUrl}
                onUpload={(url, pid) => setForm(p => ({ ...p, pdfUrl: url }))}
                folder="portfolio/certificates/pdfs"
                label="Certificate PDF"
                allowPdf
              />
            </div>
            <div className="lg:col-span-2 flex items-center gap-3">
              <input
                type="checkbox"
                id="cert-featured"
                checked={form.featured}
                onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <label htmlFor="cert-featured" className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                <Star size={14} className="text-amber-500" /> Show on Home Certificates Preview
              </label>
            </div>
          </div>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} disabled={saving}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} {editingId ? 'Update' : 'Save'} Certificate
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null) }}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
              <X size={15} /> Cancel
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">{[1,2,3,4].map(i => <div key={i} className="h-24 bg-slate-100 rounded-xl animate-pulse" />)}</div>
      ) : certs.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Award size={40} className="mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">No certificates yet. Add your first certificate!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {certs.map(cert => (
            <div key={cert.id} className="bg-white rounded-2xl border border-slate-100 p-5 flex gap-4 hover:shadow-sm transition-shadow">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl overflow-hidden flex-shrink-0">
                {cert.imageUrl ? <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><Award size={22} className="text-indigo-400" /></div>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm truncate">{cert.title}</p>
                <p className="text-xs text-indigo-600 mt-0.5">{cert.organization}</p>
                <p className="text-xs text-slate-400 mt-0.5">{cert.issueDate}</p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button onClick={() => handleEdit(cert)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                <button onClick={() => setDeleteId(cert.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Delete Certificate"
        message={`Delete "${certs.find(c => c.id === deleteId)?.title}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
        loading={deleting}
      />
    </div>
  )
}
