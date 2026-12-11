---
description: >-
  Full-featured table of rows — editing, selection, grouping, filtering and PDF/Excel/CSV export; a cell shows its value as text, a bar, a lamp or a trend line
---

# Data Grid

<figure><img src="../../../.gitbook/assets/widget-data-grid.png" alt="Data grid of production orders with search, header filters, footer sums, delayed orders in red and finished orders in green" width="1048"><figcaption></figcaption></figure>

A data grid shows rows as a table that users work with: they sort and filter by any column, search, group rows by dragging a column header into the group panel, and read totals in the footer. Rules color cells or whole rows by their values. With editing on, users add, change and delete rows, and every change reaches your logic as an event carrying the row. The rows export to PDF, Excel or CSV.

**Cells that show more.** **Show as** in **Columns** draws a column's values as a bar between two limits, as a lamp in the color of a status, or as a trend line from a list of numbers. Sorting, filtering and export still work on the values. Such a cell only shows; a bar or a lamp column is edited in the edit form.

**Dates** in edited rows leave as `2026-10-01` (a date), `08:30:00` (a time of day) or `2026-10-01T06:30:00Z` (date and time, in UTC), the same forms the form writes. A date stored as midnight UTC shows as that day everywhere.

**A key column**, a personnel or machine number for example, gets **Insert only** as its **Editing** in **Columns**: it takes its value when a row is added, a new row is not saved without one, and from then on the value is locked. **Before a delete** the grid asks a question you can write yourself in **Data editing**, *Delete this task?* instead of the default question about a record.

**Good for:** order and stock lists, master data maintenance, logs and reports.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/data-grid. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<any>`): The rows to display. Column configuration is scanned from the first rows at design time and refined via the Content settings; arrays of primitives get generated `index`/`value` columns.

<details>

<summary>Example</summary>

```json
[
  {
    "id": 1,
    "device": "Pump A",
    "pressure": 2.4,
    "status": "running"
  },
  {
    "id": 2,
    "device": "Pump B",
    "pressure": 3.1,
    "status": "idle"
  },
  {
    "id": 3,
    "device": "Compressor",
    "pressure": 5.8,
    "status": "running"
  }
]
```

</details>

**`options`** (from an output, `object`): Provides dropdown, tag, segmented choice and tree select options per field at runtime, replacing the statically configured options of that field.

<details>

<summary>Example</summary>

```json
{
  "status": [
    "running",
    "idle",
    [
      "Under maintenance",
      "maintenance"
    ]
  ]
}
```

</details>

**`rowFilter`** (from an output, `object`): Pre-sets the row filter: one entry per column. It is where the filter starts on each visit: the user may change or clear it, and a new value applies again.

<details>

<summary>Example</summary>

```json
{
  "device": "Pump"
}
```

</details>

**`rowFilterOperation`** (from an output, `object`): The comparison operation per row-filtered column, e.g. `contains`, `=`, `>=`.

<details>

<summary>Example</summary>

```json
{
  "device": "contains"
}
```

</details>

**`headerFilter`** (from an output, `object`): Pre-selects header-filter values: one value or an array of values per column. It is where the filter starts on each visit: the user may change or clear it, and a new value applies again. `false`, `0` and empty select nothing; in an array `false` and `0` are values: `[false]`.

<details>

<summary>Example</summary>

```json
{
  "status": [
    "running",
    "idle"
  ]
}
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onInsert`** (into an input, `object`): Writes the newly added row when a user inserts one.

**`onChange`** (into an input, `object`): Writes the edited row when a user saves an update: the whole row merged with the changed fields. In batch mode one event per changed row.

**`onDelete`** (into an input, `string | number`): Writes the removed row's key when a user deletes it: its `id`, or its `index` when the rows carry none.

**`onSelectionChange`** (into an input, `object | Array<object>`): Writes the selection: the selected row in `single` selection mode, an array of rows in `multiple` mode.

**`onRowClick`** (into an input, `object`): Writes the clicked row.

**`onLinkClick`** (into an input, `object`): Writes the clicked row plus `__origin__` (the clicked column's data field) when a column marked *Is Clickable* is clicked.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Content</summary>

* **Columns**: Columns of the grid, in display order; scanned from the bound rows at design time.
  * **Data field**: Key of the row field the column shows.
  * **Column name**: Header text of the column; empty derives it from the data field.
  * **Visibility**: visible shows the column, detail moves it into the expandable row detail, hidden hides it but keeps it in the column chooser, removed drops it. Choices: Visible, Detail, Hidden, Removed.
  * **Editing**: optional lets users edit the value, required refuses to save without one, insertOnly takes the value when a row is added - the new row is not saved without one - and locks it from then on (a natural key), disabled locks the value, hidden leaves it out of the edit form and locks it in place. Choices: Optional, Required, Insert only, Disabled, Hidden.
  * **Width**: Width of the column in px; empty sizes it to its content (or evenly, with column auto width off).
  * **Pinned**: Pins the column to the left or right edge so it stays while the grid scrolls sideways; the row buttons follow to the right edge. Choices: Not pinned, Left, Right.
  * **Initial sort**: Sorts the rows by this column when the grid opens; users can still re-sort. Choices: None, Ascending, Descending.
  * **Footer summary**: Shows a total for this column in the footer, formatted like the column: sum, average, minimum, maximum or the count of values. Choices: None, Sum, Average, Minimum, Maximum, Count.
  * **Editor widget**: Editor used for the value; also sets the column format (number, date) or preview (media). Choices: Text, Text area, Number, Slider, Date/Time, Date range, Calendar, Dropdown, Tags, Checkbox, Switch, Color, Rating (stars), Segmented choice (buttons), Duration (hours and minutes), Tree select (options in a hierarchy), Position (where the device is), Rich text (formatted text), Code (JSON, YAML, JavaScript), Media.
  * **Show as**: How the cell shows the value: value as the column formats it, bar as a bar between the bar minimum and maximum (the value is a number), lamp as a lamp in the color mapped to the value, trend as a trend line (the value is a list of numbers). A bar, a lamp or a trend line only shows: the column does not edit in its cell - in the edit form a bar or a lamp column edits as the value it is -, and sorting, filtering and search work on the value, as grouping, the summaries and the export do. Choices: Value, Bar, Lamp, Trend line.
  * **Is clickable**: Where onLinkClick is linked, shows the cell text as a link, in the grid and in the detail table: pressing it emits onLinkClick with the row and __origin__ set to this data field. Not linked, the cells stay plain text. Only when Editor widget is Text.
  * **Minimum**: Lowest value the editor accepts; empty sets no limit. Only when Editor widget is Number.
  * **Maximum**: Highest value the editor accepts; empty sets no limit. Only when Editor widget is Number.
  * **Default value**: Value a new row starts with in this column. Only when Editor widget is Number.
  * **Show keypad**: Opens a large keypad on screen when the field is tapped or clicked, for touch terminals and gloved hands; the device's own keyboard stays closed, a hardware keyboard still types. OK writes the number, held to Minimum and Maximum; Cancel or a tap outside keeps the value. Only when Editor widget is Number.
  * **Precision**: Decimal places shown in the cell and its editor, exactly: 2 shows 4.50 and 4.00, 0 whole numbers. Only when Editor widget is Number.
  * **Currency**: Three-letter ISO 4217 code in capitals, e.g. EUR, that formats the value as money; empty shows a plain number. Only when Editor widget is Number.
  * **Handle large numbers**: Abbreviates large numbers in the cell (12K, 3M); the editor keeps the full number. Only when Editor widget is Number.
  * **Date type**: Kind of value in the column: a date, a time of day or both; sets the picker and the column type. Choices: Date only, Time only, Date & time. Only when Editor widget is Date/Time.
  * **Format description**: How the display format is chosen: preset picks a named format, explicit composes one from its parts. Choices: Use preset, Explicit. Only when Editor widget is Date/Time.
  * **Discover options**: Adds the values the rows already carry in this column to the options, so every stored value can be picked again. Only when Editor widget is Dropdown.
  * **Options**: Options the column offers, comma separated; label:value shows the label and writes the value. The options output replaces them at runtime. Only when Editor widget is Dropdown.
  * **Switched on text**: Text shown on the switch while it is on. Only when Editor widget is Switch.
  * **Switched off text**: Text shown on the switch while it is off. Only when Editor widget is Switch.
  * **Selection**: The options show as buttons side by side. One: the value is the pressed option's value, null while none is pressed. Several: the value is a list of the pressed options' values. Choices: One option, Several options. Only when Editor widget is Segmented choice (buttons).
  * **Unit**: Unit of the value, which is a number, never a text or a time of day: 90 in minutes, 1.5 in hours and 5400 in seconds all show 1:30 h. Typed as hours and minutes (1:30); a number without a colon is hours. Choices: Minutes, Hours, Seconds. Only when Editor widget is Duration (hours and minutes).
  * **Show seconds**: Shows and takes seconds too (1:30:15 h); off, the value shows rounded to the minute. Only when Editor widget is Duration (hours and minutes).
  * **Allow selecting parents**: Lets users pick an option that has options under it; off, only the options at the ends of the hierarchy can be picked. Only when Editor widget is Tree select (options in a hierarchy).
  * **Enable searching**: Shows a search box above the tree that filters its options. Only when Editor widget is Tree select (options in a hierarchy).
  * **Language**: Language the text is highlighted as. JSON also checks that the text parses: a text that does not is marked invalid. The value is the text either way. Choices: Plain text, JSON, YAML, JavaScript. Only when Editor widget is Code (JSON, YAML, JavaScript).
  * **Restrictions**: Limits on the files users may add. Only when Editor widget is Media.
    * **Allowed file types**: File categories the picker allows; empty allows every category. On phones and tablets Photo adds the camera, or alone replaces the picker with it. Sound recording and Video recording each add a recorder where they are ticked, never by an empty list: sound where the browser can record, video on phones and tablets. A device that cannot record shows the picker instead. Choices: Photo, Sound recording, Video recording, Text, Documents, Spreadsheets, Presentations, Images, Audio, Video, Archives, Web. Only when Editor widget is Media.
    * **Maximum number of files**: Number of files the field holds; a larger selection takes the first ones, and the button disables once reached. With 1 (the default) the value is that one file's entry, null while empty (a file field); with more a list of entries (a files field). Only when Editor widget is Media.
    * **Aspect ratio**: Crops every added image to this width-to-height ratio, centered; original keeps the picture as it is. Choices: Original, 16/9, 4/3, 7/5 (DIN A4). Only when Editor widget is Media.
    * **Resolution**: Shrinks every added image to a longest side of 640 (preview), 1920 (balanced) or 2560 px (high), re-encoded as JPEG; original keeps it. Choices: Original, Preview, Balanced, High. Only when Editor widget is Media.
  * **Thumbnail size**: Height of the preview in the cell in px. Only when Editor widget is Media.
  * **Allow uploading**: Lets users add files and take them off where the record is edited: the value is then a file's entry, or a list of entries (see Restrictions). Off, the field only shows its file. Only when Editor widget is Media.
  * **Media type**: File kind of the cell (png, jpeg, gif, webp, svg, pdf); set, the cell shows a preview and loses sorting, filtering, search and export; empty shows no preview. Choices: PNG, JPEG, GIF, WebP, SVG, PDF, No preview. Only when Editor widget is Media.
  * **Is central element**: Shows the media large and full width in the edit form. Only when Editor widget is Media.
  * **Bar minimum**: Value at which the bar is empty. Only when Show as is Bar.
  * **Bar maximum**: Value at which the bar is full. Only when Show as is Bar.
  * **Show value**: Shows the number beside the bar, in the column's format; off shows the bar alone. Only when Show as is Bar.
  * **Lamp colors**: Colors by value: the cell's value is matched against these entries; no match shows a dim grey lamp. Only when Show as is Lamp.
    * **Value**: Status this entry matches, compared as text; an object is matched by its status field. Only when Show as is Lamp.
    * **Color**: Lamp color for this status; transparent hides the lamp, empty or auto keeps the theme's. Only when Show as is Lamp.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Appearance**: Layout and styling of the grid.
  * **Paging mode**: virtual loads rows as the user scrolls; standard splits them into pages with a pager below. Choices: Infinite scrolling, Paged view. *Set per screen.*
  * **Detail mode**: How detail columns show under an expanded row: horizontal as a nested table, vertical as a card with labels above values. Where updating is allowed users edit them in either, each change saved at once, whatever the editing mode. Choices: Table, Card.
  * **Detail card columns**: Columns for the fields of the detail card: 1 stacks them, auto fits as many as the width allows. Choices: Auto, 1, 2, 3, 4, 5, 6. *Set per screen.*
  * **Custom content size**: Font size of cell values, filter inputs and editors in px; empty keeps the theme's. *Set per screen.*
  * **Custom label size**: Font size of column headers and popup titles in px; empty keeps the theme's. *Set per screen.*
  * **Show borders**: Draws a border around the grid.
  * **Show headers**: Shows the header row.
  * **Show vertical lines**: Draws lines between columns.
  * **Show horizontal lines**: Draws lines between rows.
  * **Alternate row color**: Shades every second row.
  * **Column auto width**: Sizes each column to its content; off, the columns share the width evenly. *Set per screen.*
  * **Wrap long text**: Wraps cell text onto several lines instead of cutting it off.
  * **Empty text**: Text shown when there are no rows; empty says it in the app's language (No data), a space shows none.
* **Data display**: What users can do with the rows: select, sort, group, filter, search.
  * **Selection mode**: none, single (click selects one row) or multiple (checkboxes); a change emits onSelectionChange with the row or the rows. Choices: None, Single, Multiple.
  * **Allow column reordering**: Lets users drag column headers to reorder the columns. *Set per screen.*
  * **Allow column resizing**: Lets users drag header edges to resize the columns. *Set per screen.*
  * **Allow column pinning**: Lets users pin columns to the left or right edge from the header menu. *Set per screen.*
  * **Allow column choosing**: Adds a column chooser button to show or hide columns.
  * **Allow multiple column sorting**: Lets users sort by several columns at once; off, sorting one column replaces the previous sort.
  * **Allow grouping**: Shows the group panel, so users drag headers into it to group rows, plus an expand/collapse all button.
  * **Allow searching**: Adds a search box to the toolbar that filters rows by text.
  * **Allow row filtering**: Adds a filter row under the headers with an input per column. A filter linked to rowFilter is where it starts: the user may change or clear it.
  * **Allow header filtering**: Adds a funnel icon to each header that filters by a searchable list of the column's values. A filter linked to headerFilter is where it starts: the user may change or clear it; false, 0 and empty in it filter nothing.
  * **Allow filter building**: Shows the filter panel below the grid, where users build and edit combined filters.
  * **Show item count**: Shows the row count in a footer under the first visible column.
* **Data editing**: Adding, editing and deleting rows, and what the change events carry.
  * **Mode**: cell saves each cell as it is left, batch collects cell edits until the user saves them all, row edits a whole row inline, form expands the row into a form inside the grid with Save and Cancel under it (give the grid the height for the form, or the user scrolls to the buttons), popup opens a full-screen form. Choices: Cell, Batch, Row, Form, Popup.
  * **Start editing on**: In cell and batch mode: a click or a double click opens the cell editor; double click keeps a click free for selecting the row. Choices: Click, Double click.
  * **Allow adding**: Adds a toolbar button that inserts a row; saving it emits onInsert with the new row.
  * **Allow updating**: Lets users edit rows; saving emits onChange with the whole row and the changes applied.
  * **Allow deleting**: Adds a delete button to each row; deleting emits onDelete with the row's id (or index).
  * **Delete confirmation text**: Question asked before a row is deleted; empty asks the default question in the app's language. Batch mode asks none: the row is marked and deleted with the save.
  * **Delete confirmation title**: Heading of the delete confirmation; empty shows none.
* **Data export**: Export buttons in the toolbar.
  * **Allow PDF export**: Adds a toolbar button that downloads the rows as a PDF; in multiple selection with rows selected, only those.
  * **Allow Excel export**: Adds a toolbar button that downloads the rows as an Excel file; in multiple selection with rows selected, only those.
  * **Allow CSV export**: Adds a toolbar button that downloads the rows as a CSV file; in multiple selection with rows selected, only those.
  * **Hint text**: Label of the export buttons; the format name follows it.
  * **File name**: Name of the downloaded file, without extension.
* **Conditional formatting**: Rules that color cells or whole rows by the value in one column; the first matching rule wins.
  * **Column (data field)**: Data field of the column the rule reads, as listed under Content.
  * **Format rule**: Comparison of the column value with the value to match: text_contains ignores case, text_equals is exact, greater/less compare numbers or dates. Choices: Text contains, Text is equal, Value is greater than, Value is less than.
  * **Apply to whole row**: Colors every cell of the row when the chosen column matches; off colors only that cell.
  * **Background color**: CSS color applied to the matching cells, e.g. green or #ffa500.
  * **Value to match**: Value the column is compared with: text for contains and equals, number or text for greater and less than. Only when Format rule is Text contains, Text is equal, Value is greater than or Value is less than.

</details>

<!-- /generated -->
