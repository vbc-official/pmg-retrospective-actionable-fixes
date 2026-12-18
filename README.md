# Facilitating Blameless Sprint Retrospectives With Tracked Action Items (Điều phối Sprint Retrospective không đổ lỗi với đầu việc cải tiến cụ thể)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-retrospective-actionable-fixes` | **License:** MIT

- **EN:** Facilitates psychologically safe, blameless sprint retrospectives that uncover systemic root causes rather than surface symptoms and convert insights into 1 to 3 owned, time-bound process experiments.
- **VI:** **Điều phối Sprint Retrospective không đổ lỗi với đầu việc cải tiến cụ thể** - Tổ chức buổi nhìn lại sprint an toàn tâm lý, không đổ lỗi để tìm ra nguyên nhân gốc rễ mang tính hệ thống và chuyển hóa thành 1 đến 3 thử nghiệm cải tiến quy trình có người phụ trách và thời hạn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Facilitating Blameless Sprint Retrospectives With Tracked Action Items** (**Điều phối Sprint Retrospective không đổ lỗi với đầu việc cải tiến cụ thể**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Ending a sprint, major release, or project milestone where the team needs to inspect and improve how it works.
- Refreshing stale retrospectives where the same complaints repeat every two weeks with zero follow-through.
- Running a blameless post-delivery review after a rocky launch or missed sprint goal.
- Gathering honest, balanced feedback across distributed or quiet team members.

**Sample Prompts (EN / VI):**
- *"Use `pmg-retrospective-actionable-fixes` to execute Facilitating Blameless Sprint Retrospectives With Tracked Action Items for my current project."*
- *"Áp dụng skill `pmg-retrospective-actionable-fixes` (Điều phối Sprint Retrospective không đổ lỗi với đầu việc cải tiến cụ thể) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Facilitating Blameless Sprint Retrospectives With Tracked Action Items."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Assume every team member did the best job they could given what they knew, their skills, and the constraints at the time.
- Focus on systems, tooling, and handoffs rather than blaming individuals.
- Limit action items to 1 to 3 concrete experiments with a single owner and a due date; 10 vague actions mean zero get done.
- Always review previous retro action items at the start of the next retro to prove accountability.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Sprint or Milestone Context** | Sprint goal outcome, planned vs. completed metrics, incidents, or major handoffs that occurred. |
| **Previous Retro Action Items** | Status of the 1 to 3 commitments made in the prior retrospective. |
| **Team Format & Duration** | Remote/hybrid/in-person setup, team size, and timebox (typically 45 to 60 minutes). |
| **Focus Theme (Optional)** | Specific lens if needed (e.g., QA bottlenecks, PR review speed, unclear requirements). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Sprint or Milestone Context": "<Sprint goal outcome, planned vs. completed metri>",
  "Previous Retro Action Items": "<Status of the 1 to 3 commitments made in the pri>",
  "Team Format & Duration": "<Remote/hybrid/in-person setup, team size, and ti>",
  "Focus Theme (Optional)": "<Specific lens if needed (e.g., QA bottlenecks, P>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Set the Stage and Check Prior Actions
  - Restate the Prime Directive (blameless assumption) and review last sprint's action items as Done, In Progress, or Dropped.
  - Share 2 to 3 objective sprint facts (goal met/missed, carryover count, unplanned bugs) to ground discussion.

### Step 2: Gather Data Silently First
  - Give everyone 5 to 7 minutes of silent writing using a structured format (Start/Stop/Continue, 4Ls, or Sailboat).
  - Keep cards anonymous or non-attributable when sensitive cross-team friction exists.

### Step 3: Group Themes and Vote on Leverage
  - Cluster similar sticky notes into 4 to 6 distinct themes and briefly clarify any ambiguous cards.
  - Run dot voting (2 to 3 votes per person) to pick the top 2 highest-leverage themes to discuss deeply.

### Step 4: Run 5-Whys Root Cause Analysis
  - Ask 'Why did this happen?' recursively to move past symptoms ('PRs are slow') to systemic causes ('PRs average 900 lines with no size norm').
  - Brainstorm small, reversible experiments the team can test in the very next sprint.

### Step 5: Commit to 1-3 Tracked Action Items
  - Convert winning fixes into tickets or tracked actions with: Specific Change, Single Owner, Target Date, and Success Signal.
  - Close by asking the team for a 1-to-5 confidence score on the upcoming sprint's process.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Action Cap: Never leave a retro with more than 3 action items; prioritize depth over a laundry list.
- Single-Owner Rule: Every action item must have exactly 1 named owner ('The Team' owns nothing).
- Silent Brainstorming First: Always collect written input before open floor discussion to prevent anchoring by the loudest voice.
- Experiment Framing: Phrase process changes as 2-sprint trials ('Let's test X for 2 sprints and measure Y') to reduce resistance.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Turning the retro into a venting session with zero concrete action items or owners.
- [!] Never checking last sprint's action items, teaching the team that retros are performative.
- [!] Allowing managers or loudest voices to dominate discussion while junior engineers stay silent.
- [!] Creating giant, unachievable action items like 'Improve communication across the company' instead of 'Add a 15-min API sync on Tuesdays'.

### Verification Checklist
- [ ] Time-boxed 45-60 minute retro agenda with Prime Directive and prior-action review.
- [ ] Clustered theme summary with dot-vote results.
- [ ] 1 to 3 SMART action items with Single Owner, Due Date, and Verification Signal.
- [ ] Links to backlog/process tickets created from the retro.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-retrospective-actionable-fixes.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-retrospective-actionable-fixes` (Windows) or `~/.gemini/config/plugins/pmg-retrospective-actionable-fixes` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-retrospective-actionable-fixes/` into `.agents/skills/pmg-retrospective-actionable-fixes` or `.claude/skills/pmg-retrospective-actionable-fixes`.

### Repository Layout / Cấu trúc tệp
```text
pmg-retrospective-actionable-fixes/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-retrospective-actionable-fixes/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
