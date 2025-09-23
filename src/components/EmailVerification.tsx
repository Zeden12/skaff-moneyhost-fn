import React, { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { verifyEmail } from '../api/auth'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface VerificationState {
  status: 'loading' | 'success' | 'error'
  message: string
}

const EmailVerification: React.FC = () => {
  const { token } = useParams<{ token: string }>()
  const navigate = useNavigate()
  const [verification, setVerification] = useState<VerificationState>({
    status: 'loading',
    message: ''
  })
  
  const hasVerified = useRef(false)

  useEffect(() => {
    const handleVerification = async () => {
      if (hasVerified.current) {
        return
      }
      
      if (!token) {
        setVerification({
          status: 'error',
          message: 'Invalid verification token'
        })
        return
      }

      hasVerified.current = true

      try {
        const result = await verifyEmail(token)
        setVerification({
          status: 'success',
          message: result.message || 'Email verified successfully!'
        })
      } catch (error: any) {
        setVerification({
          status: 'error',
          message: error.response?.data?.message || 'Email verification failed. The link may be invalid or expired.'
        })
      }
    }

    handleVerification()
  }, [token])

  const handleContinueToLogin = () => {
    navigate('/auth/login')
  }

  const containerStyle = "min-h-screen bg-slate-900 flex items-center justify-center px-4"
  const cardStyle = "w-full max-w-md bg-slate-800 rounded-lg shadow-xl p-8 border border-slate-700"
  const buttonStyle = "w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800"

  return (
    <div className={containerStyle}>
      <div className={cardStyle}>
        <div className="text-center">
          {/* Loading State */}
          {verification.status === 'loading' && (
            <>
              <div className="flex justify-center mb-6">
                <Loader2 className="h-16 w-16 text-blue-500 animate-spin" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-4">
                Verifying Email
              </h1>
              <p className="text-slate-300">
                Please wait while we verify your email address...
              </p>
            </>
          )}

          {/* Success State */}
          {verification.status === 'success' && (
            <>
              <div className="flex justify-center mb-6">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-4">
                Email Verified Successfully!
              </h1>
              <p className="text-slate-300 mb-8">
                {verification.message}
              </p>
              <p className="text-slate-400 mb-6">
                You can now log in to your account.
              </p>
              <button
                onClick={handleContinueToLogin}
                className={buttonStyle}
              >
                Continue to Login
              </button>
            </>
          )}

          {/* Error State */}
          {verification.status === 'error' && (
            <>
              <div className="flex justify-center mb-6">
                <XCircle className="h-16 w-16 text-red-500" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-4">
                Verification Failed
              </h1>
              <p className="text-slate-300 mb-8">
                {verification.message}
              </p>
              <p className="text-slate-400 mb-6">
                Please try requesting a new verification email or contact support.
              </p>
              <button
                onClick={handleContinueToLogin}
                className={buttonStyle}
              >
                Go to Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default EmailVerification