import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Download, Eye, Award, ZoomIn, ZoomOut } from 'lucide-react'
import { getCertificates } from '../../services/firebase/firestore'
import type { Certificate } from '../../types'
import SectionHeader from '../../components/ui/SectionHeader'
import { CardSkeleton } from '../../components/ui/Skeleton'

const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: 'default-nxtwave',
    title: 'NxtWave Certification',
    organization: 'NxtWave',
    issueDate: '',
    imageUrl: '',
    imagePublicId: '',
    pdfUrl: '',
    description: '',
    credentialId: '',
    verificationUrl: '',
    featured: true,
    order: 1,
  },
  {
    id: 'default-python',
    title: 'Python Certification',
    organization: 'Python Certification',
    issueDate: '',
    imageUrl: '',
    imagePublicId: '',
    pdfUrl: '',
    description: '',
    credentialId: '',
    verificationUrl: '',
    featured: true,
    order: 2,
  },
]

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<Certificate | null>(null)
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    document.title = 'Certificates | Indira Portfolio'
    getCertificates().then(setCertificates).finally(() => setLoading(false))
  }, [])

  const displayCerts = certificates.length > 0 ? certificates : DEFAULT_CERTIFICATES

  const handleClose = () => {
    setSelected(null)
    setZoomed(false)
  }

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <SectionHeader
            badge="Achievements"
            title="My"
            titleHighlight="Certificates"
            subtitle="Certifications and credentials earned during my learning journey."
          />
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2].map(i => <CardSkeleton key={i} />)}
          </div>
        ) : (
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayCerts.map(cert => (
              <motion.div
                key={cert.id}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                className="card-hover group cursor-pointer flex flex-col"
                onClick={() => { setSelected(cert); setZoomed(false) }}
              >
                {/* Certificate Image */}
                <div className="h-44 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl overflow-hidden mb-4 relative">
                  {cert.imageUrl ? (
                    <img src={cert.imageUrl} alt={cert.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                        <Award size={28} className="text-primary-600" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <Eye size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <h3 className="font-bold text-navy-900 text-base mb-1">{cert.title}</h3>
                {cert.organization && cert.organization !== cert.title && (
                  <p className="text-primary-600 text-sm font-medium mb-1">{cert.organization}</p>
                )}
                {cert.issueDate && <p className="text-slate-400 text-xs mb-3">{cert.issueDate}</p>}
                {cert.description && <p className="text-slate-500 text-sm line-clamp-2 mb-3">{cert.description}</p>}

                <div className="flex gap-2 mt-auto pt-4 border-t border-slate-100">
                  <button
                    onClick={e => { e.stopPropagation(); setSelected(cert); setZoomed(false) }}
                    className="flex-1 py-2 text-sm font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
                  >
                    View Certificate
                  </button>
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      onClick={e => e.stopPropagation()}
                      className="py-2 px-3 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Download size={14} /> PDF
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                {selected.imageUrl && (
                  <button
                    onClick={() => setZoomed(z => !z)}
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-100 shadow"
                  >
                    {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  </button>
                )}
                <button
                  onClick={handleClose}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-100 shadow"
                >
                  <X size={16} />
                </button>
              </div>

              {selected.imageUrl ? (
                <div className={`overflow-auto rounded-t-2xl bg-gradient-to-br from-indigo-50 to-purple-50 ${zoomed ? 'max-h-[65vh]' : 'h-72'}`}>
                  <img
                    src={selected.imageUrl}
                    alt={selected.title}
                    onClick={() => setZoomed(z => !z)}
                    className={`cursor-zoom-in transition-transform duration-300 mx-auto ${zoomed ? 'scale-125 origin-top cursor-zoom-out' : 'w-full h-full object-contain'}`}
                  />
                </div>
              ) : (
                <div className="h-44 rounded-t-2xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
                  <Award size={56} className="text-primary-400" />
                </div>
              )}

              <div className="p-6">
                <h2 className="text-2xl font-bold text-navy-900 mb-1">{selected.title}</h2>
                {selected.organization && selected.organization !== selected.title && (
                  <p className="text-primary-600 font-semibold mb-1">{selected.organization}</p>
                )}
                {selected.issueDate && <p className="text-slate-400 text-sm mb-4">{selected.issueDate}</p>}

                {selected.description && (
                  <p className="text-slate-600 mb-4 leading-relaxed">{selected.description}</p>
                )}

                {selected.credentialId && (
                  <div className="bg-slate-50 rounded-xl px-4 py-3 mb-4">
                    <p className="text-xs text-slate-400 font-medium">Credential ID</p>
                    <p className="text-slate-700 text-sm font-mono mt-0.5">{selected.credentialId}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  {selected.verificationUrl && (
                    <a href={selected.verificationUrl} target="_blank" rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-xl transition-colors">
                      <ExternalLink size={16} /> View Certificate
                    </a>
                  )}
                  {(selected.pdfUrl || selected.imageUrl) && (
                    <a href={selected.pdfUrl || selected.imageUrl} target="_blank" rel="noopener noreferrer" download
                      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors">
                      <Download size={16} /> Download Certificate
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
