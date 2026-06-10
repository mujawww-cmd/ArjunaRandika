import { Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from "../supabase"

export default function ProtectedRoute({ children }) {
  const [allowed, setAllowed] = useState(null)

  useEffect(() => {
    const check = async () => {
      console.log('🔒 ProtectedRoute: Checking access...')
      
      // Check localStorage first (for simple admin)
      const adminSession = localStorage.getItem('adminSession')
      console.log('📦 Session in localStorage:', adminSession)
      
      if (adminSession) {
        try {
          const session = JSON.parse(adminSession)
          console.log('✅ Parsed session:', session)
          
          if (session.loggedIn && session.role === 'admin') {
            console.log('✅ Access GRANTED via localStorage')
            setAllowed(true)
            return
          } else {
            console.log('❌ Session invalid - loggedIn or role mismatch')
          }
        } catch (e) {
          console.error('❌ Invalid session data:', e)
        }
      } else {
        console.log('⚠️ No localStorage session found')
      }

      // If no localStorage session, check Supabase
      console.log('📡 Checking Supabase...')
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          console.log('❌ No Supabase user')
          setAllowed(false)
          return
        }

        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()

        const isAdmin = profile?.role === 'admin'
        console.log(isAdmin ? '✅ Access GRANTED via Supabase' : '❌ Not admin')
        setAllowed(isAdmin)
      } catch (error) {
        console.log('❌ Supabase check failed:', error)
        // If Supabase fails (not configured), deny access
        setAllowed(false)
      }
    }
    check()
  }, [])

  if (allowed === null) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    )
  }
  
  if (!allowed) return <Navigate to="/login" />

  return children
}
