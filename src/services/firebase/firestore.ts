import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore'
import { db } from './config'
import type {
  Profile, AboutData, Education, Skill, Project, Certificate,
  ContactMessage, ContactInfo, ResumeData, SiteSettings
} from '../../types'

// ─── HELPER ───────────────────────────────────────────────────────────
function toDate(ts: unknown): Date | undefined {
  if (!ts) return undefined
  if (ts instanceof Timestamp) return ts.toDate()
  if (ts instanceof Date) return ts
  return undefined
}

function cleanData<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (k !== 'id' && v !== undefined) out[k] = v
  }
  return out
}

// ─── PROFILE ──────────────────────────────────────────────────────────
const PROFILE_DOC = 'profile/main'

export async function getProfile(): Promise<Profile | null> {
  try {
    const snap = await getDoc(doc(db, PROFILE_DOC))
    if (!snap.exists()) return null
    const d = snap.data()
    return { id: snap.id, ...d, updatedAt: toDate(d.updatedAt) } as Profile
  } catch {
    return null
  }
}

export async function saveProfile(data: Partial<Profile>): Promise<void> {
  await setDoc(doc(db, PROFILE_DOC), { ...cleanData(data), updatedAt: serverTimestamp() }, { merge: true })
}

// ─── ABOUT ────────────────────────────────────────────────────────────
const ABOUT_DOC = 'about/main'

export async function getAboutData(): Promise<AboutData | null> {
  try {
    const snap = await getDoc(doc(db, ABOUT_DOC))
    if (!snap.exists()) return null
    const d = snap.data()
    return { id: snap.id, ...d, updatedAt: toDate(d.updatedAt) } as AboutData
  } catch {
    return null
  }
}

export async function saveAboutData(data: Partial<AboutData>): Promise<void> {
  await setDoc(doc(db, ABOUT_DOC), { ...cleanData(data), updatedAt: serverTimestamp() }, { merge: true })
}

// ─── EDUCATION ────────────────────────────────────────────────────────
const EDU_COL = 'education'

export async function getEducation(): Promise<Education[]> {
  try {
    const snap = await getDocs(query(collection(db, EDU_COL), orderBy('order', 'asc')))
    return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: toDate(d.data().createdAt) } as Education))
  } catch {
    return []
  }
}

export async function addEducation(data: Omit<Education, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, EDU_COL), { ...data, createdAt: serverTimestamp() })
  return ref.id
}

export async function updateEducation(id: string, data: Partial<Education>): Promise<void> {
  await updateDoc(doc(db, EDU_COL, id), { ...data, updatedAt: serverTimestamp() })
}

export async function deleteEducation(id: string): Promise<void> {
  await deleteDoc(doc(db, EDU_COL, id))
}

// ─── SKILLS ───────────────────────────────────────────────────────────
const SKILL_COL = 'skills'

export async function getSkills(): Promise<Skill[]> {
  try {
    const snap = await getDocs(query(collection(db, SKILL_COL), orderBy('order', 'asc')))
    return snap.docs.map(d => ({ id: d.id, ...d.data() } as Skill))
  } catch {
    return []
  }
}

export async function addSkill(data: Omit<Skill, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, SKILL_COL), { ...data, createdAt: serverTimestamp() })
  return ref.id
}

export async function updateSkill(id: string, data: Partial<Skill>): Promise<void> {
  await updateDoc(doc(db, SKILL_COL, id), data)
}

export async function deleteSkill(id: string): Promise<void> {
  await deleteDoc(doc(db, SKILL_COL, id))
}

// ─── PROJECTS ─────────────────────────────────────────────────────────
const PROJ_COL = 'projects'

export async function getProjects(): Promise<Project[]> {
  try {
    const snap = await getDocs(query(collection(db, PROJ_COL), orderBy('order', 'asc')))
    return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: toDate(d.data().createdAt) } as Project))
  } catch {
    return []
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  // Filter client-side after ordering to avoid requiring a composite Firestore index
  const all = await getProjects()
  return all.filter(p => p.featured)
}

export async function addProject(data: Omit<Project, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, PROJ_COL), { ...data, createdAt: serverTimestamp() })
  return ref.id
}

export async function updateProject(id: string, data: Partial<Project>): Promise<void> {
  await updateDoc(doc(db, PROJ_COL, id), { ...data, updatedAt: serverTimestamp() })
}

export async function deleteProject(id: string): Promise<void> {
  await deleteDoc(doc(db, PROJ_COL, id))
}

// ─── CERTIFICATES ─────────────────────────────────────────────────────
const CERT_COL = 'certificates'

export async function getCertificates(): Promise<Certificate[]> {
  try {
    const snap = await getDocs(query(collection(db, CERT_COL), orderBy('order', 'asc')))
    return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: toDate(d.data().createdAt) } as Certificate))
  } catch {
    return []
  }
}

export async function addCertificate(data: Omit<Certificate, 'id'>): Promise<string> {
  const ref = await addDoc(collection(db, CERT_COL), { ...data, createdAt: serverTimestamp() })
  return ref.id
}

export async function updateCertificate(id: string, data: Partial<Certificate>): Promise<void> {
  await updateDoc(doc(db, CERT_COL, id), { ...data, updatedAt: serverTimestamp() })
}

export async function deleteCertificate(id: string): Promise<void> {
  await deleteDoc(doc(db, CERT_COL, id))
}

// ─── CONTACT MESSAGES ─────────────────────────────────────────────────
const MSG_COL = 'contactMessages'

export async function getContactMessages(): Promise<ContactMessage[]> {
  try {
    const snap = await getDocs(query(collection(db, MSG_COL), orderBy('createdAt', 'desc')))
    return snap.docs.map(d => ({ id: d.id, ...d.data(), createdAt: toDate(d.data().createdAt) } as ContactMessage))
  } catch {
    return []
  }
}

export async function addContactMessage(data: Omit<ContactMessage, 'id' | 'read'>): Promise<string> {
  const ref = await addDoc(collection(db, MSG_COL), { ...data, read: false, createdAt: serverTimestamp() })
  return ref.id
}

export async function markMessageRead(id: string, read: boolean): Promise<void> {
  await updateDoc(doc(db, MSG_COL, id), { read })
}

export async function deleteMessage(id: string): Promise<void> {
  await deleteDoc(doc(db, MSG_COL, id))
}

// ─── CONTACT INFO ─────────────────────────────────────────────────────
const CONTACT_DOC = 'contactInfo/main'

export async function getContactInfo(): Promise<ContactInfo | null> {
  try {
    const snap = await getDoc(doc(db, CONTACT_DOC))
    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() } as ContactInfo
  } catch {
    return null
  }
}

export async function saveContactInfo(data: Partial<ContactInfo>): Promise<void> {
  await setDoc(doc(db, CONTACT_DOC), { ...cleanData(data), updatedAt: serverTimestamp() }, { merge: true })
}

// ─── RESUME ───────────────────────────────────────────────────────────
const RESUME_DOC = 'resume/main'

export async function getResume(): Promise<ResumeData | null> {
  try {
    const snap = await getDoc(doc(db, RESUME_DOC))
    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() } as ResumeData
  } catch {
    return null
  }
}

export async function saveResume(data: Partial<ResumeData>): Promise<void> {
  await setDoc(doc(db, RESUME_DOC), { ...cleanData(data), updatedAt: serverTimestamp() }, { merge: true })
}

// ─── SITE SETTINGS ────────────────────────────────────────────────────
const SETTINGS_DOC = 'siteSettings/main'

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const snap = await getDoc(doc(db, SETTINGS_DOC))
    if (!snap.exists()) return null
    return { id: snap.id, ...snap.data() } as SiteSettings
  } catch {
    return null
  }
}

export async function saveSiteSettings(data: Partial<SiteSettings>): Promise<void> {
  await setDoc(doc(db, SETTINGS_DOC), { ...cleanData(data), updatedAt: serverTimestamp() }, { merge: true })
}

// ─── ADMIN ALLOWLIST ──────────────────────────────────────────────────
export async function isAdminAllowed(email: string): Promise<boolean> {
  const snap = await getDoc(doc(db, 'adminAllowlist', email))
  return snap.exists()
}
