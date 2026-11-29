import { useState } from 'react'
import { useFlags, useFlagsmith } from '@flagsmith/flagsmith/react'
import { PricingCard } from './components/PricingCard'
import { SignupModal } from './components/SignupModal'

const PRO_PLAN_NAME = 'Pro'
const SIGNUP_STARTED_EVENT = 'signup_started'

export function App() {
  const flags = useFlags(['show_annual_toggle'])
  const flagsmith = useFlagsmith()
  const [annual, setAnnual] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const showAnnualToggle = Boolean(flags.show_annual_toggle?.enabled)

  function handleStartSignup(planName: string) {
    setSelectedPlan(planName)
  }

  function handleSignupStarted(planName: string) {
    if (planName === PRO_PLAN_NAME) {
      flagsmith.trackEvent(SIGNUP_STARTED_EVENT)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <header className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white">Simple, honest pricing</h1>
        <p className="mt-3 text-slate-400">
          Choose the plan that fits your team. Switch or cancel any time.
        </p>
        {showAnnualToggle && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={!annual ? 'font-semibold text-white' : 'text-slate-400'}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={annual ? 'font-semibold text-white' : 'text-slate-400'}
            >
              Annual (save 20%)
            </button>
          </div>
        )}
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        <PricingCard
          name="Starter"
          price={annual ? '$15/mo' : '$19/mo'}
          description="For solo projects and small prototypes."
          features={['Up to 3 environments', '50k requests / month', 'Community support']}
          ctaLabel="Get Starter"
          onStartSignup={handleStartSignup}
        />
        <PricingCard
          name={PRO_PLAN_NAME}
          price={annual ? '$39/mo' : '$49/mo'}
          description="For product teams shipping experiments."
          features={['Unlimited environments', '1M requests / month', 'Experimentation & guardrails']}
          ctaLabel="Start 14-day free trial"
          highlighted
          onStartSignup={handleStartSignup}
        />
        <PricingCard
          name="Enterprise"
          price="Custom"
          description="For organisations needing RBAC and SLAs."
          features={['Dedicated warehouse', 'Change requests & audit log', 'Priority support']}
          ctaLabel="Contact sales"
          onStartSignup={handleStartSignup}
        />
      </section>

      <SignupModal
        planName={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onSignupStarted={handleSignupStarted}
      />
    </main>
  )
}

export default App
