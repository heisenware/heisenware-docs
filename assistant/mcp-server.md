---
description: >-
  How your own AI client gets the platform's tools: the workspace's MCP address, what it serves, and what became of the local MCP server.
---

# MCP server

The Heisenware **MCP server** lets you drive the platform from **your own AI client**: Claude, ChatGPT, Microsoft Copilot, Gemini, Claude Code, or any client that speaks the [Model Context Protocol](https://modelcontextprotocol.io). Your client gets the same tools the [assistant](README.md) uses, listed on [MCP tools](mcp-tools.md): creating Apps, wiring executors, placing widgets, verifying the result. You spend your own AI subscription, and nothing runs through Heisenware's models.

## The MCP address

Every workspace serves its tools at its **MCP address**, `https://<platform host>/<account>.<workspace>/mcp`. There is nothing to install: you paste the address into your client and sign in with your App Manager login, and the client works in the workspace **as you, with your rights**, until you disconnect it.

This one way serves every client: those in their vendor's cloud, such as claude.ai, ChatGPT, Microsoft 365 Copilot or Le Chat, and those on your own computer, such as Claude Code, Claude Desktop, Codex or GitHub Copilot in VS Code.

[AI clients](../app-manager/ai-clients.md), **MCP** in the App Manager's menu, is the page for it: the address, the steps per client, signing in, what a connection may do, the [App sign-ins](../app-manager/ai-clients.md#app-sign-ins) of a connection, and every connection with a way to end it. On an installation inside a company network that is not published, Claude Desktop connects [through mcp-remote](../app-manager/ai-clients.md#claude-desktop-inside-your-network) on your computer. The terminal side of Claude Code is on the [Claude Code cheat sheet](claude-code-cheat-sheet.md).

## The platform law comes first

The tools describe themselves, but building a good App follows rules no single tool can carry: how triggers, wires and variables relate, when to verify, how to treat files and credentials. That is the [platform law](README.md#what-it-builds-by). You do not have to load it: the server hands it to your AI client in the law's own sections, where they are needed.

* **The tool `get_platform_law`** answers the law's front page: the mental model, the sections, and the tools that build on each. The server's connection instructions tell every client to call it before its first build action. With a section's number it answers that section, with a tool's name everything that tool builds on.
* **A tool that builds asks for its sections itself.** Until your client has read the sections a tool builds on, the tool does not run. It names them, the client reads them with `get_platform_law` and calls the tool again. You see a first call that is refused and then repeated: that is the law arriving, not an error. A tool that lists, describes or reads values asks for nothing, and neither does one that only takes something away or stops.
* **The whole text in one piece** is the prompt `platform-law` and the resource `heisenware://law/platform-law`. Claude Code turns the prompt into the command `/mcp__heisenware__platform-law` (`/mcp__heisenware-<workspace>__platform-law` outside the default workspace), Claude Desktop lists it in the attachment menu. A client that took one of them is asked for no section.

What a client has read counts for its connection until nobody has used it for twelve hours. After that, or after an update of the platform, a tool asks for its sections again.

Two more kinds of knowledge come as resources: a widget's binding contract as `heisenware://widgets/<type>/manifest`, and a connector's domain guide as `heisenware://connectors/<class>/guide`. The tools `get_widget_manifest` and `get_connector_guide` answer the same text for clients that read no resources.

## Your files

The workspace has no access to the files on your computer, nor to your AI client's: files travel through the workspace's shared files. `export_app` keeps a bundle there, `fetch_shared_file` and `open_file` hand a file to your client, and `upload_shared_file` brings one in. [Files](../app-manager/ai-clients.md#files) says how a file gets in and out.

## Visual verification

`layout_lint` and `screenshot` render your App in a headless browser on the platform, so a screenshot shows the widgets with their live values, and the picture comes to your client. `use_app` clicks and types in the App like a member, presses a button inside a widget by its label, such as a form's submit button, and says so when a click pressed nothing.

An App that asks its users to sign in opens for your client in its released version as one of its users, once that user is granted to the connection as an [App sign-in](../app-manager/ai-clients.md#app-sign-ins). A kiosk login names its device.

## A local MCP server made before

Until now, a member could also run the tools as a **local MCP server**: a package on their own computer, with a login of the workspace inside. It is no longer offered, and it will go: the MCP address now serves every client, also inside a company network.

A local MCP server made before keeps working for now. [Access](../app-manager/access.md) lists it as *AI client on a PC (local MCP server, goes away)*, where it can be switched off or removed. Move its client to the MCP address:

* **Claude Code**: `claude mcp remove heisenware`, then the line the AI clients page gives, see the [Claude Code cheat sheet](claude-code-cheat-sheet.md#register-once).
* **Claude Desktop**: its connector, as on claude.ai, or inside a company network [mcp-remote](../app-manager/ai-clients.md#claude-desktop-inside-your-network).
* **Any other client**: the address, as the AI clients page says for it.

Bundles and screenshots then no longer land on your disk; they go through the workspace's shared files, as above. Remove the local server's login under Access once nothing uses it.

{% hint style="info" %}
#### Which tools are there?

[MCP tools](mcp-tools.md) lists all of them, generated from the code, with what each one changes and what needs your explicit go. Your AI client can list them too: every tool carries its own description.
{% endhint %}
