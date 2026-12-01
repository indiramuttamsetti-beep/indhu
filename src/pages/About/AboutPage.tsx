import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, Code2, Target, Sparkles } from 'lucide-react'
import { getSkills, getEducation, getAboutData } from '../../services/firebase/firestore'
import type { Skill, Education, AboutData } from '../../types'
import SectionHeader from '../../components/ui/SectionHeader'
import { CardSkeleton } from '../../components/ui/Skeleton'

const DEFAULT_SKILLS: Skill[] = [
  { id: '1', name: 'HTML5', icon: '🌐', category: 'Frontend', description: 'Semantic markup and structure', order: 1 },
  { id: '2', name: 'CSS3', icon: '🎨', category: 'Frontend', description: 'Styling and responsive design', order: 2 },
  { id: '3', name: 'JavaScript', icon: '⚡', category: 'Frontend', description: 'Dynamic web interactions', order: 3 },
  { id: '4', name: 'Python', icon: '🐍', category: 'Programming', description: 'General-purpose programming', order: 4 },
  { id: '5', name: 'Java', icon: '☕', category: 'Programming', description: 'Object-oriented programming', order: 5 },
]

const DEFAULT_EDUCATION: Education[] = [
  {
    id: 'default-cse',
    degree: '',
    branch: 'Computer Science and Engineering (CSE)',
    college: '',
    university: '',
    academicYear: '',
    cgpa: '',
    description: '',
    order: 0,
  },
]

const DEFAULT_ABOUT: AboutData = {
  headline: "Hi, I'm Muttamsetti Indira",
  subtitle: 'A Computer Science and Engineering student with a passion for front-end development and a drive to create clean, responsive, and user-friendly web experiences.',
  storyTitle: 'Learning Journey',
  storyParagraphs: [
    "I'm Muttamsetti Indira, a Computer Science and Engineering student aspiring to become a Front-End Developer. My journey into web development began with an interest in how interactive web interfaces are built.",
    'Starting with HTML5 and CSS3, I built my foundation in web structure and styling, then expanded into JavaScript for dynamic behavior alongside Python and Java for core programming problem-solving.',
    "I'm constantly practicing, exploring new technologies, and turning ideas into practical digital solutions.",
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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function AboutPage() {
  const [about, setAbout] = useState<AboutData>(DEFAULT_ABOUT)
  const [skills, setSkills] = useState<Skill[]>([])
  const [education, setEducation] = useState<Education[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'About | Indira Portfolio'
    Promise.all([getSkills(), getEducation(), getAboutData()]).then(([s, e, a]) => {
      setSkills(s)
      setEducation(e)
      if (a) setAbout({ ...DEFAULT_ABOUT, ...a })
    }).finally(() => setLoading(false))
  }, [])

  const displaySkills = skills.length > 0 ? skills : DEFAULT_SKILLS
  const displayEducation = education.length > 0 ? education : DEFAULT_EDUCATION

  const grouped = displaySkills.reduce<Record<string, Skill[]>>((acc, s) => {
    const cat = s.category || 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(s)
    return acc
  }, {})

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="badge bg-primary-50 text-primary-600 uppercase tracking-wider text-xs mb-4 inline-flex">About Me</span>
          <h1 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
            {about.headline}
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            {about.subtitle}
          </p>
        </motion.div>

        {/* Introduction + Career Objective */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                <Sparkles size={20} className="text-primary-600" />
              </div>
              <h2 className="text-xl font-bold text-navy-900">{about.storyTitle}</h2>
            </div>
            <div className="space-y-4 text-slate-500 leading-relaxed">
              {about.storyParagraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card p-8"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target size={20} className="text-purple-600" />
              </div>
              <h2 className="text-xl font-bold text-navy-900">{about.careerObjectiveTitle}</h2>
            </div>
            <p className="text-slate-500 leading-relaxed mb-6">
              {about.careerObjective}
            </p>
            <div className="space-y-3">
              {about.objectivePoints.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <span className="text-slate-500 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Education */}
        <section className="mb-20">
          <SectionHeader
            badge="Education"
            title="Academic"
            titleHighlight="Background"
            subtitle="My educational background in Computer Science and Engineering."
          />

          <div className="mt-10 max-w-3xl mx-auto">
            {loading ? (
              <CardSkeleton />
            ) : (
              <div className="space-y-6">
                {displayEducation.map((edu, i) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="card p-6 flex gap-6"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                        <GraduationCap size={22} className="text-primary-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          {edu.degree && <h3 className="font-bold text-navy-900 text-lg">{edu.degree}</h3>}
                          {edu.branch && (
                            <p className={`${edu.degree ? 'text-primary-600 font-medium' : 'font-bold text-navy-900 text-lg'}`}>
                              {edu.branch}
                            </p>
                          )}
                        </div>
                        {edu.academicYear && (
                          <span className="badge bg-slate-100 text-slate-600">{edu.academicYear}</span>
                        )}
                      </div>
                      {edu.college && <p className="text-slate-600 mt-1">{edu.college}</p>}
                      {edu.university && <p className="text-slate-400 text-sm">{edu.university}</p>}
                      {edu.cgpa && <p className="text-sm font-medium text-green-600 mt-2">CGPA: {edu.cgpa}</p>}
                      {edu.description && <p className="text-slate-500 text-sm mt-3">{edu.description}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-20">
          <SectionHeader
            badge="Skills"
            title="Technical"
            titleHighlight="Expertise"
            subtitle="Core technologies and programming languages I work with."
          />

          <div className="mt-10 space-y-10">
            {Object.entries(grouped).map(([category, categorySkills]) => (
              <div key={category}>
                <div className="flex items-center gap-3 mb-5">
                  <Code2 size={20} className="text-primary-600" />
                  <h3 className="font-bold text-navy-900 text-lg">{category}</h3>
                </div>
                <motion.div
                  variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                  {categorySkills.map(skill => (
                    <motion.div key={skill.id} variants={fadeUp} className="card-hover text-center p-5">
                      <div className="text-3xl mb-2">{skill.icon || '💻'}</div>
                      <p className="font-semibold text-slate-800 text-sm">{skill.name}</p>
                      {skill.description && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{skill.description}</p>}
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        {/* Strengths */}
        {about.strengths.length > 0 && (
          <section>
            <SectionHeader
              badge="Strengths"
              title="Personal"
              titleHighlight="Qualities"
            />
            <motion.div
              variants={{ show: { transition: { staggerChildren: 0.1 } } }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10"
            >
              {about.strengths.map(item => (
                <motion.div key={item.id} variants={fadeUp} className="card p-6 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="font-bold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </section>
        )}
      </div>
    </div>
  )
}
