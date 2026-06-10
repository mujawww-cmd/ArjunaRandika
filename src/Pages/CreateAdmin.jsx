import { useState } from 'react'
import { supabase } from "../supabase"
import { ArrowLeft, UserPlus, Mail, Lock, CheckCircle, XCircle, Loader, Eye, EyeOff, Copy, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CreateAdmin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null) // null, 'success', 'error'
  const [message, setMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [createdAccount, setCreatedAccount] = useState(null)
  const [copied, setCopied] = useState(false)

  const generateStrongPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
    let pass = ''
    for (let i = 0; i < 16; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setPassword(pass)
    setConfirmPassword(pass)
    setShowPassword(true)
    setShowConfirm(true)
  }

  const copyCredentials = () => {
    const text = `Admin Account Credentials:\n\nEmail: ${createdAccount.email}\nPassword: ${createdAccount.password}\n\nLogin URL: ${window.location.origin}/login`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleCreateAdmin = async (e) => {
    e.preventDefault()
    
    // Validation
    if (password !== confirmPassword) {
      setStatus('error')
      setMessage('Passwords do not match!')
      return
    }

    if (password.length < 8) {
      setStatus('error')
      setMessage('Password must be at least 8 characters!')
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      // Step 1: Sign up user with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            role: 'admin'
          }
        }
      })

      if (authError) throw authError

      // Step 2: Insert admin role into profiles table
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([
          { 
            id: authData.user.id,
            role: 'admin',
            email: email 
          }
        ])

      if (profileError) {
        // If profile creation fails, try to update if exists
        const { error: updateError } = await supabase
          .from('profiles')
          .update({ role: 'admin' })
          .eq('id', authData.user.id)
        
        if (updateError) console.log('Profile update note:', updateError.message)
      }

      setStatus('success')
      setMessage('✅ Admin account created successfully!')
      setCreatedAccount({
        email: email,
        password: password
      })

      // Clear form
      setTimeout(() => {
        setEmail('')
        setPassword('')
        setConfirmPassword('')
      }, 1000)

    } catch (error) {
      setStatus('error')
      setMessage(`Error: ${error.message}`)
      console.error('Error creating admin:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#030014] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-700" />
          
          <div className="relative bg-white/5 backdrop-blur-xl border border-white/15 rounded-2xl p-8 space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 mb-2">
                <UserPlus className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Create Admin Account</h1>
              <p className="text-gray-400 text-sm">Set up your dashboard administrator</p>
            </div>

            {/* Success/Error Message */}
            {status && (
              <div className={`p-4 rounded-lg flex items-start gap-3 ${
                status === 'success' 
                  ? 'bg-green-500/10 border border-green-500/20' 
                  : 'bg-red-500/10 border border-red-500/20'
              }`}>
                {status === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                )}
                <p className={`text-sm flex-1 ${
                  status === 'success' ? 'text-green-300' : 'text-red-300'
                }`}>
                  {message}
                </p>
              </div>
            )}

            {/* Created Account Info */}
            {createdAccount && (
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-blue-400 font-medium text-sm">Account Created!</h3>
                  <button
                    onClick={copyCredentials}
                    className="flex items-center gap-1 px-2 py-1 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 text-xs rounded transition-colors"
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-400">Email:</span>
                    <code className="text-blue-300 bg-black/30 px-2 py-1 rounded">{createdAccount.email}</code>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-400">Password:</span>
                    <code className="text-blue-300 bg-black/30 px-2 py-1 rounded break-all">{createdAccount.password}</code>
                  </div>
                </div>
                <Link to="/login">
                  <button className="w-full mt-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors">
                    Go to Login
                  </button>
                </Link>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleCreateAdmin} className="space-y-4">
              
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 uppercase tracking-wider">Admin Email</label>
                <div className="flex items-center bg-white/8 border border-white/15 rounded-xl overflow-hidden focus-within:border-indigo-500/60 transition-colors">
                  <Mail className="w-4 h-4 text-gray-500 ml-4 shrink-0" />
                  <input
                    type="email"
                    placeholder="admin@example.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-gray-100 placeholder-gray-500 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-gray-400 uppercase tracking-wider">Password</label>
                  <button
                    type="button"
                    onClick={generateStrongPassword}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Generate Strong Password
                  </button>
                </div>
                <div className="flex items-center bg-white/8 border border-white/15 rounded-xl overflow-hidden focus-within:border-indigo-500/60 transition-colors">
                  <Lock className="w-4 h-4 text-gray-500 ml-4 shrink-0" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full bg-transparent px-3 py-3 text-gray-100 placeholder-gray-500 text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="mr-4 shrink-0 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 uppercase tracking-wider">Confirm Password</label>
                <div className="flex items-center bg-white/8 border border-white/15 rounded-xl overflow-hidden focus-within:border-indigo-500/60 transition-colors">
                  <Lock className="w-4 h-4 text-gray-500 ml-4 shrink-0" />
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-gray-100 placeholder-gray-500 text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="mr-4 shrink-0 text-gray-500 hover:text-gray-300 transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="relative group/btn w-full mt-2"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-70 blur group-hover/btn:opacity-100 transition duration-300" />
                <div className="relative h-11 bg-[#030014] rounded-xl border border-white/10 flex items-center justify-center gap-2 overflow-hidden">
                  <div className="absolute inset-0 scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r from-[#4f52c9]/20 to-[#8644c5]/20" />
                  {loading ? (
                    <Loader className="w-5 h-5 text-white animate-spin" />
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 text-white" />
                      <span className="text-sm font-medium text-white">Create Admin Account</span>
                    </>
                  )}
                </div>
              </button>
            </form>

            {/* Info */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs text-gray-500 text-center">
                Already have an account?{' '}
                <Link to="/login" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
