import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Wrench, CheckCircle, AlertCircle, ArrowLeft, ExternalLink } from 'lucide-react'

export default function FixProjectLinks() {
  const [projects, setProjects] = useState([])
  const [fixed, setFixed] = useState(false)
  const [issues, setIssues] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = () => {
    const dashboardProjects = localStorage.getItem('dashboard_projects')
    const cachedProjects = localStorage.getItem('projects')
    
    const projects = dashboardProjects 
      ? JSON.parse(dashboardProjects)
      : cachedProjects 
        ? JSON.parse(cachedProjects)
        : []
    
    setProjects(projects)
    analyzeIssues(projects)
  }

  const analyzeIssues = (projects) => {
    const foundIssues = []
    
    projects.forEach((project, index) => {
      const link = project.Link || ''
      
      // Check for invalid URLs
      if (link && !link.startsWith('http://') && !link.startsWith('https://')) {
        foundIssues.push({
          index,
          title: project.Title,
          issue: 'Missing http:// or https://',
          currentLink: link,
          suggestedLink: 'https://' + link
        })
      }
      
      // Check for localhost links
      if (link && link.includes('localhost')) {
        foundIssues.push({
          index,
          title: project.Title,
          issue: 'Contains localhost (should be external URL)',
          currentLink: link,
          suggestedLink: link.replace(/.*localhost:\d+\//, 'https://')
        })
      }
    })
    
    setIssues(foundIssues)
  }

  const fixAllLinks = () => {
    const updatedProjects = projects.map(project => {
      let link = project.Link || ''
      
      if (!link) return project
      
      // Remove localhost part if exists
      if (link.includes('localhost')) {
        link = link.replace(/.*localhost:\d+\//, '')
      }
      
      // Add https:// if missing
      if (link && !link.startsWith('http://') && !link.startsWith('https://')) {
        link = 'https://' + link
      }
      
      return {
        ...project,
        Link: link
      }
    })
    
    // Save to localStorage
    localStorage.setItem('dashboard_projects', JSON.stringify(updatedProjects))
    localStorage.setItem('projects', JSON.stringify(updatedProjects))
    
    console.log('✅ All project links fixed!')
    setFixed(true)
    setProjects(updatedProjects)
    analyzeIssues(updatedProjects)
    
    setTimeout(() => {
      navigate('/')
    }, 2000)
  }

  if (fixed) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur opacity-50 animate-pulse" />
            <div className="relative w-20 h-20 bg-[#030014] rounded-full border border-green-500/30 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-white">Links Fixed!</h1>
            <p className="text-gray-400">Project links sudah diperbaiki. Redirecting to homepage...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Wrench className="w-6 h-6 text-yellow-400" />
              Fix Project Links
            </h1>
            <p className="text-gray-400 text-sm">Perbaiki URL project yang invalid</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* Status Card */}
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-20" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-semibold">Analysis Result</h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Found {projects.length} projects, {issues.length} with link issues
                  </p>
                </div>
                {issues.length > 0 ? (
                  <AlertCircle className="w-8 h-8 text-yellow-400" />
                ) : (
                  <CheckCircle className="w-8 h-8 text-green-400" />
                )}
              </div>

              {issues.length > 0 && (
                <button
                  onClick={fixAllLinks}
                  className="relative group/btn w-full mt-4"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-70 blur group-hover/btn:opacity-100 transition duration-300" />
                  <div className="relative h-11 bg-[#030014] rounded-xl border border-white/10 flex items-center justify-center gap-2">
                    <Wrench className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm font-medium text-white">Fix All Links</span>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Issues List */}
          {issues.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Issues Found:</h3>
              {issues.map((issue, idx) => (
                <div
                  key={idx}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl blur opacity-10" />
                  <div className="relative bg-white/5 backdrop-blur-xl border border-yellow-500/20 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div className="flex-1 space-y-2">
                        <h4 className="font-medium text-white">{issue.title}</h4>
                        <p className="text-sm text-yellow-300">{issue.issue}</p>
                        
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center gap-2">
                            <span className="text-red-400">❌ Current:</span>
                            <code className="bg-black/30 px-2 py-1 rounded text-red-300">
                              {issue.currentLink}
                            </code>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-400">✅ Fixed:</span>
                            <code className="bg-black/30 px-2 py-1 rounded text-green-300">
                              {issue.suggestedLink}
                            </code>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projects List */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">All Projects:</h3>
            {projects.map((project, idx) => {
              const hasIssue = issues.some(i => i.index === idx)
              
              return (
                <div
                  key={idx}
                  className="relative group"
                >
                  <div className={`absolute -inset-0.5 rounded-xl blur opacity-10 ${
                    hasIssue 
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500' 
                      : 'bg-gradient-to-r from-[#6366f1] to-[#a855f7]'
                  }`} />
                  <div className={`relative bg-white/5 backdrop-blur-xl border rounded-xl p-4 ${
                    hasIssue ? 'border-yellow-500/20' : 'border-white/12'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-white">{project.Title}</h4>
                        {project.Link && (
                          <div className="flex items-center gap-2 mt-1">
                            <ExternalLink className="w-3 h-3 text-gray-500" />
                            <code className="text-xs text-gray-400 bg-black/30 px-2 py-0.5 rounded">
                              {project.Link}
                            </code>
                          </div>
                        )}
                      </div>
                      {hasIssue ? (
                        <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {issues.length === 0 && projects.length > 0 && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white mb-2">All Links Are Valid!</h3>
              <p className="text-gray-400 text-sm">
                Semua project links sudah correct dan tidak ada issue.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
