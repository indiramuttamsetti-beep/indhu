// All Firestore types
export interface Profile {
  id?: string
  heroGreeting: string
  fullName: string
  displayName: string
  professionalRole: string
  introduction: string
  profileImageUrl: string
  profileImagePublicId: string
  primaryCTA: string
  primaryCTALink?: string
  secondaryCTA: string
  secondaryCTALink?: string
  showSkillsPreview?: boolean
  showFeaturedProjects?: boolean
  showCertificatesPreview?: boolean
  showAboutPreview?: boolean
  showContactCTA?: boolean
  email: string
  github: string
  linkedin: string
  location: string
  updatedAt?: Date
}

export interface StrengthItem {
  id: string
  icon: string
  title: string
  description: string
}

export interface AboutData {
  id?: string
  headline: string
  subtitle: string
  storyTitle: string
  storyParagraphs: string[]
  careerObjectiveTitle: string
  careerObjective: string
  objectivePoints: string[]
  strengths: StrengthItem[]
  updatedAt?: Date
}

export interface Education {
  id: string
  degree: string
  branch: string
  college: string
  university: string
  academicYear: string
  cgpa: string
  description: string
  order: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Skill {
  id: string
  name: string
  category: string
  icon: string
  description: string
  order: number
  createdAt?: Date
}

export interface Project {
  id: string
  title: string
  description: string
  thumbnailUrl: string
  thumbnailPublicId: string
  technologies: string[]
  category: string
  githubUrl: string
  demoUrl: string
  featured: boolean
  order: number
  createdAt?: Date
  updatedAt?: Date
}

export interface Certificate {
  id: string
  title: string
  organization: string
  issueDate: string
  imageUrl: string
  imagePublicId: string
  pdfUrl: string
  description: string
  credentialId: string
  verificationUrl: string
  featured: boolean
  order: number
  createdAt?: Date
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  honeypot?: string
  createdAt?: Date
}

export interface ContactInfo {
  id?: string
  email: string
  phone: string
  location: string
  github: string
  linkedin: string
  twitter: string
  updatedAt?: Date
}

export interface ResumeData {
  id?: string
  pdfUrl: string
  pdfPublicId: string
  description: string
  downloadButtonText: string
  updatedAt?: Date
}

export interface SiteSettings {
  id?: string
  siteTitle: string
  logoInitials: string
  seoDescription: string
  footerText: string
  updatedAt?: Date
}
