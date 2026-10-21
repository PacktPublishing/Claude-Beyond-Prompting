# `chapter-13/sdk/` — Optional TypeScript Companion

**Last verified against Agent SDK (TypeScript) `@anthropic-ai/claude-agent-sdk@0.3.207` (July 2026).**

This folder is **optional**. Chapter 13 is about **connected reach**: the workflow now needs
evidence that lives outside its reachable environment. Its "From Markdown to Code" pointer shows
that the connection the CLI declares in `.mcp.json` is, in the Agent SDK, a single option —
`mcpServers` — while the rest of the gather → act → verify loop is unchanged.

This `sdk/` track holds the Chapter 13 twin, its offline mock, and the three files carried forward:

| File | Chapter twin | What it shows |
| --- | --- | --- |
| `kamori-investigation.ts` | "From Markdown to Code" box + the connected investigation (Code 13.5–13.7) | The harness **crossing a system boundary**: `mcpServers` wires the Kamori log store into GATHER, so the agent queries live runtime evidence and correlates it with the repository — localizing **both** of Bug 3's faults (the key mismatch and the `mapped_text_missing` blank render) into a supported finding. |
| `mock-kamori-server.ts` | (support) | In-process stand-in for Kamori with the same tool names, so `kamori-investigation.ts` runs without Docker. Its fixtures use the book's example values (`trc_51y8un`, `trc_51yc4t`). |
| `validate-ticket.ts` | "From Markdown to Code" (Ch12: `allowedTools` + `permissionMode: "dontAsk"`) | The tool-backed **validation** step: `Read` plus `Bash` scoped to the validator command, `disallowedTools` for the write and web tools, everything else denied. |
| `bug-ticket-from-logs.ts` | The `query({...})` snippet + the `bug-ticket-from-logs` skill (Ch11) | The harness **loading this repository's control plane**: `settingSources` + `skills: "all"`. |
| `fix-bug.ts` | The gather → act → verify loop (Ch9/10) | The **same harness** driving the loop against the ToDo Mate app. |

## The one option that adds reach (`kamori-investigation.ts`)

The book's snippet:

```ts
const token = process.env.KAMORI_MCP_TOKEN;

query({
  prompt: "Investigate why an added task disappears after a reload",
  options: {
    mcpServers: { // connect the outside world
      kamori: {
        type: "http",
        url: "http://localhost:3111/mcp",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      },
    },
    allowedTools: [
      "Read", "Grep", "Glob",
      "mcp__kamori__list_services", "mcp__kamori__search_logs",
      "mcp__kamori__get_log", "mcp__kamori__trace_logs",
    ],
    disallowedTools: ["Write", "Edit", "Bash", "WebFetch", "WebSearch", "Agent"],
    permissionMode: "dontAsk", // read Kamori, don't change it
  },
});
```

`kamori-investigation.ts` uses the same options. It takes the URL from
`KAMORI_MCP_URL` (falling back to the in-process mock), adds the `headers` entry only
when `KAMORI_MCP_TOKEN` is set, and gives a longer prompt that asks for both faults.

- **`mcpServers`** is the whole connection: a name, a transport, and where the external server
  lives. The SDK manages the MCP client inside the host; Kamori keeps running as an external
  service with its own data. This is the chapter's point made runnable — *the loop did not change;
  only the sources available to GATHER did.*
- **`allowedTools`** now spans two sources — the repository (`Read`/`Grep`/`Glob`) and the connected
  log store (`mcp__kamori__*`). Both are read-only.
- **`disallowedTools`** removes the write, execute, and web tools from the run entirely.
- **`permissionMode: "dontAsk"`** denies anything unlisted, including a Kamori tool you leave off
  `allowedTools`, without a prompt. Extend the list when the investigation needs another tool.
  **Connection is not consequence**:
  querying Kamori crosses a boundary but changes nothing. If the finding leads to a fix, the
  Chapter 12 action boundaries govern that separate step.

### Local or remote is deployment, not architecture

Set `KAMORI_MCP_URL=http://localhost:3111/mcp` and `kamori-investigation.ts` connects to the
**local Dockerized Kamori**, the same endpoint the project declares in `.mcp.json`. Point it at a
shared or remote server instead (with `KAMORI_MCP_TOKEN` for bearer auth) and the option shape is
identical; the Kamori tools keep the same names. **Without `KAMORI_MCP_URL`, the script uses the
in-process mock** in `mock-kamori-server.ts`, so the connected shape stays runnable offline. A local
container is still an *external* MCP server from the host's point of view — process locality does
not change the client/server roles.

`mock-kamori-server.ts` uses the SDK's in-process **`sdk`** transport (`createSdkMcpServer` +
`tool`) and serves ToDo Mate Bug 3 fixtures for **both** faults: fault 1 (tasks vanish because
writes land on `write_key: "todo-items"` while reads come from `read_key: "tasks"`) and fault 2
(after the key is aligned, rows load but render blank — `mapped_text_missing: 1`, from a later
pre-seeded reload, `trace_id` `trc_51yc4t`). The runtime rows are *evidence*, not a verdict — the investigation still has to
correlate them with `todo-mate/src/store/taskStore.ts`.

## Setup

```bash
cd chapter-13/sdk
npm install
export ANTHROPIC_API_KEY=your-api-key   # the SDK reads this from the environment

# Optional — talk to a real Kamori instead of the in-process mock:
# export KAMORI_MCP_URL=http://localhost:3111/mcp
# export KAMORI_MCP_TOKEN=your-token     # only if the deployment requires auth
```

## Run

```bash
npm run kamori-investigation   # connected investigation: repo + Kamori evidence -> supported finding
npm run validate-ticket        # runs the deterministic validator under a bounded tool set
npm run bug-ticket             # loads this repo's CLAUDE.md + skills, drafts a bug ticket (read-only)
npm run fix-bug                # drives the gather -> act -> verify loop against ../todo-mate
```

The inline comments in each file label each line with the Chapter 13 concept it reflects
(connected reach, reach vs consequence, local vs remote deployment, evidence correlation).

## Obsolescence

The Agent SDK evolves. If an option name or message shape here no longer matches the current SDK,
trust the [current reference](https://code.claude.com/docs/en/agent-sdk/overview) over this code.
The durable skill is reading the reference and mapping the concept — not memorizing this API surface.
