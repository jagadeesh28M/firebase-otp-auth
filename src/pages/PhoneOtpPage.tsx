import { useAuth } from '../auth/useAuth'
import { usePhoneOtp } from '../hooks/phone-otp/usePhoneOtp'

export function PhoneOtpPage() {
  const { user, idToken, loading, signOut } = useAuth()
  const {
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
  } = usePhoneOtp()

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 px-4 py-8">
      <div className="mx-auto w-full max-w-md">
        <div className="flex items-center justify-between mb-4">
          <div className="font-semibold">Phone OTP</div>
          <div className="text-xs text-zinc-400">{user ? 'Signed in' : loading ? 'Checking…' : 'Signed out'}</div>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <label className="text-xs text-zinc-300">
            Phone number (E.164)
          <input
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/20"
              value={phoneE164}
              onChange={(e) => setPhoneE164(e.target.value)}
              placeholder="+919876543210"
              autoComplete="tel"
              inputMode="tel"
              disabled={busy || !!user}
          />
        </label>

          <div id={recaptchaContainerId} className="mt-3" />

          <button
            className="mt-3 w-full rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium disabled:opacity-50"
            onClick={sendOtp}
            disabled={busy || !!user}
          >
            Send OTP
          </button>

          <label className="mt-4 block text-xs text-zinc-300">
            OTP
            <input
              className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm outline-none focus:border-white/20"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="123456"
              autoComplete="one-time-code"
              inputMode="numeric"
              disabled={busy || !!user}
            />
          </label>

          <button
            className="mt-3 w-full rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium disabled:opacity-50"
            onClick={verifyOtp}
            disabled={busy || !!user || !confirmation}
          >
            Verify
          </button>

          {user ? (
            <div className="mt-4 border-t border-white/10 pt-3">
              <div className="text-xs text-zinc-400">uid</div>
              <div className="mt-1 break-all font-mono text-xs text-zinc-200">{user.uid}</div>

              <div className="mt-3 text-xs text-zinc-400">token (preview)</div>
              <div className="mt-1 break-all font-mono text-xs text-zinc-200">
                {idToken ? `${idToken.slice(0, 24)}…` : ''}
              </div>

              <div className="mt-3 flex gap-2 flex-wrap">
                <button
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm disabled:opacity-50"
                  onClick={async () => {
                    await navigator.clipboard.writeText(idToken ?? '')
                    setStatus('Token copied.')
                  }}
                  disabled={!idToken}
                >
                  Copy token
                </button>
                <button
                  className="rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm"
                  onClick={signOut}
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-3 text-xs text-zinc-400">
              {confirmation ? 'OTP sent. Enter code above.' : 'Enter phone and complete reCAPTCHA.'}
            </div>
          )}
        </div>

        {status ? (
          <div className="mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-zinc-200">
            {status}
          </div>
        ) : null}
      </div>
    </div>
  )
}

