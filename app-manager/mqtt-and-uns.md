---
description: >-
  The workspace's topics in one tree, the devices and systems that sign in with MQTT, what each may do, the history a branch keeps, and connections to other UNSs.
---

# MQTT & UNS

Everything that speaks MQTT signs in to a workspace here and publishes: your Apps, a gateway, an RFID reader, a program of your own. **MQTT & UNS** in the App Manager's menu shows all of it as one tree of topics, gives each device a login of its own, and joins the workspace to other UNSs.

<figure><img src="../.gitbook/assets/manager-mqtt-and-uns.png" alt="The MQTT &amp; UNS page: the tree of topics with an event marked by a lightning sign, a temperature picked with its value, who published it, its quality and a chart of the last hour, and below it a device that is online"><figcaption></figcaption></figure>

## Topics and the UNS

A **topic** is a name on the workspace's MQTT side, levels separated by `/`: `zebra/hall1-gate/d-evt`. Whatever publishes to a topic reaches everyone subscribed to it, and all topics form one tree. The broker either keeps a topic's last message and hands it to every new subscriber (*kept*, or *retained*), or passes it on and keeps nothing (an *event*).

The **UNS** (unified namespace) is the part of that tree that follows your plant's naming, such as `hamburg/line1/press1/temperature`. It is not a second tree, only a convention on the one tree. The Apps of the workspace share their values by it, and so do the MQTT systems outside: an App's [variable](../concepts/variables-and-endpoints.md#a-place-in-the-uns) publishes its value under a UNS name or reads what stands there, and an [endpoint](../concepts/variables-and-endpoints.md#run-by-other-systems-over-mqtt) with a UNS name is run there by other systems.

Every workspace has a tree of its own, and its topics are free: no domain and no workspace in front. A device of `acme.default` publishes `line2/filler`, not `acme.default/line2/filler`. A topic that still begins with the domain works too: the domain is then simply its first level.

## The tree

The tree shows every topic of the workspace with what it holds now, on the right of its row. A closed branch says how many topics lie below it, and how many of them are events. **Find a topic** keeps the topics whose name holds what you type.

Click a topic and the card beside the tree tells you about it:

* the name, with a button to copy it, and the whole value;
* **Published by**: the App, as a link into the [App Builder](../app-builder/README.md), *A device*, or the connection it came in by (*Connection Plant in Dallas*). An App that was deleted is *An App that is gone*;
* **Written**, the time its writer gave it, or, where the writer gave none, **Arrived**, when the platform received it;
* **Quality**, where the message is in the UNS's own words (below);
* **Kept** or **Event**, and how many **Topics below**.

A value nobody can vouch for carries a mark in the tree:

* *invalid*: its quality is Bad. What published it failed, or is gone, and this is the last value it gave.
* *unconfirmed*: its quality is Uncertain. It is from before the last start of what publishes it, which has not written it since.

A closed branch counts what is *not valid* below it.

The page asks for what changed every two seconds, as long as it is open in front of you. If the UNS cannot be reached, a line says so and the tree shows what it knew before.

### Events

An event, a message the broker does not keep, is marked with a lightning sign and its value is grey. Events show only while someone looks at the page, and for a few minutes after: an event from before that is gone, and nobody can show it to you.

### Remove

**Remove** on a topic's card takes a kept topic out of the broker, with every topic below it. Use it for what an App or a device left behind and no longer publishes. An App or a device that still publishes it brings it back with its next message. Its history, where it keeps one, stays. An event has no **Remove**: the broker holds nothing of it.

### The UNS's own words

A value that knows its time and its quality is published as a small JSON object:

```json
{ "value": 72.4, "timestamp": "2026-12-13T09:00:01.000Z", "quality": "Good" }
```

The quality is `Good`, `Bad` or `Uncertain`. Your Apps publish their variables this way. A device may too; whatever it sends otherwise, a number, a text or an object of its own, counts as `Good` and takes the time it arrived.

## Devices and systems

The card **Devices and systems** holds a login for every device or system that speaks MQTT: a gateway, a reader, a program of your own. Each signs in with a login of its own, so one can be removed without touching the others.

{% stepper %}
{% step %}
#### Add a login

Click **Add** on the card and type the **Username** the device signs in with, such as `press-gateway`. It holds small letters, digits, `-`, `_` and `.`: while you type, capitals turn small and a space turns into a dash. The hint below names the whole login, workspace included.
{% endstep %}

{% step %}
#### Choose the password

The **Password** field proposes one nobody guesses; the arrows beside it make another. Or type one you agreed on with whoever sets up the device, eight characters at least. Click **Add**.
{% endstep %}

{% step %}
#### Hand the details over

The dialog shows what to enter on the device, each with a copy button:

| | |
| --- | --- |
| **Address** | `mqtts://acme.heisenware.cloud:8883`: MQTT over TLS |
| **Or over WebSocket** | `wss://acme.heisenware.cloud/mqtt`: on port 443, for a device that only gets out over HTTPS |
| **Username** | `press-gateway@acme.default`: the name, then the workspace |
| **Password** | the one you chose |

Since you choose name and password yourself, you can send them to whoever installs the device before it ever signs in.
{% endstep %}
{% endstepper %}

A device signs in with MQTT 3.1.1 or MQTT 5 and names itself with any client id. In the Heisenware cloud, TLS is not optional: the platform reads which account is meant from the TLS handshake, so a plain connection reaches nothing. A device set up for port 8884 before keeps working there. On a [self-hosted](../self-hosting/README.md) installation the broker also takes plain MQTT on ports 1883 and 1884, which suits a device on the same network.

A new login may subscribe and publish everywhere until you limit it, and so may every login made before: see [What a device may do](#what-a-device-may-do).

### How a login is doing

Each login has a dot that follows it live, and a line that says what the dot means:

* **Online since** 09:14: it is signed in. The dot is green and breathes.
* **Offline, last seen** 12 Dec, 23:57: it signed in before and is gone now. The dot is red.
* **Refused at** 10:16, with the reason, such as a wrong username or password. The dot is red.
* **Never signed in yet**: grey.
* **Switched off**: it cannot sign in, until someone switches it on again under [Access](access.md). Grey.

The line below says what it may do: *everything*, the one branch it reaches, or how many branches. With a topic picked in the tree, it says what the login may do with that topic, such as *subscribes here*.

* **Sign-in details** shows the address, username and password again. **Change name or password** changes them. Whatever signs in with the old ones is signed out at once and needs the new ones.
* **Set access** limits what it may do, see below. Only an owner of the workspace saves it.
* **Remove** ends the login at once: the device can no longer read or publish here.

## What a device may do

An owner of the workspace decides what a device may do; an editor sees it but cannot change it. Click **Set access** on a login, and the tree becomes the place where you decide. Every topic gets two tick boxes, **Subscribe** and **Publish**, and a bar above the tree names the login and sums up what it may do.

<figure><img src="../.gitbook/assets/manager-mqtt-set-access.png" alt="The tree while the access of one device is set: a bar with Everything and Only what is ticked, and a Subscribe and a Publish box on every topic, one branch ticked for subscribing"><figcaption></figcaption></figure>

* **Everything**: it subscribes and publishes in the whole tree. This is where every login starts.
* **Only what is ticked**: it reaches only the ticked branches, Subscribe to receive, Publish to send. Tick a box and the choice turns to this by itself.

A tick holds everything below it: Subscribe on `hamburg/line1` lets the device subscribe to every topic of line 1. Below a ticked branch the boxes show ticked and cannot be changed there; a branch with ticks somewhere below shows a dash.

A branch nobody has published yet is not in the tree. Type it into **A branch not published yet**, such as `devices/press7`, and **Add** it: it appears above the tree with both boxes ticked. Untick what the device should not do there. `+`, `#`, `$` and empty levels are no branch.

Nothing changes until **Save**, and **Cancel** leaves everything as it was. Save signs the device in again at once, with its new access.

A limited device subscribes to the topics of its branches, or below. Each topic of a subscription is decided alone: a device that subscribes to `#` is refused that one, while its subscriptions to its own branches stand. `#` never turns into its branches: it subscribes to them by name. What to tell whoever sets it up is in its **Sign-in details**: which topics it subscribes to, which it publishes to, and that anything else is refused, `#` too.

## Waiting to be let in

A device that tries to sign in with a login nobody made, but names the workspace, such as `filler-gateway@acme.default`, is not simply refused: it waits. It appears on the card under **Waiting to be let in**, with when it tried and how often. It waits ten minutes after its first try; one that tries 30 times in vain is blocked.

* **Let in** makes the login it tried, with the password it tried. A word of warning comes first: only let in what you recognise, since it may subscribe and publish everywhere until you set its access. It signs in the next time it tries.
* **Let in and set access** does the same and opens **Set access** for it right away.
* **Ignore** takes it off the list.

A device that tries an existing login with a wrong password waits there too, but cannot be let in: the login is there already. Give it the right password, or change the login's under **Sign-in details**.

A program that waits this way appears on [Developers](developers.md), and [Access](access.md) shows everything that waits.

## Keep history

The broker holds what stands now. Switch **Keep history** on for a branch, and from then on every value under it is written into the workspace's own [timeseries database](../reference/functions/storage/timeseries-database.md), each at the time it was written.

* Pick the branch or the topic in the tree and switch **Keep history** on its card. A history sign marks the branch in the tree where it begins.
* A branch decides for everything below it: a topic further down says *Kept with* that branch, and its own switch rests.
* Only a Good value is kept. What a lost writer left behind turns Bad, and was said before.
* At most 100 branches keep their history. Keep one that holds them, or the whole UNS.
* Switched off again, what was kept stays until its time is up.

A kept topic with a value shows what it held: **Hour**, **Day**, **Week**, **Month** or **Year**, numbers as a line, any other value as a list of the newest.

How long it is kept is fixed, the same as for a [recorder](../app-builder/flowboard/recorder.md) of type DS:

| What | How it is kept | For how long |
| --- | --- | --- |
| A number | every value | 1 day |
| | the mean, least and largest of 5 minutes | 1 week |
| | of an hour | 1 week |
| | of a day | 1 month |
| | of a week | 1 year |
| | of a month | forever |
| Any other value | as written, as its JSON text | 1 year |

A value whose JSON text is longer than 32,768 characters is not kept, and the card says so. In the database, the UNS is one measurement, `uns`, with one series per name: the [Database editor](../app-builder/database-editor.md) shows it as one entry, and it never meets what an App records itself. An App reads it with [`getHistory`](../reference/functions/storage/uns.md#gethistory).

## Connections to other UNSs

A connection joins the workspace's UNS to another one: a customer's broker, or the UNS of another Heisenware installation. Branches come in under the names they have here, or go out under the names they have there.

Click **Connect** on the card **Connections to other UNSs**:

* **Name**: what you call it, such as `Plant in Dallas`.
* **Address of its MQTT broker**: `mqtts://broker.example.com:8883`. `mqtt`, `ws` and `wss` work too.
* **Username** and **Password**: the login on the other side. The password is sealed with the workspace's key.
* **Comes in**: what is published there shows up in this UNS. Each line is a branch there and a branch here, such as `dallas/line1` → `plants/dallas/line1`; an empty side is the whole UNS.
* **Goes out**: what is published in this UNS shows up there, the same way round.

**Add a branch** adds a line, the bin takes one away. Click **Connect**.

* Values keep their time and quality on the way.
* What came in never goes back out by the same connection, and a branch that comes in and goes out at once would run in a circle: the dialog refuses it.
* While the other side is away for more than ten seconds, nobody vouches for what it said: its values turn Bad.
* A branch that begins with `spBv1.0` comes in as Sparkplug: `spBv1.0/<group>` holds `<node>/<device>/<metric>` below it, as names and values. A node that joins later is asked for its names.

Each connection shows a dot, **Connected** with a count of the topics it carries, those that came in and those that went out, or **Not connected** with the reason. **Change** opens it again; a password you do not type stays what it was. **Remove** ends it, and what came in through it goes from this UNS.

## In your Apps

* A **variable** publishes its value under a UNS name or reads what stands there, in the variable's dialog: see [A place in the UNS](../concepts/variables-and-endpoints.md#a-place-in-the-uns).
* An **endpoint** with a UNS name is run by other systems over MQTT: see [Run by other systems over MQTT](../concepts/variables-and-endpoints.md#run-by-other-systems-over-mqtt).
* The **MQTT client** `internal-mqtt` handles everything else: events, a device's own topics and payloads, commands to a device. See [MQTT client](../reference/functions/connectors/mqtt-client.md).
* The **Uns** class reads what a name held before, and does what this page does from a flow. See [Unified Namespace (UNS)](../reference/functions/storage/uns.md).
