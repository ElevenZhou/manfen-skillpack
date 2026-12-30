# Contributing to Manfen SkillPack / 参与贡献

Thank you for contributing to **Manfen SkillPack**! We welcome new skills, engine adapter updates, bug fixes, and anti-hallucination eval cases.

感谢参与 **Manfen SkillPack** 开源共建！欢迎提交新技能、引擎适配器更新、缺陷修复与反幻觉对抗评测用例。

---

## Adding or Updating a Skill / 新增或修改技能

1. **Create the skill directory / 创建技能目录**
   - Add `skills/<skill-id>/SKILL.md` (use kebab-case with the `manfen-` prefix, e.g., `skills/manfen-web-audio/SKILL.md`).
   - Register `<skill-id>` under the appropriate pillar in `skills-manifest.json` (orphan directories fail CI).

2. **Follow the SKILL.md budget & structure / 遵守篇幅与结构规范**
   - Include valid YAML frontmatter with `name` (exact match to `<skill-id>`) and a clear `description` (>= 20 chars).
   - Keep `SKILL.md` **under 120 lines** (hard CI ceiling: 140 lines) to protect agent context budgets.
   - Include all **4 required sections**:
     - `## When to use` — scope, triggers, and boundaries with sibling skills
     - `## Gotchas` — concrete version-specific pitfalls and deprecated API traps
     - `## Self-check` — runnable verification commands or objective checks
     - `## Version baseline` — must include the manifest baseline date (e.g., `2026-12-31`) and exact engine/tool versions

3. **Add an adversarial eval case / 补充反幻觉对抗评测用例**
   - Every new or updated skill must add at least one case in `evals/cases.json` (e.g., `type: "anti_hallucination"` with `requiredDocMentions`, `deprecatedPattern`, `badSnippet`, and `goodSnippet`, or `routing` / `budget` tests).
   - Keep the context budget rule intact: at most **3 domain skills + 1 engine adapter** per phase.

4. **Run the CI validator locally / 本地运行校验器**
   ```bash
   node scripts/validate-skills.mjs
   ```
   Ensure all skills and eval cases report `PASS` with 0 failures before opening a Pull Request.

---

## Pull Request Checklist / PR 提交清单

- [ ] `SKILL.md` is concise (< 120 lines) and includes all 4 required sections + version baseline date.
- [ ] Skill is registered in `skills-manifest.json`.
- [ ] Adversarial / regression eval case added in `evals/cases.json`.
- [ ] `node scripts/validate-skills.mjs` passes locally.
- [ ] No untrusted shell commands, hidden prompts, or credential exfiltration patterns (see `SECURITY.md`).
