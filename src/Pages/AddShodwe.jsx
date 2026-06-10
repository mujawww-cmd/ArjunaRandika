import { useState } from 'react'
import { supabase } from '../supabase'
import { CheckCircle, XCircle, Loader, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AddShodwe() {
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [message, setMessage] = useState('')

  const shodweData = {
    Title: "Shodwe - Tumbler Premium Store",
    Description: "E-commerce website untuk tumbler premium dengan fitur personalisasi nama custom. Website menawarkan pengalaman belanja yang elegant dengan rating 4.9/5 dari 10k+ pelanggan puas. Didesain dengan fokus pada UX/UI modern dan sistem checkout yang user-friendly untuk kehidupan sehari-hari yang lebih stylish.",
    TechStack: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    Features: [
      "Custom Name Engraving",
      "Product Catalog Management", 
      "Shopping Cart System",
      "Customer Reviews & Ratings",
      "Secure Checkout Process",
      "Order Tracking",
      "Responsive Mobile Design",
      "Product Search & Filter"
    ],
    Link: "https://shodwe.free.nf",
    Github: "",
    Img: "https://images.unsplash.com/photo-1534438097545-b3f73c600b37?w=800&h=400&fit=crop", // Temporary placeholder
  }

  const addProject = async () => {
    setStatus('loading')
    setMessage('Adding Shodwe project to database...')

    try {
      // Check if project already exists
      const { data: existing } = await supabase
        .from('projects')
        .select('id')
        .eq('Title', shodweData.Title)
        .single()

      if (existing) {
        setStatus('error')
        setMessage('Project Shodwe already exists in database!')
        return
      }

      // Insert project
      const { data, error } = await supabase
        .from('projects')
        .insert([shodweData])
        .select()

      if (error) throw error

      setStatus('success')
      setMessage('✅ Shodwe project added successfully! Refresh homepage to see it.')
      
      // Update localStorage
      const storedProjects = JSON.parse(localStorage.getItem('projects') || '[]')
      storedProjects.unshift(data[0])
      localStorage.setItem('projects', JSON.stringify(storedProjects))

    } catch (error) {
      setStatus('error')
      setMessage(`Error: ${error.message}`)
      console.error('Error adding project:', error)
    }
  }

  return (
    <div className="min-h-screen bg-[#030014] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2">
            Add Shodwe Project
          </h1>
          <p className="text-gray-400 mb-6">
            Click the button below to add Shodwe project to your portfolio database.
          </p>

          {/* Project Preview */}
          <div className="bg-black/20 border border-white/10 rounded-xl p-4 mb-6">
            <h3 className="text-white font-semibold mb-2">{shodweData.Title}</h3>
            <p className="text-gray-400 text-sm mb-3">{shodweData.Description.slice(0, 150)}...</p>
            
            <div className="flex flex-wrap gap-2 mb-3">
              {shodweData.TechStack.map((tech, i) => (
                <span key={i} className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20">
                  {tech}
                </span>
              ))}
            </div>

            <div className="text-xs text-gray-500">
              <span className="mr-4">🔗 {shodweData.Link}</span>
              <span>{shodweData.Features.length} Features</span>
            </div>
          </div>

          {/* Status Messages */}
          {status !== 'idle' && (
            <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
              status === 'success' ? 'bg-green-500/10 border border-green-500/20' :
              status === 'error' ? 'bg-red-500/10 border border-red-500/20' :
              'bg-blue-500/10 border border-blue-500/20'
            }`}>
              {status === 'loading' && <Loader className="w-5 h-5 text-blue-400 animate-spin mt-0.5" />}
              {status === 'success' && <CheckCircle className="w-5 h-5 text-green-400 mt-0.5" />}
              {status === 'error' && <XCircle className="w-5 h-5 text-red-400 mt-0.5" />}
              
              <div className="flex-1">
                <p className={`text-sm ${
                  status === 'success' ? 'text-green-300' :
                  status === 'error' ? 'text-red-300' :
                  'text-blue-300'
                }`}>
                  {message}
                </p>
                
                {status === 'success' && (
                  <div className="mt-3 flex gap-2">
                    <Link to="/#Portofolio">
                      <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors">
                        View Portfolio
                      </button>
                    </Link>
                    <button 
                      onClick={() => window.location.reload()}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors"
                    >
                      Refresh Page
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={addProject}
            disabled={status === 'loading' || status === 'success'}
            className={`w-full py-3 rounded-lg font-medium transition-all ${
              status === 'loading' || status === 'success'
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
            } text-white flex items-center justify-center gap-2`}
          >
            {status === 'loading' ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Adding Project...
              </>
            ) : status === 'success' ? (
              <>
                <CheckCircle className="w-5 h-5" />
                Project Added!
              </>
            ) : (
              'Add Shodwe Project to Database'
            )}
          </button>

          {/* Instructions */}
          <div className="mt-6 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
            <h4 className="text-blue-400 font-medium text-sm mb-2">📝 Note:</h4>
            <ul className="text-gray-400 text-xs space-y-1">
              <li>• This will add Shodwe project directly to your Supabase database</li>
              <li>• You can edit the project later from the Dashboard</li>
              <li>• Upload a custom screenshot via Dashboard → Projects → Edit</li>
              <li>• Currently using placeholder image from Unsplash</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
