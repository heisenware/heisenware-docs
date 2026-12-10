---
description: >-
  Embeds an external web page by http(s) URL, set in the settings or delivered by a bound value
---

# Iframe

<figure><img src="../../../.gitbook/assets/widget-iframe.png" alt="Iframe showing a live wind and weather map around the Hamburg plant" width="808"><figcaption></figcaption></figure>

An iframe embeds another web page into your App page: a weather map, a camera stream, a machine's own web interface, a supplier portal or another App. You give it the address, or let your logic deliver it, so the page follows the selected machine. The embedded page stays what it is; it exchanges no other values with your logic. Many websites forbid being embedded; check that the page you want allows it.

**An address from a value** shows its page restricted: it cannot leave the frame, start downloads or open dialogs. Switch **Trust linked addresses** on only where you know every address your logic can deliver.

**Good for:** machine web interfaces and camera streams, external dashboards, weather and traffic maps.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/iframe. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`src`** (from an output, `string`): The address of the page to show, in place of the setting `src`: an absolute URL starting with `http://` or `https://`. Any other value (a word, a relative path, a `javascript:` or `data:` URL, an object, nothing) loads nothing: the box stays empty. Until a value arrives the setting's address shows; an empty setting leaves the box empty until then. A new address replaces the page shown; the same address delivered again does not reload it. A delivered address other than the setting's own is shown restricted (it cannot move the App's window elsewhere, start downloads or open dialogs) unless the setting `trustLinkedAddresses` is on.

<details>

<summary>Example</summary>

```json
"https://example.com"
```

</details>

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Look &amp; feel</summary>

* **URL**: Address of the page shown inside the frame; must start with http:// or https://, otherwise a hint asks for one. A bound src overrides it.
* **Show border**: Draws a thin grey line around the frame.
* **Trust linked addresses**: A page whose address a linked src delivers is shown restricted: it cannot move the App's own window elsewhere, cannot start downloads, cannot open dialogs, and is not told which App shows it. Switch on only where you know every address the link can deliver; such a page is then shown as the URL setting's own.

</details>

<!-- /generated -->
