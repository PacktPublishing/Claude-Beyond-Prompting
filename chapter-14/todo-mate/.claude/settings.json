{
  "permissions": {
    "ask": ["mcp__rcooni__create_issue"],
    "deny": [
      "Edit(/.claude/settings.json)",
      "Edit(/.claude/hooks/**)",
      "Edit(//**/bug-triage-from-evidence/check-required-ticket-fields.ts)"
    ]
  },
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "mcp__rcooni__create_issue",
        "hooks": [
          {
            "type": "command",
            "command": "node \"$CLAUDE_PROJECT_DIR/.claude/hooks/validate-rcooni-ticket.ts\"",
            "timeout": 30
          }
        ]
      }
    ]
  }
}
