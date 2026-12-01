import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Send, Loader2 } from 'lucide-react'
import { addContactMessage, getContactInfo } from '../../services/firebase/firestore'
import type { ContactInfo } from '../../types'
import SectionHeader from '../../components/ui/SectionHeader'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [honey, setHoney] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = 'Contact | Indira Portfolio'
    getContactInfo().then(setContactInfo)
  }, [])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honey) return // Honeypot triggered

    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSubmitting(true)
    try {
      await addContactMessage({ ...form, honeypot: '' })
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      toast.success('Message sent successfully!')
    } catch {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const ci = contactInfo
  const info = [
    { icon: Mail, label: 'Email', value: ci?.email || 'contact@indiramuttamsetti.dev', href: `mailto:${ci?.email || 'contact@indiramuttamsetti.dev'}` },
    { icon: Github, label: 'GitHub', value: 'GitHub Profile', href: ci?.github || 'https://github.com' },
    { icon: Linkedin, label: 'LinkedIn', value: 'LinkedIn Profile', href: ci?.linkedin || 'https://linkedin.com' },
    ...(ci?.location ? [{ icon: MapPin, label: 'Location', value: ci.location, href: null }] : []),
  ]

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <SectionHeader
            badge="Contact"
            title="Get In"
            titleHighlight="Touch"
            subtitle="Have a question, opportunity, or just want to say hello? I'd love to hear from you."
          />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <h3 className="font-bold text-navy-900 text-lg mb-5">Contact Information</h3>
              <div className="space-y-5">
                {info.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-primary-600" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">{label}</p>
                      {href ? (
                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="text-slate-700 hover:text-primary-600 transition-colors text-sm font-medium">
                          {value}
                        </a>
                      ) : (
                        <p className="text-slate-700 text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6 bg-gradient-to-br from-primary-600 to-purple-700 text-white">
              <h3 className="font-bold text-lg mb-3">Open to Opportunities</h3>
              <p className="text-primary-100 text-sm leading-relaxed">
                I'm actively looking for internship opportunities, collaborative projects, and meaningful connections with recruiters and developers.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="card p-7">
              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={28} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Message Sent!</h3>
                  <p className="text-slate-500 mb-6">Thank you for reaching out. I'll get back to you soon.</p>
                  <button onClick={() => setSubmitted(false)} className="btn-secondary">Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 className="font-bold text-navy-900 text-lg mb-6">Send a Message</h3>

                  {/* Honeypot - visually hidden */}
                  <input
                    type="text"
                    name="website"
                    value={honey}
                    onChange={e => setHoney(e.target.value)}
                    className="absolute opacity-0 pointer-events-none w-0 h-0"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label className="label">Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" className={`input-field ${errors.name ? 'border-red-400' : ''}`} maxLength={100} />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label">Email Address *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={`input-field ${errors.email ? 'border-red-400' : ''}`} maxLength={150} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="mb-5">
                    <label className="label">Subject *</label>
                    <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" className={`input-field ${errors.subject ? 'border-red-400' : ''}`} maxLength={200} />
                    {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div className="mb-6">
                    <label className="label">Message *</label>
                    <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your message..." rows={5} className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`} maxLength={2000} />
                    <div className="flex justify-between mt-1">
                      {errors.message ? <p className="text-red-500 text-xs">{errors.message}</p> : <span />}
                      <span className="text-xs text-slate-400">{form.message.length}/2000</span>
                    </div>
                  </div>

                  <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                    {submitting ? <><Loader2 size={18} className="animate-spin" /> Sending...</> : <><Send size={18} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
