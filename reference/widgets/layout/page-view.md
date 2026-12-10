---
description: >-
  Shows one panel of a list of panels inside its box, chosen by tabs, steps, dots or a bound panel id or name: tabs, a step guide, a detail beside a list
---

# Page View

<figure><img src="../../../.gitbook/assets/widget-page-view.png" alt="Page view with the tabs Key figures, Orders and Maintenance; Key figures shows three values and a sparkline" width="1048"><figcaption></figcaption></figure>

A page view shows one of several [panels](../../../concepts/pages-and-app-actions.md#panels) inside its box, so that alternatives share one place on the page. Users change the panel by tabs, by **Back** and **Next** as in a step guide, or by dots and a swipe. With no switcher, a link or a value decides: a row clicked in a list shows its detail beside it.

**Filling it.** Make a subpage for each panel and switch on **Opens over the page (panel)** in its page settings. Then list the panels in the page view's settings, in their order; **Edit** beside a name opens that panel, as large as the box. A panel belongs to one page view, and it never opens as a dialog then. A panel taller than the box scrolls in it.

**Linking to it.** A page link to a panel goes to the page the page view is on and shows the panel there. So a step's own Next button is an ordinary page link.

**Good for:** tabs, step-by-step instructions, a list with its detail beside it.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/page-view. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`panel`** (from an output, `string`): Shows the panel the value names, one of the listed panels by its id or its name. A value that names none of them changes nothing.

<details>

<summary>Example</summary>

```json
"Details"
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onPanelChange`** (into an input, `string`): Writes the id of the panel shown when a user changes it with the switcher: a tab, a step, a dot or a swipe. A bound `panel` value or a link that changes it writes nothing.

<details>

<summary>Example</summary>

```json
"p-details"
```

</details>

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Content</summary>

* **Panels**: The panels shown in this box, in their order: subpages that are panels. A panel is shown by one page view; its size is this box.
* **Switcher**: How a user changes the panel: tabs with the panels' names, steps with Back and Next, dots with a swipe, or none - then a link or a bound value chooses. Choices: Tabs, Steps, Dots, None.

</details>

## Good to know

* It cannot be placed inside a group.

<!-- /generated -->
