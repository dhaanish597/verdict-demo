import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

const PRO_CTA_LABEL = 'Start 14-day free trial'

const { trackEvent } = vi.hoisted(() => ({
  trackEvent: vi.fn(),
}))

vi.mock('@flagsmith/flagsmith/react', () => ({
  useFlags: () => ({}),
  useFlagsmith: () => ({ trackEvent }),
}))

async function startSignup(planName: string, ctaLabel: string) {
  const user = userEvent.setup()
  await user.click(screen.getByRole('button', { name: ctaLabel }))
  const dialog = screen.getByRole('dialog', { name: `Sign up for ${planName}` })
  await user.click(within(dialog).getByRole('button', { name: 'Continue' }))
}

describe('App signup', () => {
  beforeEach(() => {
    trackEvent.mockReset()
  })

  it('offers the 14-day free trial on the Pro button', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: PRO_CTA_LABEL })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Start free' })).not.toBeInTheDocument()
  })

  it('tracks signup_started when a Pro signup is continued', async () => {
    render(<App />)

    await startSignup('Pro', PRO_CTA_LABEL)

    expect(trackEvent).toHaveBeenCalledTimes(1)
    expect(trackEvent).toHaveBeenCalledWith('signup_started')
  })

  it('does not track when the Pro button only opens the dialog', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: PRO_CTA_LABEL }))

    expect(trackEvent).not.toHaveBeenCalled()
  })

  it.each([
    ['Starter', 'Get Starter'],
    ['Enterprise', 'Contact sales'],
  ])('does not track a %s signup', async (planName, ctaLabel) => {
    render(<App />)

    await startSignup(planName, ctaLabel)

    expect(trackEvent).not.toHaveBeenCalled()
  })
})
