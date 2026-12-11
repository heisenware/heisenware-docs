---
description: >-
  Holds other widgets as one unit and repeats them as one tile per data row, binding row fields to child properties by child name; the tiles wrap into rows, or stay in one row that scrolls sideways; formed from placed widgets (group_widgets in the tools, Group in the builder), never created empty; groups nest
---

# Group

<figure><img src="../../../.gitbook/assets/widget-group.png" alt="A group repeated as four machine tiles, each with a name, a status lamp, the current speed and a sparkline of the last hour" width="1048"><figcaption></figcaption></figure>

A group holds several widgets as one unit, and it is the platform's repeater: link a list to it and it draws one tile per row. You design one tile, for example a card with a name, a status lamp, a value and a sparkline, and map the row's fields to its widgets. Four machines give four tiles, forty give forty, with no extra work: where the tiles outgrow the group's box, the page makes room below. The tiles wrap into rows, or stay in one row that scrolls sideways, with arrows and dots if you like (**Tiles that do not fit**). Clicks and inputs inside a tile come back to your logic together with that tile's row.

**Good for:** machine and station overviews, order and job cards, any list that deserves more than a table row.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/group. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object> | object`): The rows to render: one tile (with the full set of child widgets) per row. A single object becomes one tile; the binding editor maps row fields to child properties. A row field may itself hold an **array of points** — bind it to a chart, sparkline or timeline child.

<details>

<summary>Example</summary>

```json
[
  {
    "name": "Pump A",
    "pressure": 2.4,
    "running": true,
    "status": "running",
    "history": [
      {
        "timestamp": "2026-08-12T10:00:00Z",
        "pressure": 2.2
      },
      {
        "timestamp": "2026-08-12T10:05:00Z",
        "pressure": 2.6
      },
      {
        "timestamp": "2026-08-12T10:10:00Z",
        "pressure": 2.4
      }
    ]
  },
  {
    "name": "Pump B",
    "pressure": 3.1,
    "running": false,
    "status": "idle",
    "history": [
      {
        "timestamp": "2026-08-12T10:00:00Z",
        "pressure": 3.4
      },
      {
        "timestamp": "2026-08-12T10:05:00Z",
        "pressure": 3
      },
      {
        "timestamp": "2026-08-12T10:10:00Z",
        "pressure": 2.9
      }
    ]
  }
]
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onChange`** (into an input, `object`): Writes the tile's row augmented with the changed child value whenever an input child changes.

<details>

<summary>Example</summary>

```json
{
  "index": 0,
  "name": "Pump A",
  "pressure": 2.4,
  "form1": {
    "value": 42
  }
}
```

</details>

**`onButtonClick`** (into an input, `object`): Writes an event envelope when a button child is clicked. Pending child input values of the same tile are merged in.

<details>

<summary>Example</summary>

```json
{
  "index": 0,
  "clickedBy": "button1",
  "buttonText": "Go",
  "name": "Pump A",
  "pressure": 2.4
}
```

</details>

**`onGroupClick`** (into an input, `object`): Writes the tile's row (plus pending child input values) when the tile is clicked.

<details>

<summary>Example</summary>

```json
{
  "index": 0,
  "name": "Pump A",
  "pressure": 2.4
}
```

</details>

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Data binding</summary>

* **Child bindings**: Per child (by id), the row fields that feed its properties; set through the binding editor or set_group_bindings.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Horizontal axis**: How the tiles line up left to right.
  * **Justification**: Where the tiles of a row sit across the width; left, center and right keep the spacing, the space variants spread the tiles over the width. Choices: Left, Center, Right, Space between, Space around, Space evenly. *Set per screen.*
  * **Tiles that do not fit**: Wrap: they start a new row below. One row: all tiles stay in one row that scrolls sideways and stops at every tile; the box keeps the height of one tile and its width is what the row shows. Choices: Wrap into rows, One row, scrolls sideways. *Set per screen.*
  * **Show arrows**: Buttons at both ends of the row that move it by one tile. Only when Tiles that do not fit is One row, scrolls sideways. *Set per screen.*
  * **Show dots**: One dot per tile at the bottom of the box: the dots of the tiles in view are filled, and a dot moves the row to its tile. Only when Tiles that do not fit is One row, scrolls sideways. *Set per screen.*
  * **Spacing**: Margin in px on both sides of every tile, so neighbours sit twice this apart. Only when Justification is Left, Center or Right.
* **Vertical axis**: How the rows of tiles stack top to bottom.
  * **Justification**: Where the rows of tiles sit down the height; top, center and bottom keep the spacing, the space variants spread the rows over the height. Choices: Top, Center, Bottom, Space between, Space around, Space evenly. *Set per screen.*
  * **Spacing**: Margin in px below every tile. Only when Justification is Top, Center or Bottom.

</details>

## Good to know

* It holds other widgets and repeats them, one tile per data row.

<!-- /generated -->
