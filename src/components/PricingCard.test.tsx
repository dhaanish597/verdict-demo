import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { PricingCard } from './PricingCard'

describe('PricingCard', () => {
  it('renders the provided CTA copy for each variant', () => {
    const { rerender } = render(
      <PricingCard
        name="Pro"
        price="$49/mo"
        description="For product teams"
        features={['Feature A']}
        ctaLabel="Start free"
        onStartSignup={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Start free' })).toBeInTheDocument()

    rerender(
      <PricingCard
        name="Pro"
        price="$49/mo"
        description="For product teams"
        features={['Feature A']}
        ctaLabel="Start 14-day free trial"
        onStartSignup={vi.fn()}
      />,
    )
    expect(screen.getByRole('button', { name: 'Start 14-day free trial' })).toBeInTheDocument()
  })

  it('calls onStartSignup with the plan name when clicked', async () => {
    const user = userEvent.setup()
    const onStartSignup = vi.fn()
    render(
      <PricingCard
        name="Pro"
        price="$49/mo"
        description="For product teams"
        features={['Feature A']}
        ctaLabel="Start free"
        onStartSignup={onStartSignup}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Start free' }))
    expect(onStartSignup).toHaveBeenCalledTimes(1)
    expect(onStartSignup).toHaveBeenCalledWith('Pro')
  })
})
