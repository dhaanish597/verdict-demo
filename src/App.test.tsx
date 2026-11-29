import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

vi.mock('@flagsmith/flagsmith/react', () => ({
  useFlags: () => ({}),
}))

describe('App pricing page', () => {
  it('shows the 14-day free trial copy on the Pro card button', () => {
    render(<App />)

    expect(screen.getByRole('button', { name: 'Start 14-day free trial' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Start free' })).not.toBeInTheDocument()
  })
})
