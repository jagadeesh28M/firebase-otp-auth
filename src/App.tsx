import { AuthProvider } from './auth/AuthProvider'
import { PhoneOtpPage } from './pages/PhoneOtpPage'

export function App() {
  return (
    <AuthProvider>
      <PhoneOtpPage />
    </AuthProvider>
  )
}

