import { Routes, Route, Navigate } from 'react-router-dom'
import ScrollToTop from './components/common/ScrollToTop'
import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'
import HomePage from './pages/Home/HomePage'
import AboutPage from './pages/About/AboutPage'
import ProjectsPage from './pages/Projects/ProjectsPage'
import CertificatesPage from './pages/Certificates/CertificatesPage'
import ContactPage from './pages/Contact/ContactPage'
import ResumePage from './pages/Resume/ResumePage'
import AdminPage from './pages/Admin/AdminPage'
import DashboardHome from './pages/Admin/DashboardHome'
import ManageHome from './pages/Admin/ManageHome'
import ManageAbout from './pages/Admin/ManageAbout'
import ManageProjects from './pages/Admin/ManageProjects'
import ManageCertificates from './pages/Admin/ManageCertificates'
import ManageContact from './pages/Admin/ManageContact'
import ManageResume from './pages/Admin/ManageResume'
import SiteSettings from './pages/Admin/SiteSettings'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './routes/ProtectedRoute'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/resume" element={<ResumePage />} />
        </Route>

        {/* Admin Login */}
        <Route path="/admin" element={<AdminPage />} />

        {/* Protected Admin Dashboard Routes */}
        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/dashboard" element={<DashboardHome />} />
          <Route path="/admin/home" element={<ManageHome />} />
          <Route path="/admin/about" element={<ManageAbout />} />
          <Route path="/admin/projects" element={<ManageProjects />} />
          <Route path="/admin/certificates" element={<ManageCertificates />} />
          <Route path="/admin/contact" element={<ManageContact />} />
          <Route path="/admin/resume" element={<ManageResume />} />
          <Route path="/admin/settings" element={<SiteSettings />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
