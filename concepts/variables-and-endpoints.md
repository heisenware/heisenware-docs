---
description: >-
  Named values and named actions: when to use a variable instead of a wire, the built-in variables, secrets, a variable's place in the UNS, and endpoints as an App's public contract.
---

# Variables and endpoints

A **variable** is a named value of the App, used as `$name`. An **endpoint** is an executor published under a stable name so that others can run it. Together they are what an App shows to the outside: **endpoints are the actions, variables are the values.**

## Variables

### Wire or variable

Wires are the default: the line on the Flowboard shows where a value goes. Use a variable when:

* a value with a natural name is needed in two or more distant places, such as the selected machine;
* the value is needed inside an [expression](../app-builder/flowboard/modifier.md) or inside a text;
* a wire would cross [sections](../app-builder/flowboard/README.md) or run across the whole Flowboard.

{% hint style="warning" %}
A variable does not run anything. "When X happens, do Y" is a job for a [trigger](triggers-and-wires.md). An executor reacts to a variable only through a hot input that reads it: the input receives the new value, and that runs the executor.
{% endhint %}

### Static and runtime variables

* A **static variable** is a constant you set once: an address, a limit, a credential.
* A **runtime variable** is written by your logic: an output or an [extension](extensions-branching-and-errors.md) publishes its value into the variable (**Make variable…**). Its shared value survives restarts of the App and deployments. A user's own value lives as long as that user is connected.

Widgets do not write variables. A widget writes an input; from there a modifier picks what you need and publishes it. For example, a form's content arrives at an executor, and a modifier with `x.machine` publishes `$machine`.

Variables follow [scopes](scopes.md). A variable a user's action wrote holds that user's value, and every other user still reads the shared one or the default.

### Using a variable

* **In an input**: type `$machine` as the whole value, or `${machine}` inside a text: `Line 2: ${machine} stopped`. **Insert Variable** in an input's menu lists what exists.
* **In an expression**: `$machine` is a value you compute with: `x.filter(row => row.machine === $machine)`. It is never text that is pasted in.
* **In an address**: `$machines` in the agent or instance box. See [Addresses](executors-and-instances.md#addresses-where-a-call-goes).

Only what you type while building is read this way. A value that arrives while the App runs, over a wire or from a widget, is taken as it is: a `$` in it names nothing.

A variable that holds nothing is `null`. A name that is no variable stays as the text you typed, so a typo shows.

A variable keeps the type it was given. `810` the number and `'810'` the text are different values, and a database column of text will not match the number. Check the type when a comparison silently finds nothing.

### Secrets

A **secret** is a variable whose value is masked wherever it is shown. Every credential belongs in a secret static variable, not in an input. A secret is not part of an exported [bundle](../app-builder/test-and-deploy.md): after an import, you enter it again.

### A place in the UNS

The [UNS](../app-manager/mqtt-and-uns.md#topics-and-the-uns) (unified namespace) is one tree of names that all Apps of the workspace and the MQTT systems outside share, such as `hamburg/line1/press1/temperature`. A variable takes part with a mode and a **UNS name**, which you set in its dialog in the [Variables explorer](../app-builder/explorers/variables.md#a-place-in-the-uns):

* **Publish**: the deployed App writes the variable's value under its name. An App under Test writes nothing there.
* **Read**: the variable holds what is published under its name, whoever wrote it: another App, a device, a system beyond a [connection](../app-manager/mqtt-and-uns.md#connections-to-other-unss). It fills while the App runs, in Test too, and no output writes it.

Set it only where values are meant to be shared, and agree on the names first: they outlive the App that writes them.

#### How a value becomes names

* A plain value is one name, the UNS name itself.
* An object is one name per field, below the UNS name.
* A list is one branch per element. A level in angle brackets is a **placeholder**, filled from each element's field of that name; the other fields stand below it.

```yaml
# UNS name
$site/line1/<machine>
# the variable's value
- { machine: press1, temperature: 72.4, state: RUN }
- { machine: press2, temperature: 65.1, state: IDLE }
```

With `$site` holding `hamburg`, this publishes `hamburg/line1/press1/temperature`, `hamburg/line1/press1/state` and the same for `press2`. One variable publishes every machine of the line: the 101st press is one more element, never one more variable.

Read, the same rule runs backwards, and the list is there again. Each element says how far it can be trusted: `__quality__` is `Good`, `Bad` or `Uncertain`, the worst of its values, and `__timestamp__` the time of the newest. Show what is not Good as such.

#### The rules

* **A name starts with the site**, held by a static variable such as `$site`: a `$variable` in the UNS name is filled in.
* **A name has one writer.** A second App that publishes the same name is refused there, and the first one stays its writer.
* **A value carries its time and its quality.** It turns Bad when the executor that feeds it fails, and, for the Apps that read it, when its App is gone.
* **One value for everyone.** A variable with a place in the UNS holds no user's own value: what a user's action writes is everyone's. A secret has no place in the UNS.
* **The fields' names become names.** Rename them with a modifier on the output that feeds the variable. A field a value leaves out stays in the UNS as it was; `null` removes it.
* **At most 19 levels** make a name, placeholders included.

What the variables publish shows on the App Manager's [MQTT & UNS](../app-manager/mqtt-and-uns.md) page, and what a name held before is kept there too, branch by branch: an App reads it with [`getHistory`](../reference/functions/storage/uns.md#gethistory).

### Built-in variables

Three variables exist in every App. They are computed, not stored, and you cannot write them.

| Variable | Holds | Example |
| --- | --- | --- |
| `$USER` | the user in whose scope the run happens | `ada@acme.com` |
| `$LOCALE` | the App's language | `de-DE` |
| `$TIMEZONE` | the time zone of that user's browser | `Europe/Berlin` |

`$USER` and `$TIMEZONE` are empty when no user is involved: at App start, in a poll, in an event from a machine. `$LOCALE` is always set. See [Scopes](scopes.md#who-is-the-user) and [Languages and time zones](languages-and-time-zones.md).

Manage variables in the [Variables explorer](../app-builder/explorers/variables.md).

## Endpoints

An endpoint publishes one executor under a name, such as `startOrder`. Whoever calls the endpoint fills the executor's inputs, runs it and gets its result. The name is a promise: you can rebuild the logic behind it, and callers notice nothing.

Create an endpoint when someone outside the Flowboard needs to run something:

* **Another App** of the workspace. Instead of reaching into the other App's logic, it calls the endpoint. See [Suites of Apps](suites-of-apps.md).
* **An external system**: over MQTT by the endpoint's UNS name (below), or as a program with an API key from [Developers](../app-manager/developers.md).
* **Ask.** The AI that answers an App's users runs the App's endpoints as the user. See [Ask](../app-manager/ask.md).

### An endpoint is a contract

* **Describe it.** The description says what the endpoint does and what it changes. People and AI decide by it whether to call.
* **Ask the user first** stays ticked for everything that changes something. Ask then runs the endpoint only after the user has confirmed that one call. Untick it only for endpoints that merely read or open a page.
* **Publish an executor of its own.** A call writes its values into the executor's inputs, where they stay, so take one that nothing else fills. For an action of several steps, publish the caller of a [subflow](subflows.md).
* **Test it** the way a caller will use it before you hand out its name.

With Ask switched on, an App's contract is every endpoint and every variable that is not a secret. A value no user should read belongs in a secret.

### Run by other systems over MQTT

An endpoint with a **UNS name**, such as `$site/line1/<machine>/startOrder`, is run by systems that speak MQTT: a machine, an MES, a gateway. They publish a JSON object to the name, the endpoint's inputs by their names. A placeholder in the name fills the input of its name.

```json
{ "order": "PO-24081", "quantity": 500, "requestId": "7f3a" }
```

Published to `hamburg/line1/press1/startOrder`, this message runs the endpoint with `order`, `quantity` and `machine: press1`.

* **The answer** goes where MQTT 5's response topic says, or, for a call with a `requestId`, to the name with `/answer` added: `hamburg/line1/press1/startOrder/answer`. It is `{ "requestId": "7f3a", "result": ... }`, or `{ "requestId": "7f3a", "error": "..." }` where the run failed. A call with neither gets no answer.
* **A machine starts neither late nor twice.** What the broker kept runs nothing, and a call that comes again with the same `requestId` or correlation data is answered, not run again.
* **Only the deployed App** is run this way. Test the endpoint through its UNS name once the App is deployed.
* **Inputs by name**: publish an executor whose inputs carry names, a [subflow](subflows.md)'s caller or a function with named parameters, never one whose inputs are unnamed.

Such a call names no user, so it runs in the shared scope and `$USER` is empty.

Publish and manage endpoints in the [Endpoints explorer](../app-builder/explorers/endpoints.md).
