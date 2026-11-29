# Experiment Cleanup: `pricing_cta_v4`

- **Decision:** `variant:trial_14d`
- **Data source:** `SIMULATED(seed=42)`
- **Results as of:** `2026-11-29T08:02:06.839804Z`

## Final Readout

| Metric | Value |
| --- | --- |
| Verdict | `SHIP` |
| Exposures | control: 641, trial_14d: 659 |
| SRM p-value | `0.6176172379855392` |
| Chance to win | 99.4% |
| Relative lift (95% CI) | +36.5% ([+8.0%, +65.0%]) |

## Approvals

- `plan` (soft) by `dhaanish` at 2026-11-29T07:56:01Z (`a990a4663a5a`)
- `diff` (soft) by `dhaanish` at 2026-11-29T07:56:38Z (`8bb3967bd8d1`)
- `ship` (soft) by `dhaanish` at 2026-11-29T08:02:29Z (`f5a974763ea4`)

## Ledger Summary

- `launch`: 2 Flagsmith CLI command(s)
- `provision`: 3 Flagsmith CLI command(s)
- `readout`: 2 Flagsmith CLI command(s)
- `ship`: 1 Flagsmith CLI command(s)

## Restore Commands

```bash
flagsmith flag update pricing_cta_v4 --value control --yes
```

## Code Changes

- Pro card button is now fixed at "Start 14-day free trial"; the `pricing_cta_v4` read is removed.
- `signup_started` is kept (Pro plan, on **Continue**), with events enabled, the persisted visitor identity, and flush on `pagehide`.

## Reviewer Notes

- **The decision rests on simulated traffic** with preset rates (control 20%, trial_14d 26%). It is not evidence of real visitor behaviour.
- `VITE_FLAGSMITH_EVENTS_URL` should be set for self-hosted Flagsmith. Event delivery from the React app has not been verified in a browser.
- No tests were added for the button label or the Pro-only event.
- Archive `pricing_cta_v4` only after this PR is merged.

## Test Plan

- [x] `npm test` (2/2 passed)
- [x] `npx tsc --noEmit`
- [x] `npm run build`
- [ ] In a browser, click **Continue** on the Pro plan and confirm `signup_started` arrives

🤖 Generated with [Claude Code](https://claude.com/claude-code)
