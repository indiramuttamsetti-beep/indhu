import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Github, ExternalLink, Star, Eye, X, Calendar } from 'lucide-react'
import { getProjects } from '../../services/firebase/firestore'
import type { Project } from '../../types'
import SectionHeader from '../../components/ui/SectionHeader'
import { CardSkeleton } from '../../components/ui/Skeleton'

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [activeTech, setActiveTech] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    document.title = 'Projects | Indira Portfolio'
    getProjects().then(setProjects).finally(() => setLoading(false))
  }, [])

  const technologies = [
    'All',
    ...Array.from(new Set(projects.flatMap(p => p.technologies || []).filter(Boolean))),
  ]

  const filtered = projects.filter(p => {
    const q = search.toLowerCase()
    const matchesSearch =
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.category || '').toLowerCase().includes(q) ||
      (p.technologies || []).some(t => t.toLowerCase().includes(q))
    const matchesTech = activeTech === 'All' || (p.technologies || []).includes(activeTech)
    return matchesSearch && matchesTech
  })

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center mb-14">
          <SectionHeader
            badge="Portfolio"
            title="My"
            titleHighlight="Projects"
            subtitle="A collection of projects that demonstrate my skills and passion for development."
          />
        </motion.div>

        {/* Search and technology filter */}
        {projects.length > 0 && (
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects, technologies..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {technologies.map(tech => (
                <button
                  key={tech}
                  onClick={() => setActiveTech(tech)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeTech === tech ? 'bg-primary-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 bg-slate-50 rounded-2xl">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">
              {projects.length === 0 ? 'Projects are currently being updated.' : 'No matches found'}
            </h3>
            <p className="text-slate-400">
              {projects.length === 0
                ? 'Projects are currently being updated. Check back soon.'
                : 'Try a different search term or technology filter.'}
            </p>
          </div>
        ) : (
          <motion.div
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            initial="hidden"
            animate="show"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(project => (
              <motion.article key={project.id} variants={fadeUp} className="card-hover group overflow-hidden p-0 flex flex-col">
                <div
                  className="h-48 bg-gradient-to-br from-primary-100 to-purple-100 overflow-hidden relative cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {project.thumbnailUrl ? (
                    <img src={project.thumbnailUrl} alt={project.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl opacity-20">💻</span>
                    </div>
                  )}
                  {project.featured && (
                    <div className="absolute top-3 right-3 bg-amber-400 text-amber-900 px-2.5 py-0.5 rounded-lg text-xs font-bold flex items-center gap-1">
                      <Star size={11} fill="currentColor" /> Featured
                    </div>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="mb-2">
                    <span className="badge bg-primary-50 text-primary-600 text-xs">{project.category || 'Project'}</span>
                  </div>
                  <h2 className="font-bold text-navy-900 text-lg mb-2">{project.title}</h2>
                  <p className="text-slate-500 text-sm line-clamp-3 mb-4 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies?.map(t => (
                      <span key={t} className="badge bg-slate-100 text-slate-600 text-xs">{t}</span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-sm font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
                    >
                      <Eye size={15} /> Details
                    </button>
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-3 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors">
                        <Github size={15} /> GitHub
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2 px-3 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors">
                        <ExternalLink size={15} /> Live
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProject(null)} />
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-slate-100 shadow"
              >
                <X size={16} />
              </button>

              {selectedProject.thumbnailUrl && (
                <div className="h-64 overflow-hidden rounded-t-2xl bg-slate-100">
                  <img src={selectedProject.thumbnailUrl} alt={selectedProject.title} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="badge bg-primary-50 text-primary-600">{selectedProject.category || 'Project'}</span>
                  {selectedProject.featured && (
                    <span className="badge bg-amber-100 text-amber-800 flex items-center gap-1">
                      <Star size={11} fill="currentColor" /> Featured
                    </span>
                  )}
                  {selectedProject.createdAt && (
                    <span className="text-xs text-slate-400 flex items-center gap-1 ml-auto">
                      <Calendar size={12} /> {selectedProject.createdAt.toLocaleDateString()}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-bold text-navy-900 mb-3">{selectedProject.title}</h2>
                <p className="text-slate-600 leading-relaxed whitespace-pre-wrap mb-6">{selectedProject.description}</p>

                {selectedProject.technologies?.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technologies Used</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map(t => (
                        <span key={t} className="badge bg-slate-100 text-slate-700">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 justify-center">
                      <Github size={16} /> GitHub Repository
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1 justify-center">
                      <ExternalLink size={16} /> Live Demo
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
