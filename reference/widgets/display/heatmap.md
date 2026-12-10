---
description: >-
  Heatmap of a value over two categories, a grid of colored cells, from rows with a row field, a column field and a value field; a cell click writes its row, column and value
---

# Heatmap

<figure><img src="../../../.gitbook/assets/widget-heatmap.png" alt="Heatmap of the load of line 2, one row per weekday and one column per two hours, from pale to dark green" width="1048"><figcaption></figcaption></figure>

A heatmap shows a value over two categories as a grid of colored cells, so that patterns stand out: at which hours a line is busy, which machine fails on which shift. Each row of your data is one cell, with a field for its row, one for its column and one for its value; two rows for the same cell add up. Colors run from low to high in steps or continuously, with a color for the middle if you want one. A click on a cell goes to your logic.

**Good for:** load by hour and weekday, faults by machine and shift, energy use over the day.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/heatmap. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The cells to draw: one row per cell. **Row field** names the field that gives a cell's row, **Column field** its column, **Value field** its value (a number, or a text that is one); a field left empty is taken from the first row. Two rows of one cell add up, or the last one wins (**Two rows of one cell**). A pair no row gives a number is an empty cell; a row without a row or a column value is left out. A single object is one row.

<details>

<summary>Example</summary>

```json
[
  {
    "machine": "Press 1",
    "shift": "Early",
    "load": 82
  },
  {
    "machine": "Press 1",
    "shift": "Late",
    "load": 74
  },
  {
    "machine": "Press 1",
    "shift": "Night",
    "load": 41
  },
  {
    "machine": "Press 2",
    "shift": "Early",
    "load": 91
  },
  {
    "machine": "Press 2",
    "shift": "Late",
    "load": 88
  },
  {
    "machine": "Press 2",
    "shift": "Night",
    "load": 63
  },
  {
    "machine": "Lathe",
    "shift": "Early",
    "load": 57
  },
  {
    "machine": "Lathe",
    "shift": "Late",
    "load": 69
  },
  {
    "machine": "Lathe",
    "shift": "Night",
    "load": 22
  },
  {
    "machine": "Mill",
    "shift": "Early",
    "load": 35
  },
  {
    "machine": "Mill",
    "shift": "Late",
    "load": 48
  }
]
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onCellClick`** (into an input, `object`): Writes the clicked cell as `{ row, column, value }`: its row and its column as the rows delivered them, its value (`null` for an empty cell).

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Content</summary>

* **Row field**: Field whose value names a cell's row; empty takes it from the first row.
* **Column field**: Field whose value names a cell's column; empty takes it from the first row.
* **Value field**: Field that gives a cell's value, a number; empty takes the first row's last number.
* **Two rows of one cell**: What a cell shows when several rows name its row and column: their values added up, or the value of the last row. Choices: Add up, Last row.
* **Row order**: Order of the rows, top to bottom: as the rows first name them, or sorted - numbers and dates as what they are, texts naturally (Line 2 before Line 10). Choices: As delivered, Ascending, Descending.
* **Column order**: Order of the columns, left to right: as the rows first name them, or sorted - numbers and dates as what they are, texts naturally (Line 2 before Line 10). Choices: As delivered, Ascending, Descending.

</details>

<details>

<summary>Scale</summary>

* **Low color**: Color of the scale's low end; auto takes a pale tint of the high color.
* **Middle color**: Color in the middle of the scale, for values that lie on two sides of a middle; empty or auto blends the low and the high color alone.
* **High color**: Color of the scale's high end; auto takes the theme's accent.
* **Colors**: Colors a cell by the step its value falls in, or by its value itself. Choices: In steps, Continuous.
* **Steps**: Number of equal steps from the low to the high end, 2 or more; continuous colors take none.
* **Low end**: Value of the scale's low end, where lower values take its color too; empty takes the lowest cell.
* **High end**: Value of the scale's high end, where higher values take its color too; empty takes the highest cell.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Title**: Title shown above the cells, and what a screen reader names the table by; empty shows none.
* **Show values**: Writes its value into every cell where it has room, dark or light against the cell. *Set per screen.*
* **Value format**: How a value is written in the cells, the tooltip and the legend: a named format (fixedPoint, percent) or a pattern (#,##0.0); empty writes the number in the language of the App.
* **Column labels**: Where the column labels stand: above the cells or below them. Choices: Top, Bottom.
* **Label size**: Font size of the row and column labels, the title and the legend in px; a label without room is cut short. *Set per screen.*
* **Value size**: Font size of the values in the cells in px. *Set per screen.*
* **Show tooltips**: Shows a cell's row, column and value while the pointer is over it.
* **Show legend**: Shows the colors of the scale with the values of its ends. *Set per screen.*
* **Legend position**: Where the legend stands: below the cells or right of them. Choices: Bottom, Right. *Set per screen.*

</details>

<!-- /generated -->
