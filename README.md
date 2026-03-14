# Solo Builder

8-persona advisory team for solo builders, packaged as a Claude Code plugin with MCP bridge for Claude.ai desktop.

## Personas

| Persona | Skill | Description |
|---------|-------|-------------|
| Head of Product | `product` | PRDs, feature scoping, roadmaps, prioritization |
| Head of Design | `design` | Design systems, UX, visual storytelling, DFII scoring |
| Head of Growth | `growth` | Analytics instrumentation, experiment design |
| Head of GTM | `gtm` | Launch strategy, positioning, content drafting |
| Head of QA | `testing` | TDD, test strategy, coverage auditing |
| Head of Security | `vibesec` | Scanning, hardening, threat modeling |
| CEO Review | `plan-ceo-review` | Founder-mode plan review, scope decisions |
| Eng Review | `plan-eng-review` | Architecture, data flow, execution planning |

## Usage

### Claude Code (Plugin)

```bash
claude --plugin-dir ~/Claude/projects/solo-builder
```

Then use slash commands:

```
/solo-builder:product
/solo-builder:design
/solo-builder:growth
/solo-builder:gtm
/solo-builder:testing
/solo-builder:vibesec
/solo-builder:plan-ceo-review
/solo-builder:plan-eng-review
```

### Claude.ai Desktop (MCP)

Add to `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "solo-builder": {
      "command": "npx",
      "args": ["tsx", "/Users/jsmacair/Claude/projects/solo-builder/mcp-server/index.ts"]
    }
  }
}
```

Restart Claude.ai desktop. Then:

- "List my solo builder skills" → calls `list_skills`
- "Activate the growth persona" → calls `activate_skill("growth")`

## Structure

```
solo-builder/
├── .claude-plugin/plugin.json    # Plugin manifest
├── skills/                       # SKILL.md files (source of truth)
│   ├── product/
│   ├── design/                   # Includes scripts/ + data/
│   ├── growth/
│   ├── testing/
│   ├── vibesec/
│   ├── gtm/
│   ├── plan-ceo-review/
│   └── plan-eng-review/
├── commands/                     # Slash-command shortcuts
├── mcp-server/                   # MCP bridge for Claude.ai desktop
│   ├── index.ts
│   ├── package.json
│   └── tsconfig.json
├── .mcp.json                     # MCP auto-config
└── README.md
```

## License

MIT
