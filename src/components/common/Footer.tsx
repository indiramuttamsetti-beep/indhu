import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react'
import { useSite } from '../../contexts/SiteContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/contact', label: 'Contact' },
  { to: '/resume', label: 'Resume' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const { siteSettings, profile, contactInfo } = useSite()

  const initials = siteSettings?.logoInitials || 'MI'
  const displayName = profile?.displayName || 'Indira'
  const fullName = profile?.fullName || 'Muttamsetti Indira'
  const role = profile?.professionalRole || 'Aspiring Front-End Developer'
  const email = contactInfo?.email || profile?.email || 'contact@indiramuttamsetti.dev'
  const github = contactInfo?.github || profile?.github || 'https://github.com/'
  const linkedin = contactInfo?.linkedin || profile?.linkedin || 'https://linkedin.com/'
  const footerText = siteSettings?.footerText ||
    `${role} & Computer Science and Engineering student passionate about building clean, responsive, and user-friendly web experiences.`

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-sm">{initials}</span>
              </div>
              <div>
                <span className="font-bold text-white text-lg block leading-none">{displayName}</span>
                <span className="text-xs text-primary-400">{role}</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {footerText}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-slate-400 hover:text-primary-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Connect</h3>
            <div className="space-y-3">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-primary-400 transition-colors"
              >
                <Mail size={16} />
                {email}
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-primary-400 transition-colors"
              >
                <Github size={16} />
                GitHub Profile
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-primary-400 transition-colors"
              >
                <Linkedin size={16} />
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 flex items-center gap-1.5">
            © {year} {fullName}. Made with <Heart size={13} className="text-red-400" fill="currentColor" />
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary-400 transition-colors group"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
