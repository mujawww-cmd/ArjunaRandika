import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, ExternalLink, ArrowLeft, CheckCircle } from 'lucide-react'

export default function QuickAddShodwe() {
  const [added, setAdded] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const shodweProject = {
    id: Date.now(),
    Title: "Shodwe - Rumah Adat Sederhana",
    Description: "Shodwe adalah platform digital yang memungkinkan Anda mengeksplorasi keindahan dan kekayaan budaya rumah adat Indonesia. Dengan antarmuka yang sederhana dan elegan, Shodwe menghadirkan pengalaman virtual untuk mempelajari berbagai jenis rumah adat dari berbagai daerah di Indonesia. Platform ini dirancang dengan perhatian detail untuk memberikan informasi edukatif sekaligus melestarikan warisan budaya bangsa.",
    Img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2596&q=80",
    TechStack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Bootstrap"],
    Features: [
      "Virtual Tour Rumah Adat",
      "Informasi Sejarah & Budaya", 
      "Galeri Foto Interactive",
      "Responsive Design",
      "Content Management System",
      "Search & Filter"
    ],
    Link: "https://shodwe.free.nf",
    Github: "",
    created_at: new Date().toISOString()
  }

  const addShodweProject = () => {
    setLoading(true)
    
    setTimeout(() => {
      try {
        // Get existing projects dari localStorage
        const existingProjects = JSON.parse(localStorage.getItem('dashboard_projects') || '[]')
        
        // Check jika Shodwe sudah ada
        const shodweExists = existingProjects.some(p => 
          p.Title.toLowerCase().includes('shodwe') || 
          p.Link === 'https://shodwe.free.nf'
        )
        
        if (shodweExists) {
          alert('Shodwe project sudah ada di portfolio!')
          setLoading(false)
          return
        }
        
        // Add Shodwe ke beginning of array
        const updatedProjects = [shodweProject, ...existingProjects]
        localStorage.setItem('dashboard_projects', JSON.stringify(updatedProjects))
        
        // Also update cache for portfolio page
        localStorage.setItem('projects', JSON.stringify(updatedProjects))
        
        console.log('✅ Shodwe project added to localStorage!')
        setAdded(true)
        setLoading(false)
        
        // Auto redirect after 2 seconds
        setTimeout(() => {
          navigate('/')
        }, 2000)
      } catch (error) {
        console.error('❌ Error adding Shodwe:', error)
        alert('Gagal menambahkan project. Silakan coba lagi.')
        setLoading(false)
      }
    }, 1000) // Simulate API delay
  }

  if (added) {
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
            <h1 className="text-2xl font-bold text-white">Project Berhasil Ditambahkan!</h1>
            <p className="text-gray-400">Shodwe project telah ditambahkan ke portfolio Anda</p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/')}
              className="relative group w-full"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-70 blur group-hover:opacity-100 transition duration-300" />
              <div className="relative h-11 bg-[#030014] rounded-xl border border-white/10 flex items-center justify-center gap-2">
                <span className="text-sm font-medium text-white">Lihat Portfolio</span>
              </div>
            </button>
            
            <button
              onClick={() => navigate('/dashboard/projects')}
              className="px-6 py-2.5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:border-white/20 transition-colors text-sm"
            >
              Ke Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl" />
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
            <h1 className="text-2xl font-bold">Quick Add Shodwe Project</h1>
            <p className="text-gray-400 text-sm">Tambahkan project Shodwe ke portfolio dengan satu klik</p>
          </div>
        </div>

        {/* Project Preview Card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-20" />
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/12 rounded-2xl overflow-hidden">
              
              {/* Project Image */}
              <div className="aspect-video w-full bg-gradient-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center border-b border-white/8">
                <img 
                  src={shodweProject.Img}
                  alt="Shodwe Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                {/* Title & Description */}
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold text-white">{shodweProject.Title}</h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {shodweProject.Description.slice(0, 200)}...
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-indigo-300">Tech Stack:</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {shodweProject.TechStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/25 text-indigo-300 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-purple-300">Key Features:</h3>
                  <div className="grid grid-cols-2 gap-1">
                    {shodweProject.Features.slice(0, 4).map((feature) => (
                      <div key={feature} className="text-xs text-gray-400 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-purple-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/8">
                  <a
                    href={shodweProject.Link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors text-xs"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Live Demo
                  </a>
                  <span className="text-xs text-gray-500">shodwe.free.nf</span>
                </div>
              </div>
            </div>
          </div>

          {/* Add Button */}
          <div className="mt-8 text-center">
            <button
              onClick={addShodweProject}
              disabled={loading}
              className="relative group"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-70 blur group-hover:opacity-100 transition duration-300" />
              <div className="relative flex items-center gap-3 px-8 py-3 bg-[#030014] rounded-xl border border-white/10">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <Plus className="w-5 h-5 text-indigo-400" />
                )}
                <span className="font-medium text-white">
                  {loading ? 'Menambahkan...' : 'Tambahkan ke Portfolio'}
                </span>
              </div>
            </button>
          </div>

          {/* Note */}
          <div className="mt-6 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
            <div className="flex gap-3">
              <div className="w-5 h-5 rounded-full bg-yellow-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-yellow-400 text-xs">!</span>
              </div>
              <div className="space-y-1">
                <p className="text-yellow-300 text-sm font-medium">Catatan:</p>
                <p className="text-yellow-200/80 text-xs leading-relaxed">
                  Project ini akan ditambahkan ke localStorage dan langsung muncul di portfolio page. 
                  Data akan tersimpan di browser Anda dan bisa dikelola melalui dashboard admin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}