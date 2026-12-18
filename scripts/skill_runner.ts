import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
