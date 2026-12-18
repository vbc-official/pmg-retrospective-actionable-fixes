#!/usr/bin/env python3
"""Python runner and input validator for pmg-retrospective-actionable-fixes."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "263",
  "slug": "pmg-retrospective-actionable-fixes",
  "title": "Facilitating Blameless Sprint Retrospectives With Tracked Action Items",
  "description": "Facilitates psychologically safe, blameless sprint retrospectives that uncover systemic root causes rather than surface symptoms and convert insights into 1 to 3 owned, time-bound process experiments.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Sprint or Milestone Context",
      "detail": "Sprint goal outcome, planned vs. completed metrics, incidents, or major handoffs that occurred."
    },
    {
      "field": "Previous Retro Action Items",
      "detail": "Status of the 1 to 3 commitments made in the prior retrospective."
    },
    {
      "field": "Team Format & Duration",
      "detail": "Remote/hybrid/in-person setup, team size, and timebox (typically 45 to 60 minutes)."
    },
    {
      "field": "Focus Theme (Optional)",
      "detail": "Specific lens if needed (e.g., QA bottlenecks, PR review speed, unclear requirements)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Set the Stage and Check Prior Actions",
      "actions": [
        "Restate the Prime Directive (blameless assumption) and review last sprint's action items as Done, In Progress, or Dropped.",
        "Share 2 to 3 objective sprint facts (goal met/missed, carryover count, unplanned bugs) to ground discussion."
      ]
    },
    {
      "stepTitle": "Gather Data Silently First",
      "actions": [
        "Give everyone 5 to 7 minutes of silent writing using a structured format (Start/Stop/Continue, 4Ls, or Sailboat).",
        "Keep cards anonymous or non-attributable when sensitive cross-team friction exists."
      ]
    },
    {
      "stepTitle": "Group Themes and Vote on Leverage",
      "actions": [
        "Cluster similar sticky notes into 4 to 6 distinct themes and briefly clarify any ambiguous cards.",
        "Run dot voting (2 to 3 votes per person) to pick the top 2 highest-leverage themes to discuss deeply."
      ]
    },
    {
      "stepTitle": "Run 5-Whys Root Cause Analysis",
      "actions": [
        "Ask 'Why did this happen?' recursively to move past symptoms ('PRs are slow') to systemic causes ('PRs average 900 lines with no size norm').",
        "Brainstorm small, reversible experiments the team can test in the very next sprint."
      ]
    },
    {
      "stepTitle": "Commit to 1-3 Tracked Action Items",
      "actions": [
        "Convert winning fixes into tickets or tracked actions with: Specific Change, Single Owner, Target Date, and Success Signal.",
        "Close by asking the team for a 1-to-5 confidence score on the upcoming sprint's process."
      ]
    }
  ],
  "rules": [
    "Action Cap: Never leave a retro with more than 3 action items; prioritize depth over a laundry list.",
    "Single-Owner Rule: Every action item must have exactly 1 named owner ('The Team' owns nothing).",
    "Silent Brainstorming First: Always collect written input before open floor discussion to prevent anchoring by the loudest voice.",
    "Experiment Framing: Phrase process changes as 2-sprint trials ('Let's test X for 2 sprints and measure Y') to reduce resistance."
  ],
  "pitfalls": [
    "Turning the retro into a venting session with zero concrete action items or owners.",
    "Never checking last sprint's action items, teaching the team that retros are performative.",
    "Allowing managers or loudest voices to dominate discussion while junior engineers stay silent.",
    "Creating giant, unachievable action items like 'Improve communication across the company' instead of 'Add a 15-min API sync on Tuesdays'."
  ],
  "checklist": [
    "Time-boxed 45-60 minute retro agenda with Prime Directive and prior-action review.",
    "Clustered theme summary with dot-vote results.",
    "1 to 3 SMART action items with Single Owner, Due Date, and Verification Signal.",
    "Links to backlog/process tickets created from the retro."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
