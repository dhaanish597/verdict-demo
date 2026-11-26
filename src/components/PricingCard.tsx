interface PricingCardProps {
  name: string
  price: string
  description: string
  features: string[]
  ctaLabel: string
  highlighted?: boolean
  onStartSignup: (planName: string) => void
}

export function PricingCard({
  name,
  price,
  description,
  features,
  ctaLabel,
  highlighted = false,
  onStartSignup,
}: PricingCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-6 ${
        highlighted
          ? 'border-indigo-400 bg-slate-900 shadow-lg shadow-indigo-950/40'
          : 'border-slate-800 bg-slate-900/60'
      }`}
    >
      <div>
        <h2 className="text-xl font-semibold text-white">{name}</h2>
        <p className="mt-2 text-sm text-slate-400">{description}</p>
        <p className="mt-6 text-4xl font-bold tracking-tight text-white">{price}</p>
        <ul className="mt-6 space-y-2 text-sm text-slate-300">
          {features.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => onStartSignup(name)}
        className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
          highlighted
            ? 'bg-indigo-500 text-white hover:bg-indigo-400'
            : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
        }`}
      >
        {ctaLabel}
      </button>
    </article>
  )
}
