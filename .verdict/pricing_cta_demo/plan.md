# Experiment Plan: `pricing_cta_demo`

- **Environment:** Development
- **Plan SHA-256:** `949689797c3cd40ce39ea126e5f0a52ef16c052a5c5a01a65a3c428642f288c5`
- **Hypothesis:** Changing the Pro card button from 'Start free' to 'Start 14-day free trial' raises signup_started by at least 15%.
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
