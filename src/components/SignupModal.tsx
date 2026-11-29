import { useState } from 'react'
import { useFlagsmith } from '@flagsmith/flagsmith/react'

interface SignupModalProps {
  planName: string | null
  onClose: () => void
  onCheckoutError?: () => void
}

export function SignupModal({ planName, onClose, onCheckoutError }: SignupModalProps) {
  const flagsmith = useFlagsmith()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  if (!planName) {
    return null
  }

  function handleContinue() {
    if (planName === 'Pro') {
      flagsmith.trackEvent('signup_started')
    }
    setSubmitted(true)
  }

  function handleSimulateError() {
    setErrorMessage('Simulated checkout failure (checkout_error).')
    onCheckoutError?.()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Sign up for ${planName}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <h3 className="text-lg font-semibold text-white">Start with {planName}</h3>
        {submitted ? (
          <p className="mt-4 text-sm text-emerald-400">Signup started for {planName}.</p>
        ) : (
          <p className="mt-2 text-sm text-slate-400">
            Confirm your workspace plan to continue.
          </p>
        )}
        {errorMessage && (
          <p role="alert" className="mt-3 text-sm text-rose-400">
            {errorMessage}
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleContinue}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
          >
            Continue
          </button>
          <button
            type="button"
            onClick={handleSimulateError}
            className="rounded-lg border border-rose-500/40 px-4 py-2 text-sm font-medium text-rose-300 hover:bg-rose-950/40"
          >
            Simulate checkout error
          </button>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
