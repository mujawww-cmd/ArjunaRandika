import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { RefreshCw, CheckCircle, XCircle, Database } from 'lucide-react'

export default function DebugSession() {
  const [adminAccount, setAdminAccount] = useState(null)
  const [adminSession, setAdminSession] = useState(null)
  const navigate = useNavigate()

  const loadData = () => {
    const account = localStorage.getItem('adminAccount')
    const session = localStorage.getItem('adminSession')
    
    setAdminAccount(account ? JSON.parse(account) : null)
    setAdminSession(session ? JSON.parse(session) : null)
  }

  useEffect(() => {
    loadData()
  }, [])

  const clearAll = () => {
    if (confirm('Clear all localStorage data?')) {
      localStorage.removeItem('adminAccount')
      localStorage.removeItem('adminSession')
      loadData()
      alert('Cleared!')
    }
  }

  const createTestSession = () => {
    const session = {
      email: 'admin@portfolio.com',
      role: 'admin',
      loggedIn: true,
      loginTime: new Date().toISOString()
    }
    localStorage.setItem('adminSession', JSON.stringify(session))
    loadData()
    alert('Test session created!')
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">🔍 Debug Session</h1>
          <button
            onClick={loadData}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Admin Account */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-blue-400" />
            <h2 className="text-xl font-semibold">Admin Account (adminAccount)</h2>
            {adminAccount ? (
              <CheckCircle className="w-5 h-5 text-green-400 ml-auto" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 ml-auto" />
            )}
          </div>
          {adminAccount ? (
            <pre className="bg-black/30 p-4 rounded-lg overflow-auto text-sm text-green-400">
              {JSON.stringify(adminAccount, null, 2)}
            </pre>
          ) : (
            <p className="text-gray-400">No admin account found</p>
          )}
        </div>

        {/* Admin Session */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="w-5 h-5 text-purple-400" />
            <h2 className="text-xl font-semibold">Admin Session (adminSession)</h2>
            {adminSession ? (
              <CheckCircle className="w-5 h-5 text-green-400 ml-auto" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 ml-auto" />
            )}
          </div>
          {adminSession ? (
            <pre className="bg-black/30 p-4 rounded-lg overflow-auto text-sm text-green-400">
              {JSON.stringify(adminSession, null, 2)}
            </pre>
          ) : (
            <p className="text-gray-400">No active session</p>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={createTestSession}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
          >
            Create Test Session
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
          >
            Go to Login
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg"
          >
            Go to Dashboard
          </button>
          <button
            onClick={clearAll}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg ml-auto"
          >
            Clear All
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
          <h3 className="font-semibold text-yellow-400 mb-2">Debug Steps:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-300">
            <li>Check if adminAccount exists (created at /create-admin)</li>
            <li>Try login at /login - watch browser console</li>
            <li>After login, check if adminSession is created</li>
            <li>Try accessing /dashboard - check ProtectedRoute logs</li>
            <li>If still failing, use "Create Test Session" then try dashboard</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
