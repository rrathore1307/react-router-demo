import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
// import RegisterForm from './components/contact-form'
import { YoutubeForm } from './components/youtube-form'
import Landing from './pages/landing'
import Login from './auth/login'
import Dashboard from './pages/dashboard'
import Profile from './pages/profile'
import { AuthProvider } from './authContext/auth-context'
// import ProtectedRoute from './components/protected-route'
import PublicRoute from './components/public-route'
import RoleRoute from './components/role-route'
import Unauthorized from './pages/unauthorized'
import Register from './auth/register'

function App() {
  return (
    
    <>
    <AuthProvider>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/youtube" element={
          <RoleRoute allowedRoles={["user","admin"]}>
            <YoutubeForm />
          </RoleRoute>
        } />
        <Route path='auth'>
            <Route path="login" element={
              <PublicRoute>
                <Login/>
              </PublicRoute>
            } />
            <Route path="signup" element={
              <PublicRoute>
                <Register/>
              </PublicRoute>
            } />
        </Route>
        <Route path="/dashboard" element={
          <RoleRoute allowedRoles={["admin","admin"]}>
            <Dashboard />
          </RoleRoute>
        } />
        <Route path="/profile" element={
          <RoleRoute allowedRoles={["user","admin"]}>
          <Profile />
          </RoleRoute>
          } />
        <Route path="/unauthorized" element={<Unauthorized />} />  
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      </BrowserRouter>
    </AuthProvider>
    </>
  )
}

export default App
