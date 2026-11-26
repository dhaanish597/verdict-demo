#!/usr/bin/env python3
"""Simulated traffic generator for verdict-demo using the real Flagsmith Python SDK.

All output and metadata are explicitly labelled SIMULATED. Never prints keys.
"""

from __future__ import annotations

import argparse
import json
import os
import random
from pathlib import Path
from typing import Dict, Optional, Tuple

from flagsmith import Flagsmith
from flagsmith.analytics import EventProcessorConfig


def load_dotenv(path: Path) -> Dict[str, str]:
    values: Dict[str, str] = {}
    if not path.is_file():
        return values
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        values[key.strip()] = val.strip().strip('"').strip("'")
    return values


def parse_kv_floats(spec: str) -> Dict[str, float]:
    out: Dict[str, float] = {}
    if not spec:
        return out
    for item in spec.split(","):
        item = item.strip()
        if not item:
            continue
        k, v = item.split("=", 1)
        out[k.strip()] = float(v.strip())
    return out


def parse_guardrail(spec: str) -> Optional[Tuple[str, float]]:
    if not spec:
        return None
    name, rate = spec.split("=", 1)
    return name.strip(), float(rate.strip())


def build_clients(env_path: Path) -> Tuple[Flagsmith, Flagsmith]:
    cfg = load_dotenv(env_path)
    key = cfg.get("FLAGSMITH_ENVIRONMENT_KEY") or os.environ.get("FLAGSMITH_ENVIRONMENT_KEY", "")
    api_url = cfg.get("FLAGSMITH_API_URL") or os.environ.get(
        "FLAGSMITH_API_URL", "http://localhost:8800/api/v1/"
    )
    events_url = cfg.get("FLAGSMITH_EVENTS_URL") or os.environ.get(
        "FLAGSMITH_EVENTS_URL", "http://localhost:8800/api/"
    )
    if not key:
        raise RuntimeError("Missing FLAGSMITH_ENVIRONMENT_KEY in simulator/.env.local")
    live = Flagsmith(
        environment_key=key,
        api_url=api_url,
        enable_events=True,
        event_processor_config=EventProcessorConfig(
            events_api_url=events_url,
            max_buffer_items=1000,
            flush_interval_seconds=1.0,
        ),
    )
    peek = Flagsmith(environment_key=key, api_url=api_url, enable_events=False)
    return live, peek


def main() -> int:
    parser = argparse.ArgumentParser(description="SIMULATED Flagsmith experiment traffic generator")
    parser.add_argument("--flag", required=True)
    parser.add_argument("--event", required=True)
    parser.add_argument("--identities", type=int, default=300)
    parser.add_argument("--rates", default="control=0.20,trial_14d=0.26")
    parser.add_argument("--guardrail", default="")
    parser.add_argument("--seed", type=int, default=42)
    parser.add_argument("--run", default="1")
    parser.add_argument("--aa", action="store_true", help="Use control rate for every arm")
    parser.add_argument("--drop-exposures", default="", help="e.g. trial_14d=0.3 to trigger SRM")
    parser.add_argument("--env-file", default="simulator/.env.local")
    args = parser.parse_args()

    rates = parse_kv_floats(args.rates)
    if args.aa:
        base = rates.get("control", next(iter(rates.values()), 0.20))
        rates = {k: base for k in rates}
    drops = parse_kv_floats(args.drop_exposures)
    guardrail = parse_guardrail(args.guardrail)

    live, peek = build_clients(Path(args.env_file))
    rng = random.Random(args.seed)
    arm_counts: Dict[str, int] = {}
    conv_counts: Dict[str, int] = {}
    dropped_counts: Dict[str, int] = {}
    events_sent = 0

    try:
        for i in range(1, args.identities + 1):
            ident = f"sim-{args.run}-{i}"
            if drops:
                peek_val = str(peek.get_identity_flags(ident).get_feature_value(args.flag))
                drop_prob = drops.get(peek_val, 0.0)
                if drop_prob > 0 and rng.random() < drop_prob:
                    dropped_counts[peek_val] = dropped_counts.get(peek_val, 0) + 1
                    continue
            flag = live.get_experiment_flag(args.flag, identifier=ident)
            val = str(flag.value)
            arm_counts[val] = arm_counts.get(val, 0) + 1
            rate = rates.get(val, rates.get("control", 0.20))
            if rng.random() < rate:
                live.track_event(args.event, identifier=ident)
                conv_counts[val] = conv_counts.get(val, 0) + 1
                events_sent += 1
            if guardrail and rng.random() < guardrail[1]:
                live.track_event(guardrail[0], identifier=ident)
                events_sent += 1
            if i % 100 == 0:
                live.flush_events()
        live.flush_events()
    finally:
        live.close()
        peek.close()

    traffic_dir = Path(".verdict") / args.flag
    traffic_dir.mkdir(parents=True, exist_ok=True)
    meta = {
        "source": "SIMULATED",
        "seed": args.seed,
        "run": str(args.run),
        "identities": args.identities,
        "rates": rates,
        "aa": args.aa,
        "drop_exposures": drops,
        "arm_counts": arm_counts,
        "conversions": conv_counts,
        "dropped": dropped_counts,
        "events_sent": events_sent,
    }
    (traffic_dir / "traffic.json").write_text(
        json.dumps(meta, indent=2, sort_keys=True) + "\n", encoding="utf-8"
    )

    arms_str = ",".join(f"{k}:{v}" for k, v in sorted(arm_counts.items()))
    print(f"source=SIMULATED(seed={args.seed}) identities={sum(arm_counts.values())}/{args.identities}")
    print(f"events_sent={events_sent} conversions={conv_counts}")
    print(f"arms={arms_str}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
