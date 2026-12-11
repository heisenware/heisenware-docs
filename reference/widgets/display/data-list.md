---
description: >-
  Form-styled list of records with search, inline editing, an order set by drag and per-field editor configuration
---

# Data List

<figure><img src="../../../.gitbook/assets/widget-data-list.png" alt="Data list of four machines on line 2 with a search box, each item showing machine, status, speed and next service date" width="1048"><figcaption></figcaption></figure>

A data list shows records as a list of small forms: each item lays out its fields with labels, in as many columns as you like. Users search the list, select items, and, when you allow it, edit or delete them in place; every change goes to your logic. Each field chooses its editor, from text and numbers to dates, dropdowns and switches.

**Order.** With **Allow reordering** users drag the items into the order they want, for example the jobs of a shift. Each move sends your logic all items in the new order.

**Dates** in edited records leave as `2026-10-01` (a date), `08:30:00` (a time of day) or `2026-10-01T06:30:00Z` (date and time, in UTC), the same forms the form writes. A date stored as midnight UTC shows as that day everywhere.

**Good for:** machine and device lists, maintenance and inspection records, job queues, lists users work through on a tablet.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/data-list. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The items to display. Field configuration is scanned from the first items at design time and refined via the Content settings.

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

**`searchValue`** (from an output, `string`): Sets the search box content programmatically.

<details>

<summary>Example</summary>

```json
"pump"
```

</details>

**`editable`** (from an output, `boolean`): Truthy switches inline editing on, falsy off.

<details>

<summary>Example</summary>

```json
true
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onChange`** (into an input, `object`): Writes the edited item after an inline edit.

**`onDelete`** (into an input, `string | number`): Writes the removed item's key when a user deletes it: its `id`, or its `index` (its place in `data`, counted from 0) when the records carry none.

**`onItemClick`** (into an input, `object`): Writes the clicked item.

**`onSelectionChange`** (into an input, `object | Array<object>`): Writes the selection: the selected item in `single` selection mode, an array in `multiple` mode.

**`onReorder`** (into an input, `object`): Writes once per move when a user puts an item in another place, by its handle or with Shift and an arrow key (`dataHandling.allowReordering`): `items`, every item in the new order; `item`, the moved item; `to`, its new place, counted from 0. Store the order from `items`, or one item's new place from `item` and `to`. A record is written as delivered, with what was edited in it since. The list never sorts `data` itself: it shows the new order until `data` delivers again. No item moves while a search filters the list.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Content</summary>

* **Data fields**: The fields every item shows, in this order.
  * **Data field**: Key of the record field.
  * **Label**: Label shown for the field; empty shows the key.
  * **Column span**: Columns the field spans inside the item (see column count).
  * **Visible**: Shows the field in the item.
  * **Editor widget**: How the field is shown and edited. Choices: Text, Text area, Number, Slider, Date/Time, Date range, Calendar, Dropdown, Tags, Checkbox, Switch, Color, Rating (stars), Segmented choice (buttons), Duration (hours and minutes), Tree select (options in a hierarchy), Position (where the device is), Rich text (formatted text), Code (JSON, YAML, JavaScript), Media.
  * **Minimum**: Lowest value the editor accepts; empty sets no limit. Only when Editor widget is Number.
  * **Maximum**: Highest value the editor accepts; empty sets no limit. Only when Editor widget is Number.
  * **Show keypad**: Opens a large keypad on screen when the field is tapped or clicked, for touch terminals and gloved hands; the device's own keyboard stays closed, a hardware keyboard still types. OK writes the number, held to Minimum and Maximum; Cancel or a tap outside keeps the value. Only when Editor widget is Number.
  * **Precision**: Decimal places shown for the value, exactly: 2 shows 4.50 and 4.00, 0 whole numbers. Only when Editor widget is Number.
  * **Currency**: Three-letter ISO 4217 code in capitals, e.g. EUR, that formats the value as money; empty shows a plain number. Only when Editor widget is Number.
  * **Handle large numbers**: Abbreviates large numbers (12K, 3M). Only when Editor widget is Number.
  * **Date type**: Kind of value the picker edits: a date, a time of day or both. Choices: Date only, Time only, Date & time. Only when Editor widget is Date/Time.
  * **Format description**: How the display format is chosen: preset picks a named format, explicit composes one from its parts. Choices: Use preset, Explicit. Only when Editor widget is Date/Time.
  * **Discover options**: Adds the values the bound records already carry in this field to the options. Only when Editor widget is Dropdown.
  * **Options**: Options the field offers, comma separated; label:value shows the label and writes the value. The options output of the widget replaces them at runtime. Only when Editor widget is Dropdown.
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
  * **Thumbnail size**: Height of the preview in px. Only when Editor widget is Media.
  * **Allow uploading**: Lets users add files and take them off where the record is edited: the value is then a file's entry, or a list of entries (see Restrictions). Off, the field only shows its file. Only when Editor widget is Media.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Appearance**: Layout and typography of the items.
  * **Column count**: Columns for the fields inside one item: 1 stacks them, auto fits as many as the width allows. Choices: Auto, 1, 2, 3, 4, 5, 6. *Set per screen.*
  * **Label location**: Where a field's label sits: left of, right of or above its value. Choices: Left, Right, Top. *Set per screen.*
  * **Label mode**: Static: label beside the value. Floating: label inside the editor, rising once it holds a value. Hidden: no label. Outside: label outside the editor box. Choices: Static, Floating, Hidden, Outside. *Set per screen.*
  * **Custom content size**: Font size of the values in px; empty keeps the theme's. *Set per screen.*
  * **Custom label size**: Font size of the labels in px; empty keeps the theme's. *Set per screen.*
  * **Custom vertical spacing**: Space below each field in px; empty keeps 10 px. *Set per screen.*
  * **Show colon**: Puts a colon after every label.
* **Data handling**: Selection, search, editing, deletion and reordering of items.
  * **Selection mode**: none, single or multiple; a change emits onSelectionChange with the clicked item (single) or the items just added (multiple). Choices: None, Single, Multiple.
  * **Allow searching**: Adds a search box above the list that matches text in the visible fields.
  * **Allow updating**: Lets users edit the fields of an item; every edit emits the change.
  * **Allow deleting**: Lets users delete items; deleting emits onDelete with the item's id, or its index where the records carry none.
  * **Allow reordering**: Lets users put the items in order: an item is dragged by its handle, or moved with Shift and an arrow key while the list has the focus. Each move emits onReorder with every item in the new order; the list shows that order until the data arrives again. No item moves while a search filters the list.

</details>

<!-- /generated -->
