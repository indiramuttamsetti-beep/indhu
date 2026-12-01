import { useState, useRef } from 'react'
import { Upload, X, Loader2, Image as ImageIcon } from 'lucide-react'
import { uploadToCloudinary, validateFile } from '../../services/cloudinary/upload'
import toast from 'react-hot-toast'

interface ImageUploadProps {
  currentUrl?: string
  onUpload: (url: string, publicId: string) => void
  folder?: string
  label?: string
  accept?: string
  maxSizeMB?: number
  allowPdf?: boolean
}

export default function ImageUpload({
  currentUrl,
  onUpload,
  folder = 'portfolio',
  label = 'Upload Image',
  accept = 'image/*',
  maxSizeMB = 5,
  allowPdf = false,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string>(currentUrl || '')
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const allowedTypes = allowPdf
    ? ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
    : ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

  const handleFile = async (file: File) => {
    const error = validateFile(file, { maxSizeMB, allowedTypes })
    if (error) { toast.error(error); return }

    setUploading(true)
    setProgress(0)
    try {
      const result = await uploadToCloudinary(file, folder, setProgress)
      setPreview(result.secure_url)
      onUpload(result.secure_url, result.public_id)
      toast.success('Uploaded successfully!')
    } catch (err) {
      toast.error('Upload failed. Please try again.')
    } finally {
      setUploading(false)
      setProgress(0)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div className="space-y-3">
      <label className="admin-label">{label}</label>

      {/* Preview */}
      {preview && !preview.endsWith('.pdf') && (
        <div className="relative inline-block">
          <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-xl border border-slate-200" />
          <button
            onClick={() => { setPreview(''); onUpload('', '') }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600"
          >
            <X size={12} />
          </button>
        </div>
      )}
      {preview && preview.endsWith('.pdf') && (
        <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg">
          ✓ PDF uploaded
          <button onClick={() => { setPreview(''); onUpload('', '') }} className="ml-auto text-red-500 hover:text-red-600">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Drop zone */}
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 ${
          dragging ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50'
        }`}
      >
        {uploading ? (
          <div className="space-y-2">
            <Loader2 size={24} className="mx-auto text-indigo-500 animate-spin" />
            <p className="text-sm text-slate-500">Uploading… {progress}%</p>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className="bg-indigo-500 h-1.5 rounded-full transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <Upload size={24} className="mx-auto text-slate-400" />
            <p className="text-sm font-medium text-slate-600">Click or drag & drop</p>
            <p className="text-xs text-slate-400">
              {allowPdf ? 'Images or PDF, ' : 'JPG, PNG, WebP, '} max {maxSizeMB}MB
            </p>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={allowPdf ? 'image/*,application/pdf' : accept}
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  )
}
