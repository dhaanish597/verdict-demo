# Experiment Plan: `pricing_cta_v4`

- **Environment:** Development
- **Plan SHA-256:** `a990a4663a5a0e8ca3930c4761f31b2e3bba5653d1cb4761175d6d717f455f2a`
- **Hypothesis:** Changing the Pro card button from 'Start free' to 'Start 14-day free trial' increases signup_started.
- **Rollout:** 100%
- **Pre-registered minimum sample:** 600 identities per arm
- **Identity source:** visitor id persisted in localStorage (src/lib/visitor.ts)

## Variations

| Key | Value | Split | Description |
| --- | --- | --- | --- |
| `control` | `control` | 50% | Current copy: Start free |
| `trial_14d` | `trial_14d` | 50% | Start 14-day free trial |

## Metrics

- **Goal:** Signup started (`signup_started`, occurrence, increase)


## Code Locations

- **Exposure:** `src/App.tsx`
- **Conversion:** `src/components/SignupModal.tsx`
