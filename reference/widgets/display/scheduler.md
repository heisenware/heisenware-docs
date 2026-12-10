---
description: >-
  Calendar and timeline of entries, one row each with a start, an end and a text, optionally a lane, a color and whole-day: day, week, month and agenda views, timelines with one row per lane, entries added, moved, stretched and deleted where allowed
---

# Scheduler

<figure><img src="../../../.gitbook/assets/widget-scheduler.png" alt="Scheduler showing a work week of production orders, a machine service, a cleaning and an all-day safety inspection, colored by line" width="1048"><figcaption></figcaption></figure>

A scheduler shows entries in time, as a calendar by day, week or month, as an agenda, or as a timeline with one row per machine or person. Each row of your data is one entry with a start, an end and a text; a lane field says which machine or person it belongs to, and the lane gives it its color. Users switch between the views you offer and walk through the dates.

**Editing.** At first a scheduler only shows. Under **Data editing** you decide whether users may add entries with a double click, change them, delete them, drag them to another time or lane, and stretch them. Each change goes to your logic as an event.

**Reading what is on screen.** The scheduler tells your logic which days it shows (`onVisibleRangeChange`), once when it opens and again whenever the user moves on. Link that to the input of the executor that reads the entries and make the input hot, so it reads only what is needed.

**Dates.** An entry at a time of day uses an instant (`2026-10-01T06:30:00Z`), shown in the user's time zone. A whole-day entry uses a calendar date (`2026-10-01`), and its last day counts too.

**Good for:** production plans, maintenance calendars, shift and room planning.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/scheduler. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The entries to show, one row each. **Start field**, **End field** and **Text field** name an entry's start, end and text (`start`, `end`, `text` unless named), **Lane field**, **Color field**, **Whole-day field** and **Description field** what else it may carry (`lane`, `color`, `allDay`, `description`); a dot path reaches a nested field. A start or an end is an instant (`2026-10-01T06:30:00Z`, shown in the browser's time zone) or, for a whole-day entry, a calendar date (`2026-10-01`, the end's day included). An entry without an end is a point in time and shows one cell long. At design time the first rows set the field names (rescan from the canvas menu to redo it).

<details>

<summary>Example</summary>

```json
[
  {
    "id": 1,
    "text": "Order 4711",
    "start": "2026-10-05T06:00:00Z",
    "end": "2026-10-05T11:00:00Z",
    "lane": "press-1"
  },
  {
    "id": 2,
    "text": "Maintenance",
    "start": "2026-10-06T07:00:00Z",
    "end": "2026-10-06T09:30:00Z",
    "lane": "press-2",
    "description": "Hydraulics check"
  },
  {
    "id": 3,
    "text": "Order 4712",
    "start": "2026-10-07T06:00:00Z",
    "end": "2026-10-07T13:00:00Z",
    "lane": "press-1"
  },
  {
    "id": 4,
    "text": "Audit",
    "start": "2026-10-08",
    "end": "2026-10-09",
    "lane": "press-2"
  }
]
```

</details>

**`lanes`** (from an output, `Array<object>`): The lanes, one row each: `{ id, name, color }`. An entry sits in the lane whose `id` its lane field holds (**Lane field**); the timeline views show one row per lane, in this order, and there an entry whose lane no row names is not shown. Not linked: the lanes are the distinct lane values of the entries.

<details>

<summary>Example</summary>

```json
[
  {
    "id": "press-1",
    "name": "Press 1",
    "color": "#0f8170"
  },
  {
    "id": "press-2",
    "name": "Press 2",
    "color": "#b87333"
  }
]
```

</details>

**`visibleRange`** (from an output, `object`): The window to show: `{ start, end }`, as `onVisibleRangeChange` writes it. A scheduler shows a day, a week or a month, never any window: it shows the view that holds the day of `start`, in a month view the month whose first row holds it (a month's own window begins with the last days of the month before); with `start` left out, the view that holds the day before the day of `end`. An agenda begins at `start`. A bound names a day: midnight UTC is that UTC day, any other moment the browser's. It holds: the same window delivered again leaves the scheduler where the user has moved it since.

<details>

<summary>Example</summary>

```json
{
  "start": "2026-10-05T00:00:00Z",
  "end": "2026-10-12T00:00:00Z"
}
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onInsert`** (into an input, `object`): Writes the new entry when a user saves one in the entry's form: the fields the settings name, its dates in wire form. It carries no key: the flow gives it one and sends the rows again.

**`onChange`** (into an input, `object`): Writes the changed entry when a user moves, stretches or edits one: the whole entry as it arrived, merged with what changed. A changed date leaves in wire form: an instant (`2026-10-01T06:30:00Z`), or a calendar date (`2026-10-01`) while the entry is whole-day.

**`onDelete`** (into an input, `string | number`): Writes the removed entry's key when a user deletes it: the value of its key field (**Key field**, `id` unless named), or its place in the rows, from 0, when the entry carries none.

**`onEntryClick`** (into an input, `object`): Writes the clicked entry.

**`onVisibleRangeChange`** (into an input, `object`): Writes the window the scheduler shows as `{ start, end }`: once when it first shows, then once per change of view or date by the user. A flow reads the entries that begin before `end` and end after `start`. A window delivered on `visibleRange` is shown, never written.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Content</summary>

* **Start field**: Entry field holding its start: an instant (2026-10-01T06:30:00Z), or a calendar date (2026-10-01) for a whole-day entry. A row without a readable start is not shown.
* **End field**: Entry field holding its end, in the same form as the start; a whole-day entry covers the day of its end too. An entry without an end is a point in time and shows one cell long.
* **Text field**: Entry field shown as its title.
* **Lane field**: Entry field naming its lane (a machine, a person): the id of a lane where lanes are linked, else the value itself is the lane. The timeline views show one row per lane. Empty for none.
* **Color field**: Entry field that colors it: a CSS color (#ff8800, red) or a theme color name (accent, error). Empty, or an entry without a color, takes its lane's color.
* **Whole-day field**: Entry field that says whether it covers its days whole (true or 1). Empty, or an entry that says nothing, is whole-day when its dates are calendar dates.
* **Description field**: Entry field holding a longer text, shown and edited in the entry's form. Empty for none.
* **Key field**: Entry field holding its key, what onDelete writes; an entry without one is named by its place in the rows.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Views**: Views the user can switch between. The timeline views show time from left to right, with one row per lane where the entries have lanes. Choices: Day, Week, Work week, Month, Agenda, Timeline day, Timeline week, Timeline month. *Set per screen.*
* **First view**: View the scheduler opens with; the first of the views above when it is not among them. Choices: Day, Week, Work week, Month, Agenda, Timeline day, Timeline week, Timeline month. *Set per screen.*
* **Day starts at**: First hour the day, week and timeline views show, 0 to 23. Range 0 to 23.
* **Day ends at**: Hour these views end at, 1 to 24 and after the start. Range 1 to 24.
* **Cell duration**: Minutes one cell of these views covers; it divides the shown hours evenly, and 30 is taken where it does not.
* **Lane label**: What a lane is called in the entry's form, e.g. Machine; empty shows the lane field's name.
* **Data editing**: What users may change, and what the change events carry. All off: the scheduler only shows.
  * **Allow adding**: A double click on a free cell opens the entry's form for a new entry; saving it emits onInsert with the new entry.
  * **Allow updating**: A double click on an entry opens its form; saving emits onChange with the whole entry and the changes applied.
  * **Allow deleting**: Adds a delete button to an entry's tooltip, and the Delete key removes the focused entry; deleting emits onDelete with the entry's key.
  * **Allow dragging**: Lets users move an entry to another time or lane by drag; the drop emits onChange with the entry and its new times.
  * **Allow resizing**: Lets users stretch or shorten an entry at its edges; the release emits onChange with the entry and its new times.

</details>

<!-- /generated -->
