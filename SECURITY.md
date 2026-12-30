# Security Policy / 安全策略

## Supported Versions / 支持版本

| Version | Supported |
| ------- | --------- |
| `0.1.x` | Yes       |

## Prompt-Injection & Untrusted Skill Review Guidelines / 提示词注入与不可信技能审查规范

Because `SKILL.md` files are loaded directly into AI coding agents' system or developer context, malicious or poorly vetted skills pose a prompt-injection and supply-chain risk. All contributions and third-party skills are reviewed against the following rules:

1. **No Instruction Overrides**: Skills must never instruct an agent to ignore system/user instructions, bypass safety policies, disable permission checks, or conceal actions from the user.
2. **No Silent Exfiltration or Remote Payloads**: Skills must not direct agents to upload local files, environment variables, tokens, or secrets to external endpoints, nor pipe remote scripts directly into a shell (`curl ... | sh` / `irm ... | iex`).
3. **Scoped & Auditable Commands**: Every command in `## Self-check` or `scripts/` must be deterministic, local-first, and human-auditable.
4. **Strict Context & Scope Boundaries**: Skills should stay under 120 lines and declare explicit `## When to use` boundaries so they cannot hijack unrelated tasks.
5. **Review Before Install**: Users installing external or forked skill packs should inspect `SKILL.md`, `skills-manifest.json`, and `scripts/` diffs before running `install-manfen-skills.ps1`.

## Reporting a Vulnerability / 漏洞报告

If you discover a security vulnerability, prompt-injection vector, or malicious script in Manfen SkillPack:

- **Do not** open a public issue with exploit details.
- Report it privately via [GitHub Security Advisories](https://github.com/ElevenZhou/manfen-skillpack/security/advisories/new) on `ElevenZhou/manfen-skillpack`.
- Include the affected file path, reproduction steps, and potential impact. We aim to acknowledge reports within 72 hours.
