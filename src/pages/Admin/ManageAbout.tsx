import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Save, X, Loader2, GraduationCap, Code2, Sparkles, Target, Award } from 'lucide-react'
import {
  getSkills, addSkill, updateSkill, deleteSkill,
  getEducation, addEducation, updateEducation, deleteEducation,
  getAboutData, saveAboutData,
} from '../../services/firebase/firestore'
import type { Skill, Education, AboutData, StrengthItem } from '../../types'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import toast from 'react-hot-toast'

const EMPTY_SKILL: Omit<Skill, 'id'> = { name: '', category: 'Frontend', icon: '', description: '', order: 0 }
const EMPTY_EDU: Omit<Education, 'id'> = { degree: '', branch: '', college: '', university: '', academicYear: '', cgpa: '', description: '', order: 0 }
const EMPTY_STRENGTH: Omit<StrengthItem, 'id'> = { icon: '💡', title: '', description: '' }

const DEFAULT_ABOUT: AboutData = {
  headline: "Hi, I'm Muttamsetti Indira",
  subtitle: 'A Computer Science and Engineering student with a passion for front-end development and a drive to create clean, responsive, and user-friendly web experiences.',
  storyTitle: 'Learning Journey',
  storyParagraphs: [
    "I'm Muttamsetti Indira, a Computer Science and Engineering student aspiring to become a Front-End Developer. My journey into web development began with an interest in how interactive web interfaces are built.",
    'Starting with HTML5 and CSS3, I built my foundation in web structure and styling, then expanded into JavaScript for dynamic behavior alongside Python and Java for core programming problem-solving.',
  ],
  careerObjectiveTitle: 'Career Objective & Interests',
  careerObjective: 'To grow as a Front-End Developer by contributing to clean, responsive, and accessible web applications while continuously expanding my engineering skills in a collaborative environment.',
  objectivePoints: [
    'Responsive front-end architecture and clean UI/UX',
    'Interactive web development with modern JavaScript',
    'Strong programming foundations in Python and Java',
    'Continuous learning and collaborative problem solving',
  ],
  strengths: [
    { id: '1', icon: '🧠', title: 'Quick Learner', description: 'Adapt quickly to new technologies and frameworks.' },
    { id: '2', icon: '🔍', title: 'Detail-Oriented', description: 'Careful attention to code quality and UI precision.' },
    { id: '3', icon: '🤝', title: 'Collaborative', description: 'Work effectively in team settings and discussions.' },
    { id: '4', icon: '💡', title: 'Problem Solver', description: 'Enjoy breaking down challenges into practical solutions.' },
  ],
}

export default function ManageAbout() {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT)
  const [skills, setSkills] = useState<Skill[]>([])
  const [education, setEducation] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)
  const [savingAbout, setSavingAbout] = useState(false)

  // Story paragraph add/edit
  const [newParagraph, setNewParagraph] = useState('')
  const [newPoint, setNewPoint] = useState('')

  // Strength form
  const [strengthForm, setStrengthForm] = useState<Omit<StrengthItem, 'id'>>(EMPTY_STRENGTH)
  const [editingStrengthId, setEditingStrengthId] = useState<string | null>(null)
  const [showStrengthForm, setShowStrengthForm] = useState(false)

  // Skill state
  const [skillForm, setSkillForm] = useState<Omit<Skill, 'id'>>(EMPTY_SKILL)
  const [editingSkill, setEditingSkill] = useState<string | null>(null)
  const [savingSkill, setSavingSkill] = useState(false)
  const [showSkillForm, setShowSkillForm] = useState(false)
  const [deleteSkillId, setDeleteSkillId] = useState<string | null>(null)

  // Education state
  const [eduForm, setEduForm] = useState<Omit<Education, 'id'>>(EMPTY_EDU)
  const [editingEdu, setEditingEdu] = useState<string | null>(null)
  const [savingEdu, setSavingEdu] = useState(false)
  const [showEduForm, setShowEduForm] = useState(false)
  const [deleteEduId, setDeleteEduId] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  const load = async () => {
    const [s, e, a] = await Promise.all([getSkills(), getEducation(), getAboutData()])
    setSkills(s)
    setEducation(e)
    if (a) setAbout({ ...DEFAULT_ABOUT, ...a })
  }

  useEffect(() => { load().finally(() => setLoading(false)) }, [])

  // ── ABOUT INTRO / OBJECTIVE / STRENGTHS ───────────────────────────
  const persistAbout = async (next: AboutData, message = 'About content saved!') => {
    setSavingAbout(true)
    try {
      await saveAboutData(next)
      setAbout(next)
      toast.success(message)
    } catch {
      toast.error('Failed to save about content.')
    } finally {
      setSavingAbout(false)
    }
  }

  const handleAddParagraph = () => {
    const text = newParagraph.trim()
    if (!text) return
    setAbout(p => ({ ...p, storyParagraphs: [...p.storyParagraphs, text] }))
    setNewParagraph('')
  }

  const handleUpdateParagraph = (idx: number, val: string) => {
    setAbout(p => ({
      ...p,
      storyParagraphs: p.storyParagraphs.map((item, i) => (i === idx ? val : item)),
    }))
  }

  const handleDeleteParagraph = (idx: number) => {
    setAbout(p => ({ ...p, storyParagraphs: p.storyParagraphs.filter((_, i) => i !== idx) }))
  }

  const handleAddPoint = () => {
    const text = newPoint.trim()
    if (!text) return
    setAbout(p => ({ ...p, objectivePoints: [...p.objectivePoints, text] }))
    setNewPoint('')
  }

  const handleUpdatePoint = (idx: number, val: string) => {
    setAbout(p => ({
      ...p,
      objectivePoints: p.objectivePoints.map((item, i) => (i === idx ? val : item)),
    }))
  }

  const handleDeletePoint = (idx: number) => {
    setAbout(p => ({ ...p, objectivePoints: p.objectivePoints.filter((_, i) => i !== idx) }))
  }

  const handleSaveStrength = async () => {
    if (!strengthForm.title.trim()) { toast.error('Strength title is required'); return }
    const updatedStrengths = editingStrengthId
      ? about.strengths.map(s => (s.id === editingStrengthId ? { ...strengthForm, id: editingStrengthId } : s))
      : [...about.strengths, { ...strengthForm, id: Date.now().toString() }]

    await persistAbout({ ...about, strengths: updatedStrengths }, editingStrengthId ? 'Strength updated!' : 'Strength added!')
    setStrengthForm(EMPTY_STRENGTH)
    setEditingStrengthId(null)
    setShowStrengthForm(false)
  }

  const handleDeleteStrength = async (id: string) => {
    const updated = about.strengths.filter(s => s.id !== id)
    await persistAbout({ ...about, strengths: updated }, 'Strength deleted!')
  }

  // ── SKILLS ────────────────────────────────────────────────────────
  const handleSaveSkill = async () => {
    if (!skillForm.name.trim()) { toast.error('Skill name is required'); return }
    setSavingSkill(true)
    try {
      if (editingSkill) {
        await updateSkill(editingSkill, skillForm)
        toast.success('Skill updated!')
      } else {
        await addSkill({ ...skillForm, order: skills.length })
        toast.success('Skill added!')
      }
      await load()
      setSkillForm(EMPTY_SKILL)
      setEditingSkill(null)
      setShowSkillForm(false)
    } catch { toast.error('Failed to save skill.') }
    finally { setSavingSkill(false) }
  }

  const handleEditSkill = (s: Skill) => {
    setSkillForm({ name: s.name, category: s.category, icon: s.icon, description: s.description, order: s.order })
    setEditingSkill(s.id)
    setShowSkillForm(true)
  }

  const handleDeleteSkill = async () => {
    if (!deleteSkillId) return
    setDeleting(true)
    try { await deleteSkill(deleteSkillId); await load(); toast.success('Skill deleted!') }
    catch { toast.error('Failed to delete.') }
    finally { setDeleting(false); setDeleteSkillId(null) }
  }

  // ── EDUCATION ─────────────────────────────────────────────────────
  const handleSaveEdu = async () => {
    if (!eduForm.degree.trim() && !eduForm.branch.trim()) { toast.error('Degree or branch is required'); return }
    setSavingEdu(true)
    try {
      if (editingEdu) {
        await updateEducation(editingEdu, eduForm)
        toast.success('Education updated!')
      } else {
        await addEducation({ ...eduForm, order: education.length })
        toast.success('Education added!')
      }
      await load()
      setEduForm(EMPTY_EDU)
      setEditingEdu(null)
      setShowEduForm(false)
    } catch { toast.error('Failed to save education.') }
    finally { setSavingEdu(false) }
  }

  const handleEditEdu = (e: Education) => {
    setEduForm({ degree: e.degree, branch: e.branch, college: e.college, university: e.university, academicYear: e.academicYear, cgpa: e.cgpa, description: e.description, order: e.order })
    setEditingEdu(e.id)
    setShowEduForm(true)
  }

  const handleDeleteEdu = async () => {
    if (!deleteEduId) return
    setDeleting(true)
    try { await deleteEducation(deleteEduId); await load(); toast.success('Education deleted!') }
    catch { toast.error('Failed to delete.') }
    finally { setDeleting(false); setDeleteEduId(null) }
  }

  if (loading) return <div className="space-y-4">{[1, 2, 3].map(i => <div key={i} className="h-16 bg-slate-100 rounded-xl animate-pulse" />)}</div>

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Manage About</h1>
          <p className="text-slate-500 text-sm mt-1">Add, edit, or delete your introduction, career objectives, strengths, education, and skills.</p>
        </div>
        <button onClick={() => persistAbout(about)} disabled={savingAbout}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
          {savingAbout ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />} Save About Intro & Objectives
        </button>
      </div>

      {/* ── INTRODUCTION & STORY ── */}
      <section className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-indigo-600" />
          <h2 className="font-bold text-slate-800 text-lg">About Introduction & Learning Journey</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="admin-label">About Headline</label>
            <input value={about.headline} onChange={e => setAbout(p => ({ ...p, headline: e.target.value }))} className="admin-input" />
          </div>
          <div>
            <label className="admin-label">Story Section Title</label>
            <input value={about.storyTitle} onChange={e => setAbout(p => ({ ...p, storyTitle: e.target.value }))} className="admin-input" />
          </div>
          <div className="sm:col-span-2">
            <label className="admin-label">About Subtitle</label>
            <textarea value={about.subtitle} onChange={e => setAbout(p => ({ ...p, subtitle: e.target.value }))} rows={2} className="admin-input resize-none" />
          </div>
        </div>

        <div className="space-y-3">
          <label className="admin-label">Story Paragraphs (Edit or Delete)</label>
          {about.storyParagraphs.map((para, idx) => (
            <div key={idx} className="flex gap-2 items-start">
              <textarea value={para} onChange={e => handleUpdateParagraph(idx, e.target.value)} rows={2} className="admin-input flex-1 resize-none" />
              <button onClick={() => handleDeleteParagraph(idx)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete paragraph">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <input value={newParagraph} onChange={e => setNewParagraph(e.target.value)} className="admin-input flex-1" placeholder="Add new story paragraph..." />
            <button onClick={handleAddParagraph} className="px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-semibold rounded-xl hover:bg-indigo-100 transition-colors flex items-center gap-1.5">
              <Plus size={15} /> Add
            </button>
          </div>
        </div>
      </section>

      {/* ── CAREER OBJECTIVE ── */}
      <section className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Target size={20} className="text-purple-600" />
          <h2 className="font-bold text-slate-800 text-lg">Career Objective & Programming Interests</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="admin-label">Objective Title</label>
            <input value={about.careerObjectiveTitle} onChange={e => setAbout(p => ({ ...p, careerObjectiveTitle: e.target.value }))} className="admin-input" />
          </div>
          <div className="sm:col-span-2">
            <label className="admin-label">Career Objective</label>
            <textarea value={about.careerObjective} onChange={e => setAbout(p => ({ ...p, careerObjective: e.target.value }))} rows={3} className="admin-input resize-none" />
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="admin-label">Focus / Interest Bullet Points</label>
          {about.objectivePoints.map((pt, idx) => (
            <div key={idx} className="flex gap-2 items-center">
              <input value={pt} onChange={e => handleUpdatePoint(idx, e.target.value)} className="admin-input flex-1" />
              <button onClick={() => handleDeletePoint(idx)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete point">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <div className="flex gap-2">
            <input value={newPoint} onChange={e => setNewPoint(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddPoint() } }} className="admin-input flex-1" placeholder="Add new interest / objective point..." />
            <button onClick={handleAddPoint} className="px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-semibold rounded-xl hover:bg-indigo-100 transition-colors flex items-center gap-1.5">
              <Plus size={15} /> Add
            </button>
          </div>
        </div>
      </section>

      {/* ── PERSONAL STRENGTHS ── */}
      <section className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Award size={20} className="text-indigo-600" />
            <h2 className="font-bold text-slate-800 text-lg">Personal Strengths</h2>
          </div>
          <button onClick={() => { setStrengthForm(EMPTY_STRENGTH); setEditingStrengthId(null); setShowStrengthForm(true) }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
            <Plus size={16} /> Add Strength
          </button>
        </div>

        {showStrengthForm && (
          <div className="bg-slate-50 rounded-xl p-5 mb-5 border border-slate-200">
            <h3 className="font-semibold text-slate-700 mb-4">{editingStrengthId ? 'Edit Strength' : 'Add Strength'}</h3>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="admin-label">Icon (Emoji)</label>
                <input value={strengthForm.icon} onChange={e => setStrengthForm(p => ({ ...p, icon: e.target.value }))} className="admin-input" placeholder="💡" />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Title *</label>
                <input value={strengthForm.title} onChange={e => setStrengthForm(p => ({ ...p, title: e.target.value }))} className="admin-input" placeholder="e.g. Problem Solver" />
              </div>
              <div className="sm:col-span-3">
                <label className="admin-label">Description</label>
                <input value={strengthForm.description} onChange={e => setStrengthForm(p => ({ ...p, description: e.target.value }))} className="admin-input" placeholder="Short description..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleSaveStrength} disabled={savingAbout}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
                <Save size={14} /> {editingStrengthId ? 'Update' : 'Add'} Strength
              </button>
              <button onClick={() => { setShowStrengthForm(false); setEditingStrengthId(null) }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {about.strengths.map(st => (
            <div key={st.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl">{st.icon || '✨'}</span>
                <div className="flex gap-1">
                  <button onClick={() => { setStrengthForm({ icon: st.icon, title: st.title, description: st.description }); setEditingStrengthId(st.id); setShowStrengthForm(true) }}
                    className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Pencil size={13} /></button>
                  <button onClick={() => handleDeleteStrength(st.id)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={13} /></button>
                </div>
              </div>
              <p className="font-semibold text-slate-800 text-sm">{st.title}</p>
              <p className="text-xs text-slate-500 mt-1">{st.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Code2 size={20} className="text-indigo-600" />
            <h2 className="font-bold text-slate-800 text-lg">Skills</h2>
          </div>
          <button onClick={() => { setSkillForm(EMPTY_SKILL); setEditingSkill(null); setShowSkillForm(true) }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
            <Plus size={16} /> Add Skill
          </button>
        </div>

        {showSkillForm && (
          <div className="bg-slate-50 rounded-xl p-5 mb-5 border border-slate-200">
            <h3 className="font-semibold text-slate-700 mb-4">{editingSkill ? 'Edit Skill' : 'Add Skill'}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="admin-label">Skill Name *</label>
                <input value={skillForm.name} onChange={e => setSkillForm(p => ({ ...p, name: e.target.value }))} className="admin-input" placeholder="e.g. JavaScript" />
              </div>
              <div>
                <label className="admin-label">Category</label>
                <select value={skillForm.category} onChange={e => setSkillForm(p => ({ ...p, category: e.target.value }))} className="admin-input">
                  <option>Frontend</option><option>Programming</option><option>Backend</option><option>Database</option><option>Tools</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="admin-label">Icon (Emoji)</label>
                <input value={skillForm.icon} onChange={e => setSkillForm(p => ({ ...p, icon: e.target.value }))} className="admin-input" placeholder="e.g. ⚡" />
              </div>
              <div>
                <label className="admin-label">Description</label>
                <input value={skillForm.description} onChange={e => setSkillForm(p => ({ ...p, description: e.target.value }))} className="admin-input" placeholder="Short description..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleSaveSkill} disabled={savingSkill}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
                {savingSkill ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} {editingSkill ? 'Update' : 'Add'} Skill
              </button>
              <button onClick={() => { setShowSkillForm(false); setEditingSkill(null) }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        {skills.length === 0 ? (
          <p className="text-center text-slate-400 py-8 text-sm">No custom skills in database yet. Add your first skill!</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {skills.map(skill => (
              <div key={skill.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-2xl">{skill.icon || '💻'}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{skill.name}</p>
                  <p className="text-xs text-slate-400">{skill.category}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEditSkill(skill)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                  <button onClick={() => setDeleteSkillId(skill.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── EDUCATION ── */}
      <section className="bg-white rounded-2xl border border-slate-100 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <GraduationCap size={20} className="text-indigo-600" />
            <h2 className="font-bold text-slate-800 text-lg">Education</h2>
          </div>
          <button onClick={() => { setEduForm(EMPTY_EDU); setEditingEdu(null); setShowEduForm(true) }}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors">
            <Plus size={16} /> Add Education
          </button>
        </div>

        {showEduForm && (
          <div className="bg-slate-50 rounded-xl p-5 mb-5 border border-slate-200">
            <h3 className="font-semibold text-slate-700 mb-4">{editingEdu ? 'Edit Education' : 'Add Education'}</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="admin-label">Degree</label>
                <input value={eduForm.degree} onChange={e => setEduForm(p => ({ ...p, degree: e.target.value }))} className="admin-input" placeholder="e.g. B.Tech" />
              </div>
              <div>
                <label className="admin-label">Branch *</label>
                <input value={eduForm.branch} onChange={e => setEduForm(p => ({ ...p, branch: e.target.value }))} className="admin-input" placeholder="Computer Science and Engineering" />
              </div>
              <div>
                <label className="admin-label">College</label>
                <input value={eduForm.college} onChange={e => setEduForm(p => ({ ...p, college: e.target.value }))} className="admin-input" placeholder="College name" />
              </div>
              <div>
                <label className="admin-label">University</label>
                <input value={eduForm.university} onChange={e => setEduForm(p => ({ ...p, university: e.target.value }))} className="admin-input" placeholder="University name" />
              </div>
              <div>
                <label className="admin-label">Academic Year</label>
                <input value={eduForm.academicYear} onChange={e => setEduForm(p => ({ ...p, academicYear: e.target.value }))} className="admin-input" placeholder="e.g. 2022–2026" />
              </div>
              <div>
                <label className="admin-label">CGPA</label>
                <input value={eduForm.cgpa} onChange={e => setEduForm(p => ({ ...p, cgpa: e.target.value }))} className="admin-input" placeholder="e.g. 8.5" />
              </div>
              <div className="sm:col-span-2">
                <label className="admin-label">Description</label>
                <textarea value={eduForm.description} onChange={e => setEduForm(p => ({ ...p, description: e.target.value }))} rows={2} className="admin-input resize-none" placeholder="Additional details..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleSaveEdu} disabled={savingEdu}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60">
                {savingEdu ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} {editingEdu ? 'Update' : 'Add'} Education
              </button>
              <button onClick={() => { setShowEduForm(false); setEditingEdu(null) }}
                className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 text-sm font-medium rounded-xl hover:bg-slate-200 transition-colors">
                <X size={14} /> Cancel
              </button>
            </div>
          </div>
        )}

        {education.length === 0 ? (
          <p className="text-center text-slate-400 py-8 text-sm">No custom education entries yet.</p>
        ) : (
          <div className="space-y-4">
            {education.map(edu => (
              <div key={edu.id} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={18} className="text-indigo-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800">{[edu.degree, edu.branch].filter(Boolean).join(' — ')}</p>
                  {edu.college && <p className="text-sm text-slate-500">{edu.college}</p>}
                  <div className="flex gap-3 text-xs text-slate-400 mt-1">
                    {edu.academicYear && <span>{edu.academicYear}</span>}
                    {edu.cgpa && <span>CGPA: {edu.cgpa}</span>}
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleEditEdu(edu)} className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"><Pencil size={14} /></button>
                  <button onClick={() => setDeleteEduId(edu.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Confirm Dialogs */}
      <ConfirmDialog
        isOpen={!!deleteSkillId}
        title="Delete Skill"
        message="Are you sure you want to delete this skill? This action cannot be undone."
        onConfirm={handleDeleteSkill}
        onCancel={() => setDeleteSkillId(null)}
        loading={deleting}
      />
      <ConfirmDialog
        isOpen={!!deleteEduId}
        title="Delete Education"
        message="Are you sure you want to delete this education entry?"
        onConfirm={handleDeleteEdu}
        onCancel={() => setDeleteEduId(null)}
        loading={deleting}
      />
    </div>
  )
}
