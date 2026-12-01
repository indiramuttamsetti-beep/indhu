import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, Printer, FileText } from 'lucide-react'
import { getResume, getProfile, getSkills, getEducation, getCertificates, getProjects } from '../../services/firebase/firestore'
import type { ResumeData, Profile, Skill, Education, Certificate, Project } from '../../types'
import SectionHeader from '../../components/ui/SectionHeader'

export default function ResumePage() {
  const [resume, setResume] = useState<ResumeData | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [skills, setSkills] = useState<Skill[]>([])
  const [education, setEducation] = useState<Education[]>([])
  const [certs, setCerts] = useState<Certificate[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'Resume | Indira Portfolio'
    Promise.all([getResume(), getProfile(), getSkills(), getEducation(), getCertificates(), getProjects()])
      .then(([r, p, s, e, c, pr]) => {
        setResume(r); setProfile(p); setSkills(s); setEducation(e); setCerts(c); setProjects(pr)
      }).finally(() => setLoading(false))
  }, [])

  const handlePrint = () => window.print()

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10 print:hidden">
          <SectionHeader
            badge="Resume"
            title="My"
            titleHighlight="Resume"
            subtitle={resume?.description || 'Professional summary and qualifications.'}
          />

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            {resume?.pdfUrl ? (
              <>
                <a href={resume.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Eye size={18} /> View Full Resume
                </a>
                <a href={resume.pdfUrl} download className="btn-secondary">
                  <Download size={18} /> {resume.downloadButtonText || 'Download PDF'}
                </a>
              </>
            ) : !loading ? (
              <div className="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <FileText size={16} /> Resume is being updated.
              </div>
            ) : null}
            <button onClick={handlePrint} className="btn-ghost">
              <Printer size={18} /> Print Resume
            </button>
          </div>
        </motion.div>

        {/* Resume preview card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card p-8 md:p-12 print:shadow-none print:border-0"
        >
          {/* Header */}
          <div className="text-center border-b border-slate-100 pb-8 mb-8">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              {profile?.profileImageUrl ? (
                <img src={profile.profileImageUrl} alt={profile.fullName || 'Muttamsetti Indira'} className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="text-2xl font-bold text-primary-600">MI</span>
              )}
            </div>
            <h1 className="text-3xl font-bold text-navy-900">{profile?.fullName || 'Muttamsetti Indira'}</h1>
            <p className="text-primary-600 font-semibold mt-1">{profile?.professionalRole || 'Aspiring Front-End Developer'}</p>
            <div className="flex flex-wrap justify-center gap-4 mt-3 text-sm text-slate-500">
              <span>{profile?.email || 'contact@indiramuttamsetti.dev'}</span>
              {profile?.location && <span>• {profile.location}</span>}
              {profile?.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">• GitHub</a>
              )}
              {profile?.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">• LinkedIn</a>
              )}
            </div>
          </div>

          {/* Summary */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-navy-900 uppercase tracking-wide mb-3 flex items-center gap-2">
              <div className="h-0.5 w-6 bg-primary-600" /> Professional Summary
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {profile?.introduction || "I'm a Computer Science and Engineering student passionate about building clean, responsive, and user-friendly web experiences. I enjoy learning new technologies and turning ideas into practical digital solutions."}
            </p>
          </section>

          {/* Education */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-navy-900 uppercase tracking-wide mb-4 flex items-center gap-2">
              <div className="h-0.5 w-6 bg-primary-600" /> Education
            </h2>
            {education.length > 0 ? (
              <div className="space-y-4">
                {education.map(edu => (
                  <div key={edu.id} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <div>
                      <p className="font-semibold text-slate-800">
                        {[edu.degree, edu.branch].filter(Boolean).join(' — ')}
                      </p>
                      {(edu.college || edu.university) && (
                        <p className="text-slate-600 text-sm">
                          {[edu.college, edu.university].filter(Boolean).join(', ')}
                        </p>
                      )}
                    </div>
                    <div className="text-right flex-shrink-0">
                      {edu.academicYear && <p className="text-sm text-slate-500">{edu.academicYear}</p>}
                      {edu.cgpa && <p className="text-sm text-green-600 font-medium">CGPA: {edu.cgpa}</p>}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-semibold text-slate-800">Computer Science and Engineering (CSE)</p>
            )}
          </section>

          {/* Skills */}
          <section className="mb-8">
            <h2 className="text-lg font-bold text-navy-900 uppercase tracking-wide mb-4 flex items-center gap-2">
              <div className="h-0.5 w-6 bg-primary-600" /> Technical Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {(skills.length > 0 ? skills : [
                { id: '1', name: 'HTML5' }, { id: '2', name: 'CSS3' },
                { id: '3', name: 'JavaScript' }, { id: '4', name: 'Python' }, { id: '5', name: 'Java' },
              ]).map(s => (
                <span key={s.id} className="badge bg-primary-50 text-primary-700 text-sm px-3 py-1">{s.name}</span>
              ))}
            </div>
          </section>

          {/* Projects (only shown when projects exist in Firestore) */}
          {projects.length > 0 && (
            <section className="mb-8">
              <h2 className="text-lg font-bold text-navy-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                <div className="h-0.5 w-6 bg-primary-600" /> Projects
              </h2>
              <div className="space-y-4">
                {projects.map(proj => (
                  <div key={proj.id}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-slate-800 text-sm">{proj.title}</p>
                      <span className="text-xs text-slate-400">{proj.technologies?.join(', ')}</span>
                    </div>
                    {proj.description && <p className="text-slate-600 text-sm mt-1">{proj.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          <section>
            <h2 className="text-lg font-bold text-navy-900 uppercase tracking-wide mb-4 flex items-center gap-2">
              <div className="h-0.5 w-6 bg-primary-600" /> Certifications
            </h2>
            {certs.length > 0 ? (
              <div className="space-y-2">
                {certs.map(cert => (
                  <div key={cert.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-slate-800 text-sm">{cert.title}</p>
                      {cert.organization && cert.organization !== cert.title && (
                        <p className="text-slate-500 text-xs">{cert.organization}</p>
                      )}
                    </div>
                    {cert.issueDate && <span className="text-slate-400 text-xs flex-shrink-0">{cert.issueDate}</span>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2">
                <div>
                  <p className="font-medium text-slate-800 text-sm">NxtWave Certification</p>
                  <p className="text-slate-500 text-xs">NxtWave</p>
                </div>
                <div>
                  <p className="font-medium text-slate-800 text-sm">Python Certification</p>
                </div>
              </div>
            )}
          </section>
        </motion.div>
      </div>
    </div>
  )
}
