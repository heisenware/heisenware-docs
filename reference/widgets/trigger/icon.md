---
description: >-
  Font Awesome icon in any fill color, optionally on a background, with a linked badge (a count or a short text); clicks trigger or switch pages
---

# Icon

<figure><img src="../../../.gitbook/assets/widget-icon.png" alt="Six round icons for plant areas: lines, ovens, energy, alarms, maintenance and warehouse, each in its own color" width="688"><figcaption></figcaption></figure>

An icon shows a symbol from the Font Awesome set, in any color, alone or on a round or square background. Use icons to label areas and states at a glance, or make them clickable: a click runs your logic, switches to a page or runs an App action, just like a button does. A linked badge shows a count in its corner, such as open alarms.

**Good for:** navigation tiles, area and machine symbols, compact tool bars on tablets and phones.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/icon. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`badge`** (from an output, `number | string | null`): A count or a short text in the top right corner, on the badge color; empty, null, 0 or '' shows none. A screen reader hears it after the name ("Alarms, 3").

<details>

<summary>Example</summary>

```json
3
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onClick`** (fires a trigger): Triggers the linked executor when the icon is clicked.

**`onClick`** (switches to a page): Switches to the linked page when the icon is clicked.

**`onClick`** (runs an App action): Runs the linked app action (logout, reload, back) when the icon is clicked.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Look &amp; feel</summary>

* **Icon**: The Font Awesome icon: 'fa-solid fa-square-check' (as a button's icon), 'solid/square-check' or 'square-check'; the icon style picks the weight, a brand icon is 'fa-brands fa-github'.
* **Icon style**: Font Awesome weight of the icon's strokes, from solid to thin, or the two-tone duotone; brand icons ignore it. Choices: Solid, Regular, Light, Thin, Duotone.
* **Icon color**: Color of the icon; auto keeps the theme's accent color, empty paints it black.
* **Hover text**: Tooltip shown while the pointer rests on the icon, and what a screen reader calls the icon while its click is linked; empty shows none and calls it "Run action" in the app's language.
* **Badge color**: Color of the badge a linked badge value shows in the corner; auto keeps the theme's error color.
* **Enable background**: Draws a colored surface behind the icon and shrinks the icon to the icon size fraction; off, the icon fills its box.
* **Surface style**: Elevation raises the surface with a shadow (see elevation); outlined draws a border instead (see border). Choices: Elevation, Outlined. Only when Enable background is on.
* **Background color**: Color of the surface, lightened by the background lightening; auto or empty takes the icon color. Only when Enable background is on.
* **Background lightening**: The fraction (0.1–1) by which to lighten the background color. Range 0.1 to 1. Only when Enable background is on.
* **Corner radius**: Rounding of the surface's corners, from square to circle; theme keeps the theme's radius. Choices: Theme, Square, Low, Medium, Circle. Only when Enable background is on.
* **Icon size**: Size of the icon as a fraction of its box, 0.1 to 1. Range 0.1 to 1. Only when Enable background is on.

</details>

## Good to know

* Drag a page or an App action from the Pages and actions explorer onto it to run it on click.

<!-- /generated -->
