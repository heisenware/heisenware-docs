---
description: >-
  Every login of the workspace in one table: what it is, whether it is online, where it was made, and how to switch it off or remove it.
---

# Access

Everything that signs in to a workspace from outside has a **login**: a device or system that speaks MQTT, a program with an API key, a machine's native agent, an add-on. Each login is made where it is used, and **Access** in the App Manager's menu shows all of them in one table, so you see at a glance what can get in and switch off what should no longer.

<figure><img src="../.gitbook/assets/manager-access.png" alt="The Access screen: a table of the workspace's logins with their name and status dot, what each is, how it is doing now and the page it was made in"><figcaption></figcaption></figure>

## Where a login is made

| A login for | Is made on | It is called there |
| --- | --- | --- |
| a device or system that speaks MQTT | [MQTT & UNS](mqtt-and-uns.md#devices-and-systems) | *Devices and systems* |
| a program of your own | [Developers](developers.md) | *API keys* |
| a machine | [Agents](agents/README.md), when the agent is built | the agent |
| an add-on | the App Builder's [Functions explorer](../app-builder/explorers/functions.md), when it is installed | the add-on |

People are no logins here: they sign in as [members](members.md) of the workspace, or as [users of an App](users-and-access.md). Your own AI client connects as you, on [MCP](ai-clients.md).

## The table

One row per login:

* **Name**, with a dot that follows the login live: green while it is online, red while it is offline or was refused, grey while it never signed in or is switched off.
* **What it is**: *Device or system (MQTT)*, *Program (API key)*, *Machine (native agent)*, *Add-on*. A local MCP server made before is *AI client on a PC (local MCP server, goes away)*: see [MCP server](../assistant/mcp-server.md#a-local-mcp-server-made-before).
* **Now**: *Online since* 09:14, *Offline, last seen* 12 Dec, 23:57, *Refused at* 10:16 with the reason (a wrong username or password, or, for a program, a client id that holds `/`, `+` or `#`), *Never signed in yet*, or *Switched off: it cannot sign in*.
* **Made in**: the page that looks after it, as a link. A login without such a page says *None: remove it if nobody needs it*.

The dot and the line change the moment a login signs in, leaves or is refused, without a reload.

## Switch off and remove

The menu at the end of a row holds two actions:

* **Switch off**: the login can no longer sign in, and what it holds open closes at once. Nothing else changes, and **Switch on** lets it in again with the same name and password.
* **Remove**: the login stops working at once and cannot be brought back. Whatever used it needs a new one.

To change a login's name or password, or what a device may do, go to the page it was made in. What a device may do is an owner's to set.

## Waiting to be let in

A client that tries to sign in with a login nobody made, but names the workspace, such as `filler-gateway@acme.default`, waits to be let in. Access lists every one of them above the table, whatever its kind; [MQTT & UNS](mqtt-and-uns.md#waiting-to-be-let-in) shows the devices and [Developers](developers.md) the programs, each where it belongs.

* **Let in** makes the login it tried, with the password it tried. Only let in what you recognise: a device may subscribe and publish everywhere until you set its access on MQTT & UNS.
* **Ignore** takes it off the list.

A client waits ten minutes after its first try. One that tried an existing login with a wrong password waits too, but cannot be let in: give it the right password.

## Who sees what

Every member who builds in the workspace, owner or editor, sees this page, switches logins off and on and removes them. A member hears only of the logins of the workspaces they build in.
