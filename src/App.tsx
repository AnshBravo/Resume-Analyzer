import { useState, useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Footer from './components/Footer'
import FAQ from './components/FAQ'
import { DashboardView } from './components/DashboardView'
import { useResumeAnalyzer } from '../src/hooks/useResumeAnalyzer'
import { Toast } from './components/ui/Toast'

const App = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { isAnalyzing, report, error, runAnalysis, resetAnalyzer } = useResumeAnalyzer()
  const navigate = useNavigate()
  const location = useLocation()

  const isDashboard = location.pathname === '/dashboard'

  const handleFileAccepted = (file: File) => {
    resetAnalyzer()
    setSelectedFile(file)
  }

  const handleClearFile = () => {
    resetAnalyzer()
    setSelectedFile(null)
    navigate('/')
  }

  const handleAnalyze = () => {
    if (!selectedFile) return
    runAnalysis(selectedFile)
    navigate('/dashboard')
  }

  useEffect(() => {
    if (!report && !isAnalyzing && window.location.pathname === '/dashboard') {
      navigate('/')
    }
  }, [report, isAnalyzing, navigate])

  return (
    <div>
      {/* Toast placed at the root level so it can float over everything */}
      <Toast message={error} onClose={resetAnalyzer} />

      { !isDashboard && <Navbar /> }
      <Routes>
        <Route
          path="/"
          element = {
            <>
              <Hero
                selectedFile={selectedFile}
                onFileAccepted={handleFileAccepted}
                onClear={handleClearFile}
                onAnalyze={handleAnalyze}
                isAnalyzing={isAnalyzing}
              />
              <Features />
              <FAQ />
              <Footer />
            </>
          }
        />
        <Route
          path="/dashboard"
          element={
            report ? (
              <DashboardView report={report} onBack={handleClearFile} />
            ) : isAnalyzing || selectedFile ? (
              /* Adjusted latch condition to keep you on the screen while the state registers */
              <div className="w-full max-w-4xl mx-auto px-4 py-20 text-center text-slate-600">
                <p className="text-xl font-semibold">Analyzing your resume...</p>
                <p className="mt-3 text-sm text-slate-500">Please wait while we generate your dashboard.</p>
              </div>
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </div>
  )
}

export default App