---
description: >-
  A login, topics, what the client may do, and both directions between your own MQTT client and the workspace.
---

# Connect an external MQTT client

A device or a program of yours can sign in to the workspace's own MQTT broker, publish what it measures and receive what your Apps publish. Nothing has to be opened in your firewall: the client dials out.

This lab gets a sensor on acme's packaging line 2 to publish a filler reading, picks that reading up in an App, and sends a setpoint back.

## Send data to the workspace

{% stepper %}
{% step %}
#### Make the login

In the App Manager, open [MQTT & UNS](../app-manager/mqtt-and-uns.md) and click **Add** on the card **Devices and systems**. Type the username `line2-filler`. Keep the password the dialog proposes, or type one you agreed on, and click **Add**.

The dialog then shows the sign-in details, each with a copy button. The username always ends in its workspace: `line2-filler@acme.default`. A new login may subscribe and publish everywhere until you limit it, which this lab does at the end.

{% hint style="info" %}
There is a second way, for a client that brings a login of its own: let it sign in with a username that names the workspace, such as `line2-filler@acme.default`, and a password of its choosing. It appears on the same card under **Waiting to be let in**; **Let in** makes the login with the password it tried. See [Waiting to be let in](../app-manager/mqtt-and-uns.md#waiting-to-be-let-in).
{% endhint %}
{% endstep %}

{% step %}
#### Point the client at the broker

In the Heisenware cloud, the broker answers at your account's own address, over TLS:

| | |
| --- | --- |
| Host | `acme.heisenware.cloud` |
| Port | `8883` |
| Transport | MQTT over TLS, version 3.1.1 or 5 |
| Username | `line2-filler@acme.default` |
| Password | the one from the dialog |
| Client id | any you like |

A client that only gets out over HTTPS takes MQTT over WebSocket instead: `wss://acme.heisenware.cloud/mqtt`, on port 443.

TLS is not optional in the cloud: the platform reads which account is meant from the TLS handshake, so a plain connection reaches nothing. A client that cannot verify the certificate from its own store may be told to skip verification; see [Connecting an external client to Heisenware](../reference/functions/connectors/mqtt-client.md#connecting-an-external-client-to-heisenware).

On a [self-hosted](../self-hosting/README.md) installation the broker also takes plain MQTT on ports `1883` and `1884`, which is what a device on the same LAN usually takes.
{% endstep %}

{% step %}
#### Choose a topic

The workspace has a tree of topics of its own, and the names in it are yours. Nothing goes in front: no domain, no workspace.

```
line2/filler
```

A topic has at most 20 levels. `+` and `#` are wildcards for subscribing, never part of a published topic, and a topic that begins with `$` belongs to the broker. A topic of an older client that still begins with the domain, such as `acme.default/line2/filler`, works too: the domain is then its first level.

Where a value has a place in your plant, give it the plant's name, such as `hamburg/line2/filler`: that is the workspace's [UNS](../app-manager/mqtt-and-uns.md#topics-and-the-uns), where your Apps share their values too.
{% endstep %}

{% step %}
#### Publish something

Publish a JSON payload from your client, every few seconds, so there is live traffic to look at:

```json
{ "fillLevel": 71.4, "temperature": 23.8 }
```

Open [MQTT & UNS](../app-manager/mqtt-and-uns.md) and the topic `line2/filler` is in the tree, with the last payload beside it, and the login's dot on the card is green. Publish with `retain` set, and the broker keeps the last payload; without it, each message is an event, which the page shows with a lightning sign while it is open.
{% endstep %}

{% step %}
#### Listen in the App

Every workspace has an [MQTT client](../reference/functions/connectors/mqtt-client.md) instance called `internal-mqtt`, already connected to that same broker. It needs no connection settings of its own.

1. In the Builder's [Functions explorer](../app-builder/explorers/functions.md), open **Connectors** > **MQTT Client** > **internal-mqtt** and drag [`onJsonMessage`](../reference/functions/connectors/mqtt-client.md#onjsonmessage) onto the Flowboard.
2. Set its `topic` input to `line2/filler`. A wildcard works too: `line2/#`.
3. Right-click its trigger and add **App Start** > **once on deploy**. Triggering an event executor declares the subscription; without a trigger of its own, a deployed App subscribes to nothing.
4. Click **Test**. Messages appear on the executor's **event outputs**, not on its return: the return only says that the executor is listening.

The first event output carries the payload as an object, with the concrete topic added as `__topic__`. A plain value, such as a bare number, arrives as `value`: `{ "value": 71.4, "__topic__": "line2/filler" }`. The second output carries the topic on its own. Wire or link from those outputs: they are the source of the data. See [Backend events](../concepts/backend-events.md).
{% endstep %}

{% step %}
#### Do something with it

Link the payload output straight to a widget to see it, or wire it into the executor that stores it: a [recorder](../app-builder/flowboard/recorder.md) on that output keeps its history, and [`addRow`](../reference/functions/storage/relational-database.md#addrow) writes it into a table.

Each message is its own impulse, so a target that should run per message takes the payload on a hot input. See [Triggers and wires](../concepts/triggers-and-wires.md).

<figure><img src="../.gitbook/assets/lab-mqtt-event-outputs.png" alt="An onJsonMessage executor with its event outputs carrying the payload and the topic"><figcaption></figcaption></figure>
{% endstep %}
{% endstepper %}

## Receive data on your client

{% stepper %}
{% step %}
#### Publish from the App

Drag [`publishJson`](../reference/functions/connectors/mqtt-client.md#publishjson) of `internal-mqtt` onto the Flowboard:

```yaml
# topic
line2/setpoint
# message
target: 72
```

Wire the value to publish into the `message` input and make that input hot, or let a button fire the trigger.

{% hint style="info" %}
To try it without a real value, create a [Signal Simulator](../reference/functions/utilities/signal-simulation.md) instance with the `machine` preset and wire its `onTick` event output into `message`. Simulated data comes from a simulator, never from a function that invents numbers.
{% endhint %}
{% endstep %}

{% step %}
#### Subscribe with your client

Subscribe your external client to `line2/setpoint`. It receives every payload the App publishes there.
{% endstep %}

{% step %}
#### Limit what it may do

The filler publishes its readings and takes a setpoint; it needs nothing else. An owner of the workspace does this. On [MQTT & UNS](../app-manager/mqtt-and-uns.md#what-a-device-may-do), click **Set access** on `line2-filler`. Tick **Publish** on `line2/filler` and **Subscribe** on `line2/setpoint`. A topic nobody has published yet, such as the setpoint before the App first sends one, you add by name under **A branch not published yet**: it comes with both boxes ticked, so untick **Publish** there. Click **Save**: the client is signed in again at once, with only that.

From now on, anything else it publishes or subscribes to is refused, `#` too. Its **Sign-in details** say what to tell whoever sets it up.
{% endstep %}
{% endstepper %}

## Your own broker instead

The above uses the workspace's broker. To talk to a broker of yours, or to a hosted one, create your own [MQTT client](../reference/functions/connectors/mqtt-client.md#create) instance and call [`connect`](../reference/functions/connectors/mqtt-client.md#connect) with its URL and credentials, which belong in [secret variables](../concepts/variables-and-endpoints.md#secrets). A broker inside your own network needs an [agent](../concepts/agents-and-where-code-runs.md) there; one with a company certificate has to be trusted once with `trustServer` of [Trusted certificates](../reference/functions/connectors/trusted-certificates.md).
