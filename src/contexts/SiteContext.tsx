import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { getProfile, getSiteSettings, getContactInfo, getResume } from '../services/firebase/firestore'
import type { Profile, SiteSettings, ContactInfo, ResumeData } from '../types'

interface SiteContextType {
  profile: Profile | null
  siteSettings: SiteSettings | null
  contactInfo: ContactInfo | null
  resume: ResumeData | null
  refreshSite: () => Promise<void>
}

const SiteContext = createContext<SiteContextType>({
  profile: null,
  siteSettings: null,
  contactInfo: null,
  resume: null,
  refreshSite: async () => {},
})

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null)
  const [contactInfo, setContactInfo] = useState<ContactInfo | null>(null)
  const [resume, setResume] = useState<ResumeData | null>(null)

  const refreshSite = useCallback(async () => {
    const [p, s, c, r] = await Promise.all([
      getProfile(),
      getSiteSettings(),
      getContactInfo(),
      getResume(),
    ])
    setProfile(p)
    setSiteSettings(s)
    setContactInfo(c)
    setResume(r)

    if (s?.seoDescription) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) meta.setAttribute('content', s.seoDescription)
    }
  }, [])

  useEffect(() => {
    refreshSite()
  }, [refreshSite])

  return (
    <SiteContext.Provider value={{ profile, siteSettings, contactInfo, resume, refreshSite }}>
      {children}
    </SiteContext.Provider>
  )
}

export function useSite() {
  return useContext(SiteContext)
}
