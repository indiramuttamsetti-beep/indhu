import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, ExternalLink, Github, Star } from 'lucide-react'
import { getProfile, getSkills, getFeaturedProjects, getCertificates } from '../../services/firebase/firestore'
import { useSite } from '../../contexts/SiteContext'
import type { Profile, Skill, Project, Certificate } from '../../types'
import { CardSkeleton } from '../../components/ui/Skeleton'
import SectionHeader from '../../components/ui/SectionHeader'

const SKILL_ICONS: Record<string, string> = {
  HTML5: '🌐', CSS3: '🎨', JavaScript: '⚡', Python: '🐍', Java: '☕',
  React: '⚛️', TypeScript: '🔷', 'Node.js': '🟢',
}

const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    id: 'default-nxtwave', title: 'NxtWave Certification', organization: 'NxtWave',
    issueDate: '', imageUrl: '', imagePublicId: '', pdfUrl: '', description: '',
    credentialId: '', verificationUrl: '', featured: true, order: 1,
  },
  {
    id: 'default-python', title: 'Python Certification', organization: 'Python Certification',
    issueDate: '', imageUrl: '', imagePublicId: '', pdfUrl: '', description: '',
    credentialId: '', verificationUrl: '', featured: true, order: 2,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
}

export default function HomePage() {
  const { siteSettings } = useSite()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [skills, setSkills] = useState<Skill[]>([])
  const [projects, setProjects] = useState<Project[]>([])
  const [certificates, setCertificates] = useState<Certificate[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = siteSettings?.siteTitle || 'Indira | Front-End Developer Portfolio'
    Promise.all([
      getProfile(),
      getSkills(),
      getFeaturedProjects(),
      getCertificates(),
    ]).then(([p, s, pr, c]) => {
      setProfile(p)
      setSkills(s.slice(0, 6))
      setProjects(pr.slice(0, 3))
      setCertificates(c.slice(0, 3))
    }).finally(() => setLoading(false))
  }, [siteSettings?.siteTitle])

  const defaultProfile: Partial<Profile> = {
    heroGreeting: "HELLO, I'M",
    fullName: 'Muttamsetti Indira',
    professionalRole: 'Aspiring Front-End Developer',
    introduction: "I'm a Computer Science and Engineering student passionate about building clean, responsive, and user-friendly web experiences. I enjoy learning new technologies and turning ideas into practical digital solutions.",
    primaryCTA: 'Explore My Projects',
    primaryCTALink: '/projects',
    secondaryCTA: 'Download Resume',
    secondaryCTALink: '/resume',
  }

  const p = { ...defaultProfile, ...profile }
  const displayCerts = certificates.length > 0 ? certificates : DEFAULT_CERTIFICATES

  return (
    <div className="pt-16">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-80 h-80 bg-primary-100 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-20 left-10 w-64 h-64 bg-purple-100 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="order-2 lg:order-1"
            >
              <motion.p variants={fadeUp} className="text-primary-600 font-semibold text-sm tracking-[0.2em] uppercase mb-4">
                {p.heroGreeting}
              </motion.p>

              <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl lg:text-7xl font-bold text-navy-900 leading-tight mb-4">
                {p.fullName?.split(' ')[0]}{' '}
                <span className="gradient-text">{p.fullName?.split(' ').slice(1).join(' ')}</span>
              </motion.h1>

              <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
                <div className="h-px flex-1 max-w-[60px] bg-primary-300" />
                <p className="text-xl text-slate-600 font-medium">{p.professionalRole}</p>
              </motion.div>

              <motion.p variants={fadeUp} className="text-slate-500 text-lg leading-relaxed mb-8 max-w-lg">
                {p.introduction}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Link to={p.primaryCTALink || '/projects'} className="btn-primary">
                  <ArrowRight size={18} /> {p.primaryCTA || 'Explore My Projects'}
                </Link>
                <Link to={p.secondaryCTALink || '/resume'} className="btn-secondary">
                  <Download size={18} /> {p.secondaryCTA || 'Download Resume'}
                </Link>
                <Link to="/contact" className="btn-ghost">
                  <Mail size={18} /> Contact Me
                </Link>
              </motion.div>

              {/* Social links */}
              <motion.div variants={fadeUp} className="flex items-center gap-4 mt-8">
                <span className="text-sm text-slate-400">Find me on</span>
                <a href={profile?.github || 'https://github.com'} target="_blank" rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                  <Github size={20} />
                </a>
                <a href={profile?.linkedin || 'https://linkedin.com'} target="_blank" rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg text-slate-500 hover:text-primary-600 hover:bg-primary-50 transition-colors">
                  <ExternalLink size={20} />
                </a>
              </motion.div>
            </motion.div>

            {/* Right — Profile image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative">
                <div className="w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-gradient-to-br from-primary-100 to-purple-100">
                  {profile?.profileImageUrl ? (
                    <img
                      src={profile.profileImageUrl}
                      alt={p.fullName || 'Muttamsetti Indira'}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                      <div className="w-24 h-24 bg-primary-200 rounded-full flex items-center justify-center">
                        <span className="text-4xl font-bold text-primary-600">{siteSettings?.logoInitials || 'MI'}</span>
                      </div>
                      <p className="text-slate-500 text-sm font-medium">{p.fullName}</p>
                    </div>
                  )}
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold text-slate-700">Open to Opportunities</span>
                </div>
                <div className="absolute -top-4 -right-4 bg-primary-600 text-white rounded-2xl shadow-lg px-4 py-2">
                  <span className="text-sm font-semibold">CSE Student</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SKILLS PREVIEW ───────────────────────────────────────────── */}
      {p.showSkillsPreview !== false && <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Expertise"
            title="Technical"
            titleHighlight="Skills"
            subtitle="Technologies and programming languages I work with to build clean web experiences."
          />

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-12"
          >
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <CardSkeleton key={i} />)
              : (skills.length > 0 ? skills : [
                  { id: '1', name: 'HTML5', icon: '🌐', category: 'Frontend', description: '', order: 1 },
                  { id: '2', name: 'CSS3', icon: '🎨', category: 'Frontend', description: '', order: 2 },
                  { id: '3', name: 'JavaScript', icon: '⚡', category: 'Frontend', description: '', order: 3 },
                  { id: '4', name: 'Python', icon: '🐍', category: 'Programming', description: '', order: 4 },
                  { id: '5', name: 'Java', icon: '☕', category: 'Programming', description: '', order: 5 },
                ] as Skill[]).map((skill) => (
                <motion.div key={skill.id} variants={fadeUp} className="card-hover text-center p-5 group">
                  <div className="text-4xl mb-3">{skill.icon || SKILL_ICONS[skill.name] || '💻'}</div>
                  <p className="font-semibold text-slate-800 text-sm">{skill.name}</p>
                  <p className="text-xs text-slate-400 mt-1">{skill.category}</p>
                </motion.div>
              ))}
          </motion.div>

          <div className="text-center mt-8">
            <Link to="/about" className="btn-ghost text-primary-600">
              View All Skills <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>}

      {/* ── FEATURED PROJECTS ────────────────────────────────────────── */}
      {p.showFeaturedProjects !== false && <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              badge="Portfolio"
              title="Featured"
              titleHighlight="Projects"
              subtitle="Selected work showcasing my skills and passion."
              centered={false}
            />
            <Link to="/projects" className="btn-secondary whitespace-nowrap self-start sm:self-auto">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl">
              <div className="text-5xl mb-4">🚀</div>
              <h3 className="font-semibold text-slate-700 text-lg">Projects are currently being updated.</h3>
              <p className="text-slate-400 mt-2 text-sm">Check back soon to explore new projects.</p>
            </div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-6"
            >
              {projects.map(project => (
                <motion.div key={project.id} variants={fadeUp} className="card-hover group overflow-hidden p-0">
                  <div className="h-48 bg-gradient-to-br from-primary-100 to-purple-100 overflow-hidden">
                    {project.thumbnailUrl ? (
                      <img src={project.thumbnailUrl} alt={project.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-5xl opacity-30">💻</span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="badge bg-primary-50 text-primary-600">{project.category}</span>
                      {project.featured && <Star size={14} className="text-amber-500" fill="currentColor" />}
                    </div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">{project.title}</h3>
                    <p className="text-slate-500 text-sm line-clamp-2 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies?.slice(0, 3).map(t => (
                        <span key={t} className="badge bg-slate-100 text-slate-600">{t}</span>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost text-xs px-3 py-1.5">
                          <Github size={14} /> GitHub
                        </a>
                      )}
                      {project.demoUrl && (
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost text-xs px-3 py-1.5">
                          <ExternalLink size={14} /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>}

      {/* ── CERTIFICATES PREVIEW ─────────────────────────────────────── */}
      {p.showCertificatesPreview !== false && <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <SectionHeader
              badge="Achievements"
              title="Certificates &"
              titleHighlight="Credentials"
              centered={false}
            />
            <Link to="/certificates" className="btn-secondary whitespace-nowrap self-start sm:self-auto">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2].map(i => <CardSkeleton key={i} />)}
            </div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid md:grid-cols-3 gap-6"
            >
              {displayCerts.map(cert => (
                <motion.div key={cert.id} variants={fadeUp} className="card-hover flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm mb-1">{cert.title}</h3>
                    {cert.organization && cert.organization !== cert.title && (
                      <p className="text-xs text-primary-600 font-medium">{cert.organization}</p>
                    )}
                    {cert.issueDate && <p className="text-xs text-slate-400 mt-1">{cert.issueDate}</p>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>}

      {/* ── ABOUT PREVIEW ─────────────────────────────────────────────── */}
      {p.showAboutPreview !== false && <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge bg-primary-50 text-primary-600 uppercase tracking-wider text-xs mb-4 inline-flex">About Me</span>
              <h2 className="section-title mb-4">
                Passionate about <span className="gradient-text">Web Development</span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-6">
                I'm Muttamsetti Indira, a Computer Science and Engineering student with a deep interest in front-end development. I believe in the power of clean code and thoughtful design to create meaningful digital experiences.
              </p>
              <p className="text-slate-500 leading-relaxed mb-8">
                My journey in technology started with HTML5 & CSS3, and I've grown my skills to include JavaScript, Python, and Java. I'm constantly learning and looking for opportunities to apply my knowledge in real-world projects.
              </p>
              <Link to="/about" className="btn-primary">
                View More <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: '🎯', title: 'Goal-Oriented', desc: 'Focused on building practical, user-centric solutions.' },
                { icon: '📚', title: 'Always Learning', desc: 'Continuously expanding my technical knowledge.' },
                { icon: '💻', title: 'Clean Code', desc: 'Committed to writing maintainable, readable code.' },
                { icon: '🤝', title: 'Team Player', desc: 'Enjoy collaborating and sharing knowledge.' },
              ].map(item => (
                <div key={item.title} className="card p-5">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>}

      {/* ── CONTACT CTA ───────────────────────────────────────────────── */}
      {p.showContactCTA !== false && <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-600 to-purple-700 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Let's Work Together</h2>
              <p className="text-primary-100 text-lg mb-8 max-w-lg mx-auto">
                I'm open to internship opportunities, collaborative projects, and meaningful connections with recruiters and developers.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/contact" className="bg-white text-primary-700 font-semibold px-8 py-3 rounded-xl hover:bg-primary-50 transition-colors shadow-lg">
                  Get In Touch
                </Link>
                <a href={`mailto:${profile?.email || 'contact@indiramuttamsetti.dev'}`}
                  className="border-2 border-white/40 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
                  Send Email
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>}
    </div>
  )
}
