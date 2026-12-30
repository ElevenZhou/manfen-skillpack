<#
.SYNOPSIS
    Install Manfen SkillPack into a target game project's .agents/skills/ directory
    and idempotently configure the manfen-router auto-trigger line in AGENTS.md.
.EXAMPLE
    .\install-manfen-skills.ps1 -TargetDir "C:\dev\my-game"
#>
[CmdletBinding(SupportsShouldProcess = $true)]
param(
    [Parameter(Mandatory = $true)]
    [ValidateNotNullOrEmpty()]
    [string]$TargetDir,

    [switch]$Force,
    [switch]$SkipAgentsMd
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PackRoot = Split-Path -Parent $ScriptDir
$SourceSkillsDir = Join-Path $PackRoot 'skills'
$ManifestPath = Join-Path $PackRoot 'skills-manifest.json'

if (-not (Test-Path -LiteralPath $ManifestPath)) {
    throw "Cannot find skills-manifest.json at: $ManifestPath"
}
if (-not (Test-Path -LiteralPath $SourceSkillsDir)) {
    throw "Cannot find skills directory at: $SourceSkillsDir"
}

$ResolvedTarget = [System.IO.Path]::GetFullPath($TargetDir)
if (-not (Test-Path -LiteralPath $ResolvedTarget)) {
    if ($PSCmdlet.ShouldProcess($ResolvedTarget, 'Create target project directory')) {
        New-Item -ItemType Directory -Path $ResolvedTarget -Force | Out-Null
    }
}

$DestSkillsDir = Join-Path (Join-Path $ResolvedTarget '.agents') 'skills'
if (-not (Test-Path -LiteralPath $DestSkillsDir)) {
    if ($PSCmdlet.ShouldProcess($DestSkillsDir, 'Create .agents/skills directory')) {
        New-Item -ItemType Directory -Path $DestSkillsDir -Force | Out-Null
    }
}

$Manifest = Get-Content -LiteralPath $ManifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
$SkillIds = @()
foreach ($Pillar in $Manifest.pillars) {
    $SkillIds += $Pillar.skills
}

$InstalledCount = 0
foreach ($SkillId in $SkillIds) {
    $SrcDir = Join-Path $SourceSkillsDir $SkillId
    $DstDir = Join-Path $DestSkillsDir $SkillId

    if (-not (Test-Path -LiteralPath (Join-Path $SrcDir 'SKILL.md'))) {
        throw "Missing SKILL.md for '$SkillId' in $SrcDir"
    }

    if ((Test-Path -LiteralPath $DstDir) -and (-not $Force)) {
        if ($PSCmdlet.ShouldProcess($DstDir, "Update skill '$SkillId'")) {
            Copy-Item -LiteralPath (Join-Path $SrcDir 'SKILL.md') -Destination (Join-Path $DstDir 'SKILL.md') -Force
        }
    } else {
        if ($PSCmdlet.ShouldProcess($DstDir, "Install skill '$SkillId'")) {
            if (Test-Path -LiteralPath $DstDir) {
                Remove-Item -LiteralPath $DstDir -Recurse -Force
            }
            Copy-Item -LiteralPath $SrcDir -Destination $DstDir -Recurse -Force
        }
    }
    $InstalledCount++
}

$RouterLine = 'For any game-development task, load `manfen-router` first and load at most 3 domain skills + 1 engine adapter per phase.'
$AgentsPath = Join-Path $ResolvedTarget 'AGENTS.md'
$AgentsStatus = 'skipped'

if (-not $SkipAgentsMd) {
    if (Test-Path -LiteralPath $AgentsPath) {
        $Existing = Get-Content -LiteralPath $AgentsPath -Raw -Encoding UTF8
        if ($null -eq $Existing) { $Existing = '' }
        if ($Existing -match 'manfen-router') {
            $AgentsStatus = 'already-configured'
        } else {
            if ($PSCmdlet.ShouldProcess($AgentsPath, 'Append manfen-router auto-trigger rule')) {
                $Trimmed = $Existing.TrimEnd("`r", "`n")
                $Updated = if ($Trimmed.Length -gt 0) {
                    "$Trimmed`r`n`r`n$RouterLine`r`n"
                } else {
                    "$RouterLine`r`n"
                }
                [System.IO.File]::WriteAllText($AgentsPath, $Updated, (New-Object System.Text.UTF8Encoding($false)))
            }
            $AgentsStatus = 'updated'
        }
    } else {
        if ($PSCmdlet.ShouldProcess($AgentsPath, 'Create AGENTS.md with manfen-router rule')) {
            $Initial = "# AGENTS.md`r`n`r`n$RouterLine`r`n"
            [System.IO.File]::WriteAllText($AgentsPath, $Initial, (New-Object System.Text.UTF8Encoding($false)))
        }
        $AgentsStatus = 'created'
    }
}

Write-Host "[Manfen SkillPack] Installed $InstalledCount skills into $DestSkillsDir (AGENTS.md: $AgentsStatus)"
