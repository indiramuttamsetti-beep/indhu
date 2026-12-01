import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import AdminLoginForm from './AdminLoginForm'

export default function AdminPage() {
  const { user, isAdmin, loading, signOut } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-600 border-t-transparent" />
      </div>
    )
  }

  if (user && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />
  }

  if (user && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-md w-full text-center">
          <h1 className="text-xl font-bold text-slate-800 mb-2">Unauthorized Access</h1>
          <p className="text-sm text-slate-500 mb-6">
            Signed in as <span className="font-medium text-slate-700">{user.email}</span>, which is not authorized for admin access.
          </p>
          <button
            onClick={() => signOut()}
            className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
          >
            Sign Out & Switch Account
          </button>
        </div>
      </div>
    )
  }

  return <AdminLoginForm />
}
