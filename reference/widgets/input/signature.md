---
description: >-
  Captures a hand-drawn signature on a pad, inline or in a popup, and delivers it as a PNG file's entry with its content inline
---

# Signature

<figure><img src="../../../.gitbook/assets/widget-signature.png" alt="Shift handover panel with a signed signature pad and Accept and Clear buttons" width="568"><figcaption></figcaption></figure>

The signature widget lets users sign with a finger, a pen or the mouse, right on the page or in a popup. When they accept, the signature goes to your logic as a file with its PNG inside, ready to be stored in a [`file` field](../../functions/storage/relational-database.md#files-in-a-table) of the record or printed into a report (its `base64` is the picture). You choose the pen and pad colors and the button texts.

**Good for:** shift handovers, delivery and acceptance notes, approvals and sign-offs.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/signature. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Emits" %}
**`signature`** (into an input, `object`): Writes the captured signature when the user accepts it: a file's entry with the PNG inline, `{ name: 'signature.png', type: 'image/png', size, base64 }` (base64 without a data-URL prefix) - what a `file` field takes and a media view shows.

**`onClick`** (fires a trigger): Triggers the linked executor when a signature is accepted.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Look &amp; feel</summary>

* **Pen color**: Color of the drawn stroke; auto keeps the theme's text color.
* **Pad color**: Background color of the signing pad; auto keeps the theme's tile color.
* **Display mode**: Popup shows a button that opens the signing pad in a dialog; inline draws the pad in the widget itself with its buttons below. Choices: Inline, Popup.
* **Accept text**: Label of the pad button that delivers the signature and closes the dialog; ignored while the pad is empty.
* **Clear text**: Label of the pad button that wipes the drawing.
* **Button text**: Label of the button on the page, also the title of the dialog. Only when Display mode is Popup.

</details>

<!-- /generated -->
