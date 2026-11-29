# Experiment Cleanup: `pricing_cta_demo`

- **Decision:** `variant:trial_14d`
- **Data source:** `SIMULATED(seed=42)`
- **Results as of:** `2026-11-29T08:32:45.454889Z`

## Final Readout

| Metric | Value |
| --- | --- |
| Verdict | `SHIP` |
| Exposures | control: 1495, trial_14d: 1505 |
| SRM p-value | `0.8551321405847059` |
| Chance to win | 100.0% |
| Relative lift (95% CI) | +33.3% ([+15.1%, +51.4%]) |

## Approvals

- `plan` (soft) by `dhaanish` at 2026-11-29T08:26:37Z (`949689797c3c`)
- `diff` (soft) by `dhaanish` at 2026-11-29T08:28:16Z (`95f3e8bdd98f`)
- `ship` (soft) by `dhaanish` at 2026-11-29T08:36:48Z (`b099367cb59c`)

## Ledger Summary

- `launch`: 2 Flagsmith CLI command(s)
- `provision`: 3 Flagsmith CLI command(s)
- `readout`: 2 Flagsmith CLI command(s)
- `ship`: 1 Flagsmith CLI command(s)

## Restore Commands

```bash
flagsmith flag update pricing_cta_demo --value control --yes
```

> **Caution:** this decision is based on `SIMULATED` traffic (seed 42, simulator rates control=0.20, trial_14d=0.26). It is not evidence about real users.

## Changes against `run-1`

- The Pro card button now always reads "Start 14-day free trial"; the experiment flag read is removed.
- `signup_started` is kept as a product event, fired on **Continue** in the signup modal for the Pro plan.
- To support that event, `main.tsx` identifies visitors with the persisted ID, enables SDK events and flushes on `pagehide`. This instrumentation was not previously committed to `run-1`.
- Set `VITE_FLAGSMITH_EVENTS_URL` when self-hosting; otherwise the SDK uses its default events endpoint.

## Known limitations

- The new event tracking has no automated test, and event delivery from the browser app has not been verified (simulated traffic used the Python SDK).
- Existing behaviour, not changed here: after one Continue, reopening the signup modal still shows "Signup started".

## Test plan

- [x] `npm test` (2 passed)
- [x] `tsc --noEmit`
- [x] `npm run build`
- [ ] In a browser, click Pro, then Continue, and confirm `signup_started` arrives in Flagsmith
- [ ] After merge, archive the `pricing_cta_demo` flag

🤖 Generated with [Claude Code](https://claude.com/claude-code)
