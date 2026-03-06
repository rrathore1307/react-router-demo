import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
// import RegisterForm from './components/contact-form'
import { YoutubeForm } from './components/youtube-form'
import Landing from './pages/landing'
import Login from './auth/login'
import Dashboard from './pages/dashboard'
import Profile from './pages/profile'
import { AuthProvider } from './authContext/auth-context'
import ProtectedRoute from './components/protected-route'

function App() {

  return (
    
    <>
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/youtube" element={<YoutubeForm />} />
        <Route path='auth'>
            <Route path="login" element={<Login/>} />
        </Route>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={
          <ProtectedRoute>
          <Profile />
          </ProtectedRoute>
          } />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
