---
description: >-
  Pivot table of raw rows, one object per record: sums, counts, averages, minimums or maximums by the fields in its rows and columns, with totals, a field chooser for the user and Excel export
---

# Pivot Table

<figure><img src="../../../.gitbook/assets/widget-pivot-table.png" alt="Pivot table of rejected bottles by line and shift, with totals for each row and column" width="1048"><figcaption></figcaption></figure>

A pivot table sums up raw rows by any of their fields: rejects by line and shift, hours by order and month, output by product and week. You deliver one row per record and nothing summed; the table groups them and shows sums, counts, averages, minimums or maximums, with totals. Dates group by year, quarter, month and day.

Users open and close the levels, sort, filter, and drag the fields to see the same data from another side; each of these can be switched off. The table exports to Excel as it stands. A click on a number gives your logic the rows behind it, 1000 at most, for example to list them in a [data grid](data-grid.md).

**Good for:** reject and downtime analysis, output and consumption reports, controlling.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/pivot-table. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The records to analyse, one row each and not summed: the table groups them by the fields in its rows and columns and sums its value fields itself. A field is a dot path into a row (`customer.name`); a date arrives as `2026-10-01` or `2026-10-01T06:30:00Z` and groups by year, quarter, month and day. The fields are scanned from the first rows at design time and set in the Content settings. A single object is one row.

<details>

<summary>Example</summary>

```json
[
  {
    "date": "2026-01-14",
    "region": "North",
    "product": "Pump",
    "amount": 4800,
    "quantity": 4
  },
  {
    "date": "2026-01-22",
    "region": "South",
    "product": "Valve",
    "amount": 1440,
    "quantity": 12
  },
  {
    "date": "2026-02-03",
    "region": "North",
    "product": "Valve",
    "amount": 960,
    "quantity": 8
  },
  {
    "date": "2026-02-17",
    "region": "West",
    "product": "Pump",
    "amount": 2400,
    "quantity": 2
  },
  {
    "date": "2026-03-09",
    "region": "South",
    "product": "Pump",
    "amount": 3600,
    "quantity": 3
  },
  {
    "date": "2026-03-28",
    "region": "West",
    "product": "Sensor",
    "amount": 1800,
    "quantity": 20
  },
  {
    "date": "2026-04-06",
    "region": "North",
    "product": "Sensor",
    "amount": 1350,
    "quantity": 15
  },
  {
    "date": "2026-04-19",
    "region": "South",
    "product": "Valve",
    "amount": 1200,
    "quantity": 10
  },
  {
    "date": "2026-05-11",
    "region": "West",
    "product": "Valve",
    "amount": 720,
    "quantity": 6
  },
  {
    "date": "2026-05-25",
    "region": "North",
    "product": "Pump",
    "amount": 6000,
    "quantity": 5
  },
  {
    "date": "2026-06-08",
    "region": "South",
    "product": "Sensor",
    "amount": 2250,
    "quantity": 25
  },
  {
    "date": "2026-06-30",
    "region": "West",
    "product": "Pump",
    "amount": 1200,
    "quantity": 1
  }
]
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onCellClick`** (into an input, `object`): Writes the clicked value cell, a total's included: `rows` and `columns` are the values of its row and column headers, outermost first, in the order the fields stand when it is clicked (empty for a grand total; a date level is its number: year 2026, quarter 1 to 4, month 1 to 12, day 1 to 31), `value` the summary it shows, `field` the data field of its value field and `records` the delivered rows behind the summary, unchanged, the first 1000 at most. A click on a header opens or closes it and writes nothing.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Content</summary>

* **Fields**: The fields of the rows the pivot table offers, each in the area it stands in when the table opens, in this order within an area; scanned from the bound rows at design time.
  * **Data field**: Key of the row field, a dot path into the row (customer.name).
  * **Name**: What the table calls the field; empty derives it from the data field.
  * **Type**: Kind of value: text, a number, or a date that groups by year, quarter, month and day. Choices: Text, Number, Date.
  * **Area**: Where the field stands when the table opens: its values head the rows or the columns, it is summed among the values, it filters the rows from the filter area, or it waits in the field chooser, from which a user brings it in. Choices: Rows, Columns, Values, Filters, Only in the field chooser.
  * **Summary**: How the field is summed where it stands among the values: the sum, the average, the minimum or the maximum of its numbers, or the count of rows. Choices: Sum, Average, Minimum, Maximum, Count.
  * **Format**: How the field's summaries show among the values: a named format (fixedPoint, percent, currency) or a pattern (#,##0.00); empty shows the number as it is.
  * **Grouping**: The levels the date groups by, coarse to fine; each opens to the next. A level without the ones above it merges them: month alone puts every year's March together. Choices: Year, Quarter, Month, Day. Only when Type is Date.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Appearance**: What the pivot table shows besides the summaries.
  * **Show borders**: Draws a border around the table.
  * **Show field areas**: Shows the fields above the table in their areas: filters, values, columns and rows. A user sorts and filters by a field there, and moves it where moving fields is allowed.
  * **Show row totals**: Shows a total row under each row header that opens to the rows of a field below it.
  * **Show row grand total**: Shows the grand total row at the bottom.
  * **Show column totals**: Shows a total column after each column header that opens to the columns of a field below it.
  * **Show column grand total**: Shows the grand total column at the right.
* **Data display**: What users can do with the table: move fields, sort, filter, open and close levels.
  * **Allow moving fields**: Lets users move fields between rows, columns, values and filters: by drag in the field areas, and in the field chooser, which a button opens and which offers every field of the settings. Off, the fields stand where the settings put them.
  * **Allow sorting**: Lets users sort a field's headers by a click on the field, and the rows or the columns by a total through the context menu.
  * **Allow filtering**: Lets users filter the rows by a field's values through the funnel on the field.
  * **Allow expanding**: Lets users open and close the level below a header, one header at a time or all at once through the context menu. Off, every level stands open and stays open.
* **Data export**: The export button above the table.
  * **Allow Excel export**: Adds a button that downloads the table as an Excel file, as it shows: the headers open as they stand, with their totals.
  * **File name**: Name of the downloaded file, without extension.

</details>

<!-- /generated -->
