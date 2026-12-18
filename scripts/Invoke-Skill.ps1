<#
.SYNOPSIS
PowerShell runner for standalone skill repository pmg-retrospective-actionable-fixes.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pmg-retrospective-actionable-fixes'
)

$ErrorActionPreference = 'Stop'
$SkillId = '263'
$SkillSlug = 'pmg-retrospective-actionable-fixes'
$RepoUrl = 'https://github.com/vbc-official/pmg-retrospective-actionable-fixes.git'

$RequiredInputs = @(
    @{ Field = 'Sprint or Milestone Context'; Detail = 'Sprint goal outcome, planned vs. completed metrics, incidents, or major handoffs that occurred.' },
    @{ Field = 'Previous Retro Action Items'; Detail = 'Status of the 1 to 3 commitments made in the prior retrospective.' },
    @{ Field = 'Team Format & Duration'; Detail = 'Remote/hybrid/in-person setup, team size, and timebox (typically 45 to 60 minutes).' },
    @{ Field = 'Focus Theme (Optional)'; Detail = 'Specific lens if needed (e.g., QA bottlenecks, PR review speed, unclear requirements).' }
)
$Checklist = @(
    'Time-boxed 45-60 minute retro agenda with Prime Directive and prior-action review.',
    'Clustered theme summary with dot-vote results.',
    '1 to 3 SMART action items with Single Owner, Due Date, and Verification Signal.',
    'Links to backlog/process tickets created from the retro.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Facilitating Blameless Sprint Retrospectives With Tracked Action Items'
            Category = 'Product Management & Agile'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
