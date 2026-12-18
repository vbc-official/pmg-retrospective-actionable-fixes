#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
