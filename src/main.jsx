import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

const OAuthWrapper = ({ children }) => {
  if (!googleClientId) {
    if (import.meta.env.DEV) {
      console.warn('VITE_GOOGLE_CLIENT_ID is not set. Google social login will be disabled.')
    }
    return children
  }

  return <GoogleOAuthProvider clientId={googleClientId}>{children}</GoogleOAuthProvider>
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OAuthWrapper>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </OAuthWrapper>
  </StrictMode>,
)
