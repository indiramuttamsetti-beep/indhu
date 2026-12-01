import { useEffect, useState } from 'react'
import { Save, Loader2, FileText, ExternalLink, Trash2 } from 'lucide-react'
import { getResume, saveResume } from '../../services/firebase/firestore'
import { useSite } from '../../contexts/SiteContext'
import ImageUpload from '../../components/ui/ImageUpload'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import type { ResumeData } from '../../types'
import toast from 'react-hot-toast'

const DEFAULT: Partial<ResumeData> = {
  pdfUrl: '', pdfPublicId: '', description: '', downloadButtonText: 'Download Resume'
}

export default function ManageResume() {
  const { refreshSite } = useSite()
  const [data, setData] = useState<Partial<ResumeData>>(DEFAULT)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  useEffect(() => {
    getResume().then(r => { if (r) setData(r) }).finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setSaving(true)
    try { await saveResume(data); await refreshSite(); toast.success('Resume settings saved!') }
    catch { toast.error('Failed to save.') }
    finally { setSaving(false) }
  }

  const handleDeletePDF = async () => {
    try {
      await saveResume({ ...data, pdfUrl: '', pdfPublicId: '' })
      await refreshSite()
      setData(p => ({ ...p, pdfUrl: '', pdfPublicId: '' }))
      toast.success('Resume PDF removed.')
    } catch { toast.error('Failed to remove PDF.') }
    finally { setShowDeleteDialog(false) }
  }

  if (loading) return <div className="space-y-4">{[1,2,3].map(i => <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />)}</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage Resume</h1>
          <p className="text-slate-500 text-sm mt-1">Upload and manage your resume PDF.</p>
        </div>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save Settings
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current PDF */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6">
          <h2 className="font-semibold text-slate-800 mb-4">Current Resume PDF</h2>
          {data.pdfUrl ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
                <FileText size={24} className="text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-green-700">Resume PDF uploaded</p>
                  <p className="text-xs text-green-600 truncate">{data.pdfUrl}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <a href={data.pdfUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-medium rounded-xl hover:bg-indigo-100 transition-colors">
                  <ExternalLink size={14} /> Preview PDF
                </a>
                <button onClick={() => setShowDeleteDialog(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 text-sm font-medium rounded-xl hover:bg-red-100 transition-colors">
                  <Trash2 size={14} /> Remove PDF
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 bg-slate-50 rounded-xl">
              <FileText size={32} className="mx-auto text-slate-300 mb-2" />
              <p className="text-slate-500 text-sm">No resume PDF uploaded yet.</p>
            </div>
          )}

          <div className="mt-5">
            <h3 className="font-medium text-slate-700 mb-3 text-sm">{data.pdfUrl ? 'Replace PDF' : 'Upload PDF'}</h3>
            <ImageUpload
              onUpload={(url, pid) => { setData(p => ({ ...p, pdfUrl: url, pdfPublicId: pid })); toast.success('PDF uploaded! Click Save to apply.') }}
              folder="portfolio/resume"
              label="Resume PDF"
              allowPdf
            />
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
          <h2 className="font-semibold text-slate-800 mb-4">Resume Page Settings</h2>
          <div>
            <label className="admin-label">Page Description</label>
            <textarea
              value={data.description || ''}
              onChange={e => setData(p => ({ ...p, description: e.target.value }))}
              rows={3}
              className="admin-input resize-none"
              placeholder="Brief description shown on the resume page..."
            />
          </div>
          <div>
            <label className="admin-label">Download Button Text</label>
            <input
              value={data.downloadButtonText || ''}
              onChange={e => setData(p => ({ ...p, downloadButtonText: e.target.value }))}
              className="admin-input"
              placeholder="Download Resume"
            />
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Remove Resume PDF"
        message="Are you sure you want to remove the resume PDF? The download button will be hidden from public view."
        confirmLabel="Remove PDF"
        onConfirm={handleDeletePDF}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </div>
  )
}
