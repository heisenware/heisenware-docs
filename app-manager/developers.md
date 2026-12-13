---
description: >-
  API keys for programs of your own, and the addresses a program reaches the workspace at.
---

# Developers

**Developers**, last in the App Manager's menu, is for programs of your own that speak to the workspace: a script that reads values, a service that runs your Apps' functions, an [add-on](../developers/custom-add-ons.md) or a [Docker agent](agents/docker-agent.md) you run yourself. Each gets an **API key**, and the page says where the workspace is reached. Owners and editors see the same page.

<figure><img src="../.gitbook/assets/manager-developers.png" alt="The Developers screen: the card API keys with its Add button, and beside it the card Where the workspace is reached with the broker addresses and the domain"><figcaption></figcaption></figure>

## API keys

A program signs in with an API key and calls every function of the workspace, as the App Builder does. Give each program its own key, so one can be removed alone.

{% stepper %}
{% step %}
#### Add a key

Click **Add** on the card **API keys** and type the **Username** the program signs in with, such as `shift-report`: small letters, digits, `-`, `_` and `.`. The hint below names the whole login.
{% endstep %}

{% step %}
#### Choose the password

The **Password** field proposes one nobody guesses, and the arrows beside it make another. Or type one of your own, eight characters at least. Click **Add**.
{% endstep %}

{% step %}
#### Take it into the program

The dialog shows what the program needs, each with a copy button, and a snippet in Node that signs in and makes a first call:

| | |
| --- | --- |
| **Broker** | `wss://acme.heisenware.cloud/mqtt` |
| **Or over TLS** | `mqtts://acme.heisenware.cloud:8883` |
| **Domain** | `acme.default`: the account, a dot, the workspace |
| **Username** | `shift-report@acme.default` |
| **Password** | the one you chose |
{% endstep %}
{% endstepper %}

Each key has a dot that follows it live, and a line that says how it is doing: *Online since*, *Offline, last seen*, *Refused at* with the reason, or *Never signed in yet*.

* **Sign-in details** shows the details and the snippet again. **Change name or password** changes them; a program that signs in with the old ones is signed out at once.
* **Remove** ends the key at once: a program that uses it can no longer sign in.

A program that tries to sign in with a key nobody made, naming the workspace, waits on this card under **Waiting to be let in**: **Let in** makes the key with the password it tried, **Ignore** takes it off the list.

## A first call

Programs speak [VRPC](../developers/vrpc/README.md), the protocol all parts of Heisenware talk over. In Node, with the package `vrpc` from npm:

```javascript
// npm install vrpc
const { VrpcClient } = require('vrpc')

async function main () {
  const client = new VrpcClient({
    broker: 'wss://acme.heisenware.cloud/mqtt',
    domain: 'acme.default',
    username: 'shift-report@acme.default',
    password: '<the password>'
  })
  await client.connect()
  // any function of the workspace, as an App's executors call it
  const uns = await client.getInstance('uns', { agent: 'Connectors', className: 'Uns' })
  console.log(await uns.getNames())
}

main()
```

The call reads the workspace's [UNS](mqtt-and-uns.md). Any other function works the same way: the agent, the class and the instance are the ones the App Builder's [Functions explorer](../app-builder/explorers/functions.md) shows. More, and how a program offers functions of its own, is in [VRPC](../developers/vrpc/README.md).

## Where the workspace is reached

The second card gathers the addresses: the **Broker** over WebSocket, the same **Or over TLS**, and the **Domain**. Below them it points to the other ways in:

* devices that speak MQTT sign in on [MQTT & UNS](mqtt-and-uns.md);
* AI assistants connect on [MCP](ai-clients.md);
* machines run an agent from [Agents](agents/README.md);
* everything that signs in is listed under [Access](access.md).
