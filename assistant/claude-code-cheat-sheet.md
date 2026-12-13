# Claude Code cheat sheet

The terminal side of the [MCP server](mcp-server.md): what you type to register, check, use and repair a Heisenware connection in Claude Code. The App Manager gives you the address and the lines; this page is what you do with them.

## Register once

```bash
claude mcp add --transport http heisenware <MCP address>
```

The address is on the App Manager's [AI clients](../app-manager/ai-clients.md) page, which also hands you this exact line. Then start Claude Code (restart it if it was open), type `/mcp`, choose **Authenticate**, and sign in with your App Manager login. Nothing is installed, and your local files stay out of reach: files travel through the workspace's shared files.

On an on-premise installation, start Claude Code with its certificate trusted: `NODE_EXTRA_CA_CERTS=<installation folder>/certs/heisenware-fullchain.pem claude`. See [Claude Code on-premise](../app-manager/ai-clients.md#claude-code-on-premise).

Run the line in the project folder you work in. Claude Code registers the server for that folder, its default scope; `--scope user` registers it for every folder instead.

The server's name is its workspace's: `heisenware` for the `default` workspace, `heisenware-<workspace>` for any other (`heisenware-assembly`, for a workspace named Assembly). The App Manager's lines carry the right one, so two workspaces can share one folder or one scope. This page writes `heisenware`; in another workspace read its name instead, in the commands, in the tool names and in the law's prompt (`/mcp__heisenware-assembly__platform-law`).

## Check

| Command | What it tells you |
| --- | --- |
| `claude mcp list` | Every registered server with its health. `✓ Connected` means it answered. |
| `claude mcp get heisenware` | The stored command or address, and the scope it lives in. |
| `/mcp` (inside a session) | The servers of this session: status, authentication, tools. |

## Use

* **Start a new session after registering.** Claude Code connects its servers when a session starts; a session that was already open never learns about a new server.
* **The law arrives by itself.** The platform law is the rulebook Claude builds by, and the server hands it over in sections: a tool that builds is refused once, Claude reads the sections it names with `get_platform_law` and calls the tool again. For the whole law in one piece, type `/mcp__heisenware__platform-law`, which the `/` menu lists as `/heisenware:platform-law (MCP)`.
* **Tools** are named `mcp__heisenware__<tool>`, for example `mcp__heisenware__create_app`; [MCP tools](mcp-tools.md) lists them. Claude Code asks before the first use of each, and _always allow_ remembers it for the project.

## Approve tools without the prompts

For a session: `/permissions`. For good, in `.claude/settings.json` of the project or `~/.claude/settings.json`:

```json
{
  "permissions": {
    "allow": ["mcp__heisenware__*"],
    "ask": [
      "mcp__heisenware__build_agent",
      "mcp__heisenware__delete_app",
      "mcp__heisenware__deploy_app",
      "mcp__heisenware__end_registration",
      "mcp__heisenware__reshape_data_model"
    ]
  }
}
```

Ask rules win over allow rules, so Claude Code asks you before every call of those five while everything else runs. They are the tools that cannot be undone and need your explicit `confirm: true` anyway, which Claude has to ask you for. Do not put them under `deny`: a deny rule blocks a tool, and Claude could not run it at all, not even with your go.

## Scripts and CI

```bash
echo "List the apps of this workspace" | claude -p --allowedTools "mcp__heisenware__*"
```

Put `--allowedTools` before the prompt or feed the prompt through stdin as above: the flag takes a list and would swallow a trailing prompt. `--output-format json` gives a machine-readable answer. For an isolated run, `--mcp-config <file> --strict-mcp-config` uses only the servers of that file. A slow start needs a longer wait: `MCP_TIMEOUT=60000 claude -p ...` (milliseconds).

## Move from a local MCP server

A local MCP server is no longer offered and will go ([MCP server](mcp-server.md#a-local-mcp-server-made-before)). One registered before keeps working for now. To move to the address:

```bash
claude mcp remove heisenware
claude mcp add --transport http heisenware <MCP address>
```

then start a new session, type `/mcp` and choose **Authenticate**. Without a scope, `remove` takes the entry from whichever scope holds it, also one registered with `--scope user` by an earlier line. Remove the local server's login under [Access](../app-manager/access.md) once nothing uses it.

## When something is off

| You see | Cause and fix |
| --- | --- |
| `MCP server heisenware already exists` | The name is taken, usually by an earlier registration. `claude mcp remove heisenware`, then add again. |
| `Unknown command: /mcp__heisenware__platform-law` | The server is not connected in this session: it was registered after the session started, in another folder, or it is still starting. Start a new session, give it a few seconds, check `/mcp`. |
| `✘ Failed to connect` in `claude mcp list` | Sign in again with `/mcp`, **Authenticate**: the connection may have been disconnected in the App Manager or have expired after 90 days unused. A local MCP server made before: move it to the address, see [above](#move-from-a-local-mcp-server). |
| It was fine yesterday, dead today | Same as above: someone disconnected it on the AI clients page, or it went unused for 90 days. Sign in again. |
| The server fails with `self signed certificate` | An on-premise installation's own certificate, which Claude Code does not trust. Start it with `NODE_EXTRA_CA_CERTS=<installation folder>/certs/heisenware-fullchain.pem claude`, see [Claude Code on-premise](../app-manager/ai-clients.md#claude-code-on-premise). |
| `… is not available on a read-only connection` | The connection may only read: _Only look_ was chosen when you signed in. Disconnect it on the AI clients page and sign in again with _Build apps_. |
| `… is irreversible and needs confirm: true` | Claude asked for a deploy, a deletion of a whole App, an end of a registration, a reshape of the data model or a native agent build. Tell it to go ahead on exactly that call, or do it in the UI yourself. |
| Slow or timing out at start | `MCP_TIMEOUT=60000 claude` gives the server a minute to answer. |
| You want to see what happens | `claude --debug mcp` prints the connection log. |
