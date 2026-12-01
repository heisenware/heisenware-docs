---
description: >-
  Pie or doughnut chart of categorical shares from data rows, with clickable slices
---

# Pie Chart

<figure><img src="../../../.gitbook/assets/widget-pie-chart.png" alt="Doughnut chart of reject reasons on the early shift, with labels for fill level, label position, cap torque, foreign matter and other" width="608"><figcaption></figcaption></figure>

A pie chart shows how a whole splits into parts: which reject reasons dominate, which lines use the most energy, which products fill the week. Draw it as a pie or a doughnut, with labels, a legend and tooltips. It takes rows of data; you pick the field that names a slice and the field that sizes it. Where your rows know their colours, a stop reason with the colour it has everywhere else for example, pick the field that colours each slice as well; a row without a colour takes the palette's.

**Good for:** reject and downtime reasons, shares of output or energy, product mix.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/pie-chart. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The slices to plot. The argument and value fields are selected in the Data settings (auto-detected on first bind). A row may carry the color of its slice in the field props.colorField names; a row without one takes its palette color.

<details>

<summary>Example</summary>

```json
[
  {
    "material": "steel",
    "share": 52,
    "color": "#607d8b"
  },
  {
    "material": "aluminium",
    "share": 31,
    "color": "#b0bec5"
  },
  {
    "material": "plastic",
    "share": 17
  }
]
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onPointClick`** (into an input, `object`): Writes the clicked point as `{ argument, seriesName, value }`.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>General</summary>

* **Animate**: Eases the display to new data in one second; off draws every update at once, for fast live data.

</details>

<details>

<summary>Content</summary>

* **Argument field**: Field that names the slices.
* **Value field**: Field that sizes the slices.
* **Color field**: Field that colors the slices: a CSS color (#ff8800, red) or a theme color name (accent, error). None, or a row without a color, takes the palette color.
* **Unit**: Text appended to every slice label after the value, e.g. %; empty appends nothing.
* **Display label infront of value**: Puts the slice name and a colon before the value in every slice label.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Title**: Title shown above the chart; empty shows none.
* **Chart type**: Full disc or a ring with a hollow center half the radius wide. Choices: Pie, Doughnut.
* **Show tooltips**: Shows a popup with name and value when hovering a slice.
* **Show labels**: Shows a value label on every slice; slices with value 0 get none. *Set per screen.*
* **Label position**: Placement of the slice labels: on the slice, aligned in columns beside the pie, or outside next to it. Choices: Inside, Columns, Outside. *Set per screen.*
* **Inner margin**: Empty space between the pie and the widget edge in px.
* **Palette**: Colors given to the slices in order; empty gives shades of the app accent color. A slice whose row carries its own color (Color field) takes that one.

</details>

<details>

<summary>Legend</summary>

* **Visible**: Shows the legend. *Set per screen.*
* **Title**: Title shown above the legend items; empty shows none.
* **Vertical alignment**: Vertical placement of the legend block in the widget. Choices: Top, Bottom. *Set per screen.*
* **Horizontal alignment**: Horizontal placement of the legend block in the widget. Choices: Right, Center, Left. *Set per screen.*
* **Orientation**: Stacks legend items in a column or lays them in a row; empty picks a row when centered, else a column. Choices: Vertical, Horizontal. *Set per screen.*
* **Marker size**: Size of the color marker in every legend item in px. Range 10 to 40.

</details>

<!-- /generated -->
