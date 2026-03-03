import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import AdminRules from './pages/AdminRules'
import Questionnaire from './pages/Questionnaire'
import ImageUpload from './pages/ImageUpload'
import Results from './pages/Results'
import ResultsById from './pages/ResultsById'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/admin/rules" element={<ProtectedRoute><AdminRules /></ProtectedRoute>} />
      <Route path="/questionnaire" element={<ProtectedRoute><Questionnaire /></ProtectedRoute>} />
      <Route path="/upload" element={<ProtectedRoute><ImageUpload /></ProtectedRoute>} />
      <Route path="/results/:id" element={<ProtectedRoute><ResultsById /></ProtectedRoute>} />
      <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
    </Routes>
  )
}
