import React from 'react'
import { Helmet } from 'react-helmet-async'
import { SplineSceneBasic } from '../components/demos/SplineSceneDemo'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SplineDemo() {
  return (
    <>
      <Helmet>
        <title>3D Robot Demo - Spline Integration</title>
        <meta name="description" content="Interactive 3D robot animation with Spline" />
      </Helmet>

      <div className="min-h-screen bg-[#030014] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link 
              to="/" 
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
              Interactive 3D Scene
            </h1>
            <p className="text-gray-400 max-w-2xl">
              Demonstrasi integrasi Spline 3D dengan React. Hover pada card untuk melihat spotlight effect interaktif.
            </p>
          </div>

          {/* Demo Component */}
          <SplineSceneBasic />

          {/* Info */}
          <div className="mt-8 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-3">🎨 Features:</h2>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-blue-400">✓</span>
                <span><strong>Interactive Spotlight:</strong> Efek spotlight mengikuti mouse cursor</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">✓</span>
                <span><strong>3D Robot Animation:</strong> Model 3D dari Spline yang interaktif</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">✓</span>
                <span><strong>Lazy Loading:</strong> Komponen di-load hanya saat dibutuhkan</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400">✓</span>
                <span><strong>Responsive Design:</strong> Bekerja di semua ukuran layar</span>
              </li>
            </ul>
          </div>

          {/* Technical Info */}
          <div className="mt-6 p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-lg">
            <h2 className="text-xl font-semibold text-white mb-3">🔧 Tech Stack:</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-black/20 rounded">
                <span className="text-blue-400 font-semibold">@splinetool/react-spline</span>
                <p className="text-gray-400 mt-1">3D rendering engine</p>
              </div>
              <div className="p-3 bg-black/20 rounded">
                <span className="text-purple-400 font-semibold">framer-motion</span>
                <p className="text-gray-400 mt-1">Animation library</p>
              </div>
              <div className="p-3 bg-black/20 rounded">
                <span className="text-pink-400 font-semibold">Tailwind CSS</span>
                <p className="text-gray-400 mt-1">Styling framework</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
