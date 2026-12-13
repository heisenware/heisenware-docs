---
description: >-
  The workspace's UNS from a flow: what stands under each name, what a name held before, which branches keep their history, and the connections to other UNSs.
---

# Unified Namespace (UNS)

The `Uns` class is the workspace's [UNS](../../../app-manager/mqtt-and-uns.md) from a flow: the names its Apps and devices publish, what stands under each now, what a name held before, the branches that keep their history and the connections to other UNSs. It does from a flow what the App Manager's **MQTT & UNS** page does.

An App rarely needs it to share values: a [variable with a place in the UNS](../../../concepts/variables-and-endpoints.md#a-place-in-the-uns) publishes and reads by itself. Use the class for what a variable cannot do, above all to read the **history** of a name.

The class is in the App Builder's [Functions explorer](../../../app-builder/explorers/functions.md) under **Storage** > **Unified Namespace (UNS)**. It has one instance, `uns`, on the Connectors agent, which the platform made: a workspace has one UNS, and another one joins it through a connection. There is no *create* and no *delete*. The code class name is `Uns`.

## Names now

### `getNames`

The names of the workspace's UNS, each with what stands under it now: the tree the MQTT & UNS page shows. The first call after a while connects to the broker and waits a second for what it keeps; the class leaves again when nobody has asked for five minutes.

#### Parameters

<table><thead><tr><th width="150">Input</th><th width="120">Key</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>options</code></td><td><code>since</code></td><td>The <code>revision</code> of an earlier answer: only what changed since then. Without it, everything.</td><td>integer</td></tr></tbody></table>

#### Output

Returns `{ revision, isComplete, isConnected, total, beyond, names, gone }`:

* `names`: one entry per name, `{ name, value, timestamp, quality, source, arrivedAt, isEvent, isWrapped }`. `timestamp` and `quality` are the writer's where the message is in the UNS's own words (`isWrapped`); any other message counts as `Good`. `source` is the App that wrote it, `arrivedAt` when it arrived, and `isEvent` marks a message the broker does not keep. A value longer than 2,000 characters comes cut, as `preview`; one that is no text as `isBinary`.
* `gone`: the names that went since `since`.
* `isComplete`: whether this is all there is, rather than what changed.
* `isConnected`: whether the UNS can be reached now.
* `total` and `beyond`: how many names there are, and how many more than the 20,000 the class holds.

#### Example

```yaml
# options
since: 1842
```

### `removeNames`

Takes a name out of the UNS, with everything below it: what an App or a device left behind that no longer publishes it. A name that is still published comes back with its next message. The history of a kept name stays.

#### Parameters

<table><thead><tr><th width="150">Input</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>name</code></td><td>The name, or the branch. No <code>+</code> or <code>#</code>.</td><td>string</td></tr></tbody></table>

#### Output

Returns how many names went. Throws an error while the UNS cannot be reached.

#### Example

```yaml
# name
hamburg/line1/press4
```

## History

A branch keeps its history once someone switches it on, on the MQTT & UNS page or with `keepHistory`. From then on every Good value under it is written into the workspace's own [timeseries database](timeseries-database.md), at the time it was written, and kept like this:

| What | How it is kept | For how long |
| --- | --- | --- |
| A number | every value | 1 day |
| | the mean, least and largest of 5 minutes | 1 week |
| | of an hour | 1 week |
| | of a day | 1 month |
| | of a week | 1 year |
| | of a month | forever |
| Any other value | as written, as its JSON text | 1 year |

This is the policy of a [recorder](../../../app-builder/flowboard/recorder.md) of type DS, and it is fixed. Bad and Uncertain values are not kept, nor a value whose JSON text is longer than 32,768 characters. The names are one measurement, `uns`, with one series per name, apart from everything an App records itself. One writer keeps the history for the whole workspace: an App that publishes writes nothing of its own.

### `getHistory`

What a name held before. A name with placeholders reads every name it matches: a level in angle brackets, as `<machine>`, stands for any one level, and each element of the answer says what it was.

Numbers older than a day come as they were stored together, over ever longer stretches of time: `value` is their mean, or what `aggFunc` asks for, and `min` and `max` are the least and the largest.

#### Parameters

<table><thead><tr><th width="150">Input</th><th width="120">Key</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>options</code></td><td><code>name</code></td><td>The name, such as <code>hamburg/line1/press1/temperature</code>. A level in angle brackets is a placeholder: <code>hamburg/line1/&#x3C;machine>/temperature</code>. At most 100 names are read at once.</td><td>string</td></tr><tr><td></td><td><code>start</code></td><td>The earliest time: a duration back from now (<code>-12h</code>), an RFC 3339 time, epoch seconds or <code>now()</code>. Default <code>-1d</code>.</td><td>string</td></tr><tr><td></td><td><code>stop</code></td><td>The latest time, in the forms of <code>start</code>. Default <code>now()</code>.</td><td>string</td></tr><tr><td></td><td><code>aggFunc</code></td><td>What numbers stored together answer as their <code>value</code>: <code>mean</code>, <code>min</code> or <code>max</code>. Default <code>mean</code>.</td><td>string</td></tr><tr><td></td><td><code>tail</code></td><td>Only the last so many values of each name.</td><td>integer</td></tr></tbody></table>

#### Output

Returns one element per name: `{ name, history }` and a field per placeholder. `history` holds the values oldest first, `{ date, value }` each, numbers stored together with `min` and `max` too. A name without a placeholder answers a list of one.

#### Example

The temperature of every machine of line 1, the last hour:

```yaml
# options
name: hamburg/line1/<machine>/temperature
start: -1h
```

returns

```json
[
  {
    "machine": "press1",
    "name": "hamburg/line1/press1/temperature",
    "history": [
      { "date": "2026-12-13T09:00:01.000Z", "value": 72.4 },
      { "date": "2026-12-13T09:00:06.000Z", "value": 72.6 }
    ]
  },
  {
    "machine": "press2",
    "name": "hamburg/line1/press2/temperature",
    "history": [{ "date": "2026-12-13T09:00:02.000Z", "value": 65.1 }]
  }
]
```

A list of elements, one per machine, is what a [chart](../../widgets/display/chart.md) takes for one series per machine.

### `getHistoryBranches`

The branches whose history is kept, and how the keeping goes.

#### Parameters

None.

#### Output

Returns `{ branches, isWriting, problem }`: `branches` as `{ branch, since }` each, `since` when it was first kept; `isWriting` whether values are being kept now, and `problem` why not.

### `keepHistory`

Keeps the history of a branch from now on, or stops keeping it. What was kept stays when the keeping stops, until its time is up. At most 100 branches keep their history: keep one that holds them.

#### Parameters

<table><thead><tr><th width="150">Input</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>branch</code></td><td>The branch, or a single name. An empty text is the whole UNS.</td><td>string</td></tr><tr><td><code>isKept</code></td><td><code>false</code> stops keeping it. Default <code>true</code>.</td><td>boolean</td></tr></tbody></table>

#### Output

Returns whether that changed anything: `false` for a branch that was kept already, or was not kept.

#### Example

```yaml
# branch
hamburg/line1
# isKept
true
```

## Connections to other UNSs

A connection joins the workspace's UNS to another one, a customer's broker or another installation's: branches come in under the names they have here, or go out under the names they have there, with their time and quality. See [Connections to other UNSs](../../../app-manager/mqtt-and-uns.md#connections-to-other-unss).

### `getConnections`

The connections, with how each is doing.

#### Parameters

None.

#### Output

Returns a list, `{ id, name, url, username, hasPassword, incoming, outgoing, isConnected, names, problem }` each: `incoming` and `outgoing` as `{ here, there }`, the branch in this UNS and in the other; `names` how many topics it carries, in and out, and `problem` why one is not connected. The password is never answered.

### `saveConnection`

Sets up a connection to another UNS, or changes one. A changed connection starts anew.

#### Parameters

<table><thead><tr><th width="150">Input</th><th width="120">Key</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>connection</code></td><td><code>id</code></td><td>The connection to change. Without it, a new one.</td><td>string</td></tr><tr><td></td><td><code>name</code></td><td>What members call it.</td><td>string</td></tr><tr><td></td><td><code>url</code></td><td>The other broker's address, such as <code>mqtts://broker.example.com:8883</code>: <code>mqtt</code>, <code>mqtts</code>, <code>ws</code> or <code>wss</code>.</td><td>string</td></tr><tr><td></td><td><code>username</code></td><td>The login there.</td><td>string</td></tr><tr><td></td><td><code>password</code></td><td>Its password, sealed with the workspace's key. Left out, it stays what it was.</td><td>string</td></tr><tr><td></td><td><code>incoming</code></td><td>The branches that come in, <code>{ here, there }</code> each: the name in this UNS and in the other. An empty one is all of it.</td><td>array</td></tr><tr><td></td><td><code>outgoing</code></td><td>The branches that go out, the same way.</td><td>array</td></tr></tbody></table>

A connection needs a name, a broker's address and at least one branch. A branch that comes in and goes out at once would run in a circle, and is refused.

#### Output

Returns the connection's `id`.

#### Example

```yaml
# connection
name: Plant in Dallas
url: mqtts://broker.dallas.example.com:8883
username: hamburg
password: $dallasPassword
incoming:
  - there: dallas/line1
    here: plants/dallas/line1
outgoing:
  - here: hamburg/line1
    there: plants/hamburg/line1
```

### `removeConnection`

Ends a connection for good. What it brought in goes from the UNS.

#### Parameters

<table><thead><tr><th width="150">Input</th><th>Description</th><th width="100">Type</th></tr></thead><tbody><tr><td><code>id</code></td><td>The connection's id, as <code>getConnections</code> answers it.</td><td>string</td></tr></tbody></table>

#### Output

Returns whether there was one.
