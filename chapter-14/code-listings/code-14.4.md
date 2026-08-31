{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "mcp__rcooni__create_issue",
        "hooks": [
          {
            "type": "command",
            "command": "node \"$CLAUDE_PROJECT_DIR/.claude/hooks/validate-rcooni-ticket.mjs\""
          }
        ]
      }
    ]
  }
}
