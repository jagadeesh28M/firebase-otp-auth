import { useEffect, useRef, useState } from 'react'
import type { ConfirmationResult, RecaptchaVerifier } from 'firebase/auth'
import { signInWithPhoneNumber, RecaptchaVerifier as FbRecaptchaVerifier } from 'firebase/auth'
import { auth } from '../../lib/firebase'

export function usePhoneOtp() {
  const recaptchaContainerId = 'recaptcha-container'
  const recaptcha = useRef<RecaptchaVerifier | null>(null)

  const [phoneE164, setPhoneE164] = useState('')
  const [otp, setOtp] = useState('')
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (recaptcha.current) return
    recaptcha.current = new FbRecaptchaVerifier(auth, recaptchaContainerId, { size: 'normal' })
    recaptcha.current.render().catch(() => {})
  }, [])

  async function resetRecaptcha() {
    if (!recaptcha.current) return
    try {
      await recaptcha.current.clear()
    } catch {
    }
    recaptcha.current = new FbRecaptchaVerifier(auth, recaptchaContainerId, { size: 'normal' })
    recaptcha.current.render().catch(() => {})
  }

  async function sendOtp() {
    setStatus(null)
    if (!recaptcha.current) {
      setStatus('reCAPTCHA is not ready yet. Refresh and try again.')
      return
    }
    if (!phoneE164.trim().startsWith('+')) {
      setStatus('Enter phone number in E.164 format, e.g. +919876543210')
      return
    }

    setBusy(true)
    try {
      const result = await signInWithPhoneNumber(auth, phoneE164.trim(), recaptcha.current)
      setConfirmation(result)
      setStatus('OTP sent. Check SMS and enter the code.')
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      setStatus(`Failed to send OTP: ${msg}`)
      await resetRecaptcha()
    } finally {
      setBusy(false)
    }
  }

  async function verifyOtp() {
    setStatus(null)
    if (!confirmation) {
      setStatus('Send OTP first.')
      return
    }
    if (!otp.trim()) {
      setStatus('Enter the OTP.')
      return
    }

    setBusy(true)
    try {
      await confirmation.confirm(otp.trim())
      setStatus('Verified. You are signed in.')
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e)
      setStatus(`Invalid OTP: ${msg}`)
    } finally {
      setBusy(false)
    }
  }

  return {
    recaptchaContainerId,
    phoneE164,
    setPhoneE164,
    otp,
    setOtp,
    confirmation,
    status,
    setStatus,
    busy,
    sendOtp,
    verifyOtp,
  }
}

