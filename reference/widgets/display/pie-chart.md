---
description: >-
  Pie, doughnut, funnel or pyramid chart of categorical shares or narrowing stages from data rows, with clickable slices and stages
---

# Pie Chart

<figure><img src="../../../.gitbook/assets/widget-pie-chart.png" alt="Doughnut chart of reject reasons on the early shift, with labels for fill level, label position, cap torque, foreign matter and other" width="608"><figcaption></figcaption></figure>

A pie chart shows how a whole splits into parts: which reject reasons dominate, which lines use the most energy, which products fill the week. Draw it as a pie or a doughnut, with labels, a legend and tooltips. It takes rows of data; you pick the field that names a slice and the field that sizes it. Where your rows know their colours, a stop reason with the colour it has everywhere else for example, pick the field that colours each slice as well; a row without a colour takes the palette's.

**Funnel and pyramid.** As a *funnel*, the rows are stages from the top down, each as wide as its value: how many bottles are filled, capped and shipped. As a *pyramid*, they are layers from the base up, each as high as its share. Pick either as the **Chart type**.

**Good for:** reject and downtime reasons, shares of output or energy, product mix.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/pie-chart. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The slices or stages to plot, a stage per row in the rows' order. The argument and value fields are selected in the Data settings (auto-detected on first bind). A row may carry the color of its slice or stage in the field **Color field** names; a row without one takes its palette color.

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

* **Argument field**: Field that names the slices, or the stages of a funnel or pyramid.
* **Value field**: Field that sizes the slices, or the stages of a funnel or pyramid; a row whose value is no number of 0 or more is no stage.
* **Color field**: Field that colors the slices or stages: a CSS color (#ff8800, red) or a theme color name (accent, error). None, or a row without a color, takes the palette color of its place.
* **Unit**: Text appended to every slice or stage label after the value, e.g. %; empty appends nothing.
* **Display label infront of value**: Puts the slice or stage name and a colon before the value in every label.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Title**: Title shown above the chart; empty shows none.
* **Chart type**: Pie: a full disc. Doughnut: a ring with a hollow center half the radius wide. Funnel: the rows as stages from the top down, in their order, each as wide as its value against the largest; its labels add each stage's share of the first. Pyramid: the rows as layers from the base up, each as high as its share of the total, which its labels add. Funnel and pyramid do not animate. Choices: Pie, Doughnut, Funnel, Pyramid.
* **Show tooltips**: Shows a popup with name and value when hovering a slice or stage.
* **Show labels**: Shows a value label on every slice or stage; those with value 0 get none. *Set per screen.*
* **Label position**: Placement of the labels: on the slice or stage, aligned in columns beside the chart, or outside next to it. Choices: Inside, Columns, Outside. *Set per screen.*
* **Inner margin**: Empty space between the chart and the widget edge in px.
* **Palette**: Colors given to the slices or stages in order; empty gives shades of the app accent color. One whose row carries its own color (Color field) takes that one.

</details>

<details>

<summary>Legend</summary>

* **Visible**: Shows the legend. *Set per screen.*
* **Title**: Title shown above the legend items; empty shows none.
* **Vertical alignment**: Vertical placement of the legend block in the widget. Choices: Top, Bottom. *Set per screen.*
* **Horizontal alignment**: Horizontal placement of the legend block in the widget. Choices: Right, Center, Left. *Set per screen.*
* **Orientation**: Stacks legend items in a column or lays them in a row. Choices: Vertical, Horizontal. *Set per screen.*
* **Marker size**: Size of the color marker in every legend item in px.

</details>

<!-- /generated -->
