---
description: >-
  Displays a single live value with number/date formatting and JSON tree rendering for objects, markdown from data as formatted text, a number with its change against a second value as an arrow and a difference, or ticks by itself as a clock, a countdown to a moment or the time since one
---

# Value Box

<figure><img src="../../../.gitbook/assets/widget-value-box.png" alt="Value boxes showing bottles filled, OEE and an oven temperature in red, and a value box rendering the current order as a JSON tree" width="1258"><figcaption></figcaption></figure>

A value box shows one live value, big and clear: a count, a percentage, a temperature, a text. Numbers and dates take a format, a prefix and a suffix, so 18460 reads as 18,460 and 193.6 as 193.6 °C. Your logic can change the text color, for example to red when a limit is crossed. Hand it an object or a list and it renders a JSON tree the user can fold, which helps while you build and test.

**Change.** Link a second value, the one before or the planned one, and set **Change** to the difference or the percentage: an arrow and the difference stand beside the value, green or red by which way is good.

**Time.** With the format *clock* it shows the time now and needs no value. *countdown* counts down to the moment it is given and tells your logic when it gets there; *timeSince* shows the time passed.

**Formatted text.** With the format *markdown* it shows a text from your logic with headings, lists, tables and links, such as an answer from an AI model or a shift note.

**Good for:** key figures on dashboards, current setpoints and readings, changeover countdowns, notes and AI answers, a quick look at what an executor returns.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/value-box. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`value`** (from an output, `string | number | boolean | object | array | null`): Accepts various data for display. Handles strings, numbers, objects and images. Under the formats `countdown` and `timeSince` it is the moment the box counts to or from; what names no moment shows the placeholder. The format `clock` shows the time now and reads no value.

<details>

<summary>Example</summary>

```json
42.7
```

</details>

**`compareValue`** (from an output, `number | null`): The number the value is compared with: what it was, or what was planned. With the Change setting on, an arrow and the difference stand beside the value while both are numbers; anything else on either side shows the box without a change.

<details>

<summary>Example</summary>

```json
40.2
```

</details>

**`clear`** (from an output, `boolean`): Truthy values clear the displayed value.

<details>

<summary>Example</summary>

```json
true
```

</details>

**`textColor`** (from an output, `string`): CSS color for the displayed text (overrides the configured color). It colors the value alone: a change beside it keeps its own color, and so do the links, quotes and fold titles of formatted text.

<details>

<summary>Example</summary>

```json
"#62a378"
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onClick`** (into an input, `string | number | boolean | object | array | null`): Writes the currently displayed value when the box is clicked. Exceptional use only - click semantics belong to buttons; a click that must carry a value is a button firing an executor whose input holds it.

**`onCountdownEnd`** (into an input, `string | number`): Writes the moment once when a countdown (format `countdown`) reaches it, in every window that shows it ticking then. A moment already past when the box first sees it writes nothing: a value restored by a reload, a page shown after the moment.

**`onClick`** (fires a trigger): Triggers the linked executor when the box is clicked.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Look &amp; feel</summary>

* **Font size**: Font size of the shown value in px. *Set per screen.*
* **Font weight**: Weight of the value text. Choices: Normal, Bold, Bolder.
* **Horizontal alignment**: Horizontal position of the value inside the box. Formatted text aligns its lines as its text says. Choices: Left, Center, Right.
* **Vertical alignment**: Vertical position of the value inside the box. Choices: Top, Middle, Bottom.
* **Text color**: Color of the value text; empty or auto keeps the theme's, a bound textColor overrides it.
* **Format**: How a number or a date is shown: a named format (fixedPoint, shortDate) or a pattern (#,##0.00, dd.MM.yyyy HH:mm); empty shows the value as it is. The format says how the value is read: a number format shows a number, a date format reads a moment - an instant, a calendar date (that day on the user's clock) or milliseconds since 1970. Three formats tick by themselves, once a second: clock shows the time now, countdown the time left until the moment the value names, timeSince the time passed since that moment. markdown shows a text as formatted text: headings, lists, tables, links and folds, cleaned before it is shown.
* **Prefix**: Text put in front of the shown value; objects, images and formatted text ignore it.
* **Suffix**: Text put after the shown value; objects, images and formatted text ignore it.
* **Placeholder**: Text shown in gray italics while no value has arrived or after clear; empty by default. An empty string from the backend shows an empty box.
* **Change**: Shows the change against the comparison value beside the value: an arrow and the difference with its sign. Shown while the value and the comparison are both numbers; a clock, a countdown, a time since and a date show none. In percent a comparison of 0 shows the arrow alone. Choices: None, Difference: the value minus the comparison, in the box's number format, Percent: the difference in percent of the comparison.
* **Clock format**: How the clock shows the time: a named format (longTime, shortTime, longDateLongTime) or a pattern (HH:mm:ss, dd.MM.yyyy HH:mm); empty shows longTime, the time with seconds in the app's language. Only when Format is `clock`.
* **Duration format**: How the time left or the time passed is shown; each choice shows 1 day, 2 hours, 5 minutes and 9 seconds. The largest unit shown counts everything above it, and days come with their word in the app's language. Choices: Hours, minutes, seconds: 26:05:09, Hours, minutes: 26:05, Minutes, seconds: 1565:09, Days, hours, minutes, seconds: 1 day 02:05:09, Seconds: 93909.
* **Change position**: Where the arrow and the difference stand: after the value on its line, or below it. Choices: After the value, Below the value. Only when Change is Difference: the value minus the comparison, in the box's number format or Percent: the difference in percent of the comparison.
* **Good direction**: Which way is better: the change takes the theme's success color where it goes that way and its error color where it goes the other. Without a judgement, and where nothing changed, it takes the box's text color. A bound textColor colors the value alone. Choices: Up is good, Down is good, No judgement. Only when Change is Difference: the value minus the comparison, in the box's number format or Percent: the difference in percent of the comparison.

</details>

<!-- /generated -->
