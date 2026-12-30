## Summary / 变更说明
Briefly describe what this PR adds, fixes, or updates.

## Type of Change / 变更类型
- [ ] New skill (`skills/manfen-*/SKILL.md`)
- [ ] Skill update / version baseline refresh
- [ ] New or updated eval case (`evals/cases.json`)
- [ ] Validator / installer / CI / documentation

## Checklist / 提交检查
- [ ] Every new/edited `SKILL.md` is under 120 lines and contains all 4 required sections (`## When to use`, `## Gotchas`, `## Self-check`, `## Version baseline`).
- [ ] `skills-manifest.json` updated (no orphan skill directories).
- [ ] Added or updated eval case(s) in `evals/cases.json` (including adversarial anti-hallucination coverage).
- [ ] Ran `node scripts/validate-skills.mjs` locally and confirmed `PASS`.
- [ ] Reviewed against `SECURITY.md` (no prompt-injection patterns or untrusted remote execution).
