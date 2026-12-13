# Remote support

Heisenware can support your on-premise installation remotely: build an App with you, fix one, look at a screenshot of it. No way into your network is needed for this, and you decide when it happens, for how long, and how much Heisenware may do.

## How it works

Your installation runs a **support agent**. Switched on, it opens one outbound TLS connection to `support.heisenware.cloud` on port 8883, the same door a [native agent](../app-manager/agents/native-agent.md) uses, and offers Heisenware the App Builder tools of one workspace over it. Every tool runs inside your installation; only the request and its result travel. Nothing listens for incoming connections, and the connection ends when you switch the agent off.

```
  Heisenware                  support.heisenware.cloud             Your installation
 ┌───────────────┐           ┌────────────────┐    ║        ┌────────────────────────┐
 │ App Builder   │           │    support     │    ║  8883  │  support agent         │
 │ tools         ├──────────►│    account     │◄───╫────────┤  (dials out)           │
 └───────────────┘           └────────────────┘    ║        │        │               │
                                                   ║        │        ▼               │
                                              your firewall │ broker, engine,        │
                                                            │ builder, player        │
                                                            └────────────────────────┘
```

| Leaves your installation | Stays inside |
| --- | --- |
| The tool calls Heisenware makes and their results, screenshots included | Your broker, engine, App Builder and App Player |
| The list of tools and your platform version | Your Apps' data, events and MQTT feeds |
| | Every credential of your installation |

## Before you start

* Heisenware sends you a **ticket**: a name for your installation and a password.
* You need an **API key** of the workspace Heisenware should work in: App Manager → [Developers](../app-manager/developers.md) → **API keys** → **Add**. The session has exactly this key's access; switch it off or remove it under [Access](../app-manager/access.md) and the session ends.
* Your firewall must allow outbound TCP 8883 to `support.heisenware.cloud`. Nothing inbound.

## Switch it on

{% stepper %}
{% step %}
#### Fill in the session

Open `.env` in the installation's folder (`/opt/heisenware`, on a Mac `/Users/Shared/heisenware`) and set:

```bash
HW_SUPPORT_AGENT=plant-a                          # from the ticket
HW_SUPPORT_PASSWORD=...                           # from the ticket
HW_SUPPORT_DOMAIN=acme.default                    # the workspace, <account>.<workspace>
HW_SUPPORT_INTEGRATION=remote-support             # the API key of that workspace: its name
HW_SUPPORT_INTEGRATION_PASSWORD=...               # and its password
HW_SUPPORT_VISUAL_TOOLS=true                      # optional: Heisenware may open your Apps in a browser
HW_SUPPORT_EXPIRES_AT=2026-10-01T18:00:00Z        # optional: the agent stops by itself (UTC)
```

`HW_SUPPORT_VISUAL_TOOLS=true` lets Heisenware open your Apps in a browser inside your installation: screenshots, layout checks, using an App as a person would. Without it these tools stay off and say so. An installation that set `HW_SUPPORT_PUBLIC_HOST` earlier keeps them on as long as `HW_SUPPORT_VISUAL_TOOLS` is empty; the address itself is no longer needed.
{% endstep %}

{% step %}
#### Start

```bash
./start.sh
```
{% endstep %}

{% step %}
#### Check

```bash
docker compose logs -f supportAgent
```

`support link up` means Heisenware can reach the installation. Tell them.
{% endstep %}
{% endstepper %}

## What you control

* **Expiry.** `HW_SUPPORT_EXPIRES_AT` (ISO 8601, UTC): the agent disconnects by itself at that time.
* **Read-only.** `HW_SUPPORT_READ_ONLY=true`: Heisenware can look at how your Apps are built and what runs (Apps, executors, containers, agents), but reads no values (no data, no logs, no screenshots) and changes nothing.
* **Live values.** `HW_SUPPORT_VALUE_READS=false`: no values of your running Apps (no data, no logs, no screenshots); a tool that runs something answers only whether it worked.
* **Irreversible operations.** Deleting a whole App, deploying one, ending a registration, reshaping the data model and building a native agent need an explicit confirmation on Heisenware's side, per call. Deleting an executor, a widget or a page does not: a rollback brings those back.
* **Audit.** Every call is one line in the container log: `docker compose logs supportAgent`.

## Switch it off

Empty `HW_SUPPORT_AGENT` in `.env` (or remove the lines) and run `./start.sh`. For a pause, `docker compose stop supportAgent`. Switching off or removing the API key ends the session too.

{% hint style="info" %}
#### One outbound port

The agent connects to `support.heisenware.cloud` on TCP 8883 with TLS, verifying the host against the public certificate roots. It never listens.
{% endhint %}
