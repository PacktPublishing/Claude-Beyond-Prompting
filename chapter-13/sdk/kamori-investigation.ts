/**
 * kamori-investigation.ts
 *
 * "From Markdown to Code" (Chapter 13) — the code twin of the connected investigation.
 *
 * Chapter 13's shift is CONNECTED REACH: the workflow now needs evidence that lives
 * outside its reachable environment. Earlier chapters worked over evidence already
 * supplied to Claude; here the working environment retrieves the runtime evidence
 * itself. In the CLI that connection is declared in `.mcp.json`; in the Agent SDK it is
 * a single option — `mcpServers` — and everything else about the loop is unchanged.
 *
 *     query({
 *       prompt,
 *       options: {
 *         mcpServers: { kamori: { type: "http", url, headers } },
 *         allowedTools: [ ...repo tools, "mcp__kamori__search_logs", ... ],
 *         disallowedTools: [ "Write", "Edit", "Bash", ... ],
 *         permissionMode: "dontAsk",
 *       },
 *     })
 *
 * The lesson of the chapter is that the LOOP did not change — only the sources available
 * to GATHER did. The agent still inspects the repository (Read/Grep/Glob), but it can now
 * cross a system boundary to query Kamori's structured runtime evidence, then correlate the
 * two into a supported finding. MCP is the concrete mechanism; "connected workflow design"
 * is the broader idea.
 *
 * CONNECTION IS NOT CONSEQUENCE. Querying Kamori crosses a boundary but stays observational:
 * this run grants only read/search tools, removes write/execute/web tools (disallowedTools),
 * and denies everything else (permissionMode). No Edit, no Bash — the connection changes
 * REACH, not what the step may change. If the finding
 * leads to a fix, the Chapter 12 action boundaries govern that separate, later step.
 *
 * LOCAL OR REMOTE IS DEPLOYMENT, NOT ARCHITECTURE. Set KAMORI_MCP_URL to the local Dockerized
 * Kamori (the same http://localhost:3111/mcp the project declares in .mcp.json) or to a
 * shared/remote server — the option shape is identical, and the Kamori tools keep the same
 * names either way. Without KAMORI_MCP_URL, it falls back to the in-process mock server in
 * `mock-kamori-server.ts` so the connected shape stays runnable offline. A local container is still an *external* MCP
 * server from the host's point of view; process locality does not change the client/server
 * roles.
 *
 * Optional companion track; the book introduces the SDK from Part III. Safe to ignore until then.
 *
 * Run:  npm run kamori-investigation   (from this chapter-13/sdk/ folder, with ANTHROPIC_API_KEY set)
 *       Optionally: export KAMORI_MCP_URL=http://localhost:3111/mcp  (and KAMORI_MCP_TOKEN for auth)
 */
import { query } from "@anthropic-ai/claude-agent-sdk";
import { mockKamoriServer } from "./mock-kamori-server";

// THE PROJECT ROOT is one level up from sdk/. GATHER reads the repository from here —
// the ToDo Mate app lives at todo-mate/, so the agent can inspect
// todo-mate/src/store/taskStore.ts while it queries Kamori for what happened at runtime.
const PROJECT_ROOT = new URL("..", import.meta.url).pathname;

// THE ONE OPTION THAT ADDS REACH. This is the whole of the connection: a name, a transport,
// and where the external server lives. The SDK manages the MCP client inside the host; Kamori
// keeps running as an external service and keeps its own operational data.
//   - If KAMORI_MCP_URL is set, connect to the real Kamori MCP server over HTTP (local or remote).
//   - Otherwise, use the in-process mock so the connected investigation runs without Docker.
const kamoriUrl = process.env.KAMORI_MCP_URL;
const kamoriToken = process.env.KAMORI_MCP_TOKEN;
const kamori = kamoriUrl
  ? {
      type: "http" as const,
      url: kamoriUrl, // e.g. http://localhost:3111/mcp — the endpoint from .mcp.json
      // Remote/shared deployments may require bearer-token auth; local dev usually does not.
      ...(kamoriToken
        ? { headers: { Authorization: `Bearer ${kamoriToken}` } }
        : {}),
    }
  : mockKamoriServer; // in-process "sdk" transport — same tool names, no server to run

for await (const message of query({
  // THE INVESTIGATION-DRIVEN TASK. The prompt states a symptom and a boundary, not a tool
  // sequence — each observation decides the next query. This is the same request the chapter
  // makes at the CLI (Code 13.5): repository evidence permits hypotheses; runtime evidence
  // from Kamori is what establishes which one actually occurred. ToDo Mate Bug 3 has TWO
  // independent faults, and the runtime evidence for both already lives in Kamori — the second
  // only shows up in a later reload after the storage key was aligned.
  prompt:
    "Investigate two persistence symptoms in ToDo Mate. First: tasks disappear after a page " +
    "reload. Second: after the storage key is aligned so tasks survive the reload, they " +
    "reappear but render blank.\n" +
    "Inspect the repository (the app is under todo-mate/) and gather runtime evidence from " +
    "the connected Kamori log store. Correlate the two; do not modify the code.\n\n" +
    "For each symptom, identify the plausible code path, then confirm what happened at runtime " +
    "by querying Kamori — find the relevant storage events, read a representative row, and " +
    "reconstruct the request chain by trace_id where useful. The disappearance turns on the " +
    "read_key vs write_key; the blank render turns on mapped_text_missing on the post-fix read. " +
    "Preserve exact field values (service, level, received_at, trace_id, write_key/read_key, " +
    "item_count, mapped_text_missing, status).\n\n" +
    "Report a structured finding with these sections and stop before any repair. Under " +
    "'Supported finding', state BOTH faults separately:\n" +
    "## Observed runtime evidence\n" +
    "## Repository correlation\n" +
    "## Supported finding\n" +
    "## Remaining uncertainty\n" +
    "## Recommended next step",
  options: {
    cwd: PROJECT_ROOT,
    // CONNECT THE OUTSIDE WORLD. The whole connection is this one option.
    mcpServers: { kamori },
    // THE BOUNDED, OBSERVATIONAL TOOL SET. GATHER spans two sources now:
    //   REPOSITORY — Read/Grep/Glob inspect the code path (local reach).
    //   KAMORI     — the mcp__kamori__* tools query the connected log store (connected reach).
    // Both are read-only. There is no Edit and no Bash: the connection extends where evidence
    // can come from, not what this step is allowed to change.
    allowedTools: [
      "Read",
      "Grep",
      "Glob",
      "mcp__kamori__list_services", // which services are logging?
      "mcp__kamori__search_logs", // find the relevant storage events
      "mcp__kamori__get_log", // read one representative event in full
      "mcp__kamori__trace_logs", // reconstruct the request chain by trace_id
    ],
    // REMOVE WHAT THE RUN DOESN'T NEED. Nothing here writes, executes, or reaches the web,
    // so these tools are taken out of the run entirely — the same list as Chapter 12.
    disallowedTools: ["Write", "Edit", "Bash", "WebFetch", "WebSearch", "Agent"],
    // Deny anything unlisted outright instead of prompting — the Chapter 12 boundary, carried
    // forward: a connected capability is still bounded by the tool set the run grants.
    // A Kamori tool left off allowedTools is denied as well, without a prompt, so extend the
    // list when the investigation needs another tool.
    permissionMode: "dontAsk",
  },
})) {
  // The result exposes the EVIDENCE CHAIN, not just an answer: what the repository showed,
  // what Kamori returned, and how the two were correlated into a supported finding. Streaming
  // makes the connected gather observable before you review it.
  if (message.type === "assistant" && message.message?.content) {
    for (const block of message.message.content) {
      if ("text" in block)
        console.log(block.text); // reasoning + the structured finding
      else if ("name" in block) console.log(`Tool: ${block.name}`); // a repo or Kamori query
    }
  } else if (message.type === "result") {
    console.log(`Done: ${message.subtype}`);
  }
}
