#!/usr/bin/env node
/**
 * Manfen SkillPack CI Validator
 * Validates skills-manifest.json, all SKILL.md files (frontmatter, line budget, required sections,
 * version baseline), and executes evals/cases.json (routing, budget, anti-hallucination).
 * Writes qa-evidence/validation-report.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const MANIFEST_PATH = path.join(ROOT, 'skills-manifest.json');
const SKILLS_DIR = path.join(ROOT, 'skills');
const EVALS_PATH = path.join(ROOT, 'evals', 'cases.json');
const REPORT_DIR = path.join(ROOT, 'qa-evidence');
const REPORT_PATH = path.join(REPORT_DIR, 'validation-report.json');

const MAX_LINES = 140;
const REQUIRED_SECTIONS = [
  '## When to use',
  '## Gotchas',
  '## Self-check',
  '## Version baseline',
];

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return null;
  const fm = {};
  for (const rawLine of match[1].split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
    fm[key] = val;
  }
  return fm;
}

function detectEngineRoute(input) {
  const files = new Set(input.files || []);
  const deps = new Set(input.packageDependencies || []);
  if (files.has('project.godot')) {
    return { engineAdapter: 'manfen-godot-gdscript', fallbackSkill: null };
  }
  if (deps.has('three') || deps.has('@threenative/core')) {
    return { engineAdapter: 'manfen-web-threejs', fallbackSkill: null };
  }
  if (deps.has('phaser') || deps.has('@phaser-ae/kernel')) {
    return { engineAdapter: 'manfen-web-phaser', fallbackSkill: null };
  }
  if (deps.has('pixi.js')) {
    return { engineAdapter: 'manfen-web-pixijs', fallbackSkill: null };
  }
  return { engineAdapter: null, fallbackSkill: 'manfen-8step-slice' };
}

function checkBudget(input, policy) {
  const domainCount = (input.domainSkills || []).length;
  const adapterCount = (input.engineAdapters || []).length;
  if (domainCount > policy.maxDomainSkillsPerPhase) {
    return { allowed: false, reason: 'domain_budget_exceeded' };
  }
  if (adapterCount > policy.maxEngineAdaptersPerPhase) {
    return { allowed: false, reason: 'engine_adapter_budget_exceeded' };
  }
  return { allowed: true, reason: null };
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const evals = JSON.parse(fs.readFileSync(EVALS_PATH, 'utf8'));
  const expectedDate = manifest.versionBaselines?.checkedAt || '2026-12-31';

  const manifestSkills = manifest.pillars.flatMap((p) => p.skills);
  const skillContents = new Map();
  const skillResults = [];
  let failures = 0;

  // 1. Validate every skill in manifest
  for (const skillId of manifestSkills) {
    const skillPath = path.join(SKILLS_DIR, skillId, 'SKILL.md');
    const errors = [];
    let lineCount = 0;
    let approxTokens = 0;

    if (!fs.existsSync(skillPath)) {
      errors.push(`Missing file: skills/${skillId}/SKILL.md`);
    } else {
      const content = fs.readFileSync(skillPath, 'utf8');
      skillContents.set(skillId, content);
      const lines = content.split(/\r?\n/);
      lineCount = lines.length;
      approxTokens = Math.ceil(content.length / 4);

      const fm = parseFrontmatter(content);
      if (!fm) {
        errors.push('Missing or malformed YAML frontmatter');
      } else {
        if (fm.name !== skillId) {
          errors.push(`Frontmatter name "${fm.name}" does not match directory "${skillId}"`);
        }
        if (!fm.description || fm.description.length < 20) {
          errors.push('Frontmatter description is missing or too short');
        }
      }

      if (lineCount > MAX_LINES) {
        errors.push(`Line count ${lineCount} exceeds budget (${MAX_LINES})`);
      }

      for (const section of REQUIRED_SECTIONS) {
        if (!content.includes(section)) {
          errors.push(`Missing required section: "${section}"`);
        }
      }

      if (!content.includes(expectedDate)) {
        errors.push(`Missing version baseline date "${expectedDate}"`);
      }
    }

    const passed = errors.length === 0;
    if (!passed) failures++;
    skillResults.push({
      skillId,
      passed,
      lineCount,
      approxTokens,
      errors,
    });
  }

  // Check for orphan skill folders not declared in manifest
  const orphanDirs = [];
  if (fs.existsSync(SKILLS_DIR)) {
    for (const entry of fs.readdirSync(SKILLS_DIR, { withFileTypes: true })) {
      if (entry.isDirectory() && !manifestSkills.includes(entry.name)) {
        orphanDirs.push(entry.name);
        failures++;
      }
    }
  }

  // 2. Run evals/cases.json
  const evalResults = [];
  for (const tc of evals.cases) {
    const errors = [];

    if (tc.type === 'routing') {
      const actual = detectEngineRoute(tc.input);
      if (actual.engineAdapter !== tc.expected.engineAdapter) {
        errors.push(`Expected engineAdapter=${tc.expected.engineAdapter}, got ${actual.engineAdapter}`);
      }
      if (actual.fallbackSkill !== tc.expected.fallbackSkill) {
        errors.push(`Expected fallbackSkill=${tc.expected.fallbackSkill}, got ${actual.fallbackSkill}`);
      }
    } else if (tc.type === 'budget') {
      const actual = checkBudget(tc.input, manifest.budgetPolicy);
      if (actual.allowed !== tc.expected.allowed) {
        errors.push(`Expected allowed=${tc.expected.allowed}, got ${actual.allowed}`);
      }
      if (tc.expected.reason && actual.reason !== tc.expected.reason) {
        errors.push(`Expected reason=${tc.expected.reason}, got ${actual.reason}`);
      }
    } else if (tc.type === 'anti_hallucination') {
      const doc = skillContents.get(tc.skillId);
      if (!doc) {
        errors.push(`Target skill "${tc.skillId}" not found`);
      } else {
        for (const mention of tc.requiredDocMentions || []) {
          if (!doc.includes(mention)) {
            errors.push(`Skill "${tc.skillId}" missing required guardrail mention: "${mention}"`);
          }
        }
      }

      const regex = new RegExp(tc.deprecatedPattern);
      if (!regex.test(tc.badSnippet)) {
        errors.push(`Deprecated pattern /${tc.deprecatedPattern}/ failed to flag badSnippet`);
      }
      if (regex.test(tc.goodSnippet)) {
        errors.push(`Deprecated pattern /${tc.deprecatedPattern}/ falsely flagged goodSnippet`);
      }
    } else {
      errors.push(`Unknown eval case type: ${tc.type}`);
    }

    const passed = errors.length === 0;
    if (!passed) failures++;
    evalResults.push({
      id: tc.id,
      category: tc.category,
      type: tc.type,
      passed,
      errors,
    });
  }

  const report = {
    brand: manifest.brand,
    project: manifest.project,
    version: manifest.version,
    validatedAt: new Date().toISOString(),
    baselineDate: expectedDate,
    summary: {
      totalSkills: manifestSkills.length,
      skillsPassed: skillResults.filter((r) => r.passed).length,
      orphanSkillDirs: orphanDirs,
      maxLinesAllowed: MAX_LINES,
      maxLinesObserved: Math.max(...skillResults.map((r) => r.lineCount), 0),
      totalEvalCases: evalResults.length,
      evalCasesPassed: evalResults.filter((r) => r.passed).length,
      totalFailures: failures,
      status: failures === 0 ? 'PASS' : 'FAIL',
    },
    skills: skillResults,
    evals: evalResults,
  };

  fs.mkdirSync(REPORT_DIR, { recursive: true });
  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2) + '\n', 'utf8');

  console.log(
    `[Manfen SkillPack Validator] ${report.summary.status} | ` +
    `Skills: ${report.summary.skillsPassed}/${report.summary.totalSkills} (max ${report.summary.maxLinesObserved}/${MAX_LINES} lines) | ` +
    `Evals: ${report.summary.evalCasesPassed}/${report.summary.totalEvalCases}`
  );

  if (failures > 0) {
    for (const r of skillResults.filter((x) => !x.passed)) {
      console.error(`  SKILL FAIL [${r.skillId}]: ${r.errors.join('; ')}`);
    }
    for (const d of orphanDirs) {
      console.error(`  ORPHAN SKILL DIR: skills/${d}`);
    }
    for (const e of evalResults.filter((x) => !x.passed)) {
      console.error(`  EVAL FAIL [${e.id}]: ${e.errors.join('; ')}`);
    }
    process.exit(1);
  }
}

main();
