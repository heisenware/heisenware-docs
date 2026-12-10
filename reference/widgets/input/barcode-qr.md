---
description: >-
  Scans barcodes and QR codes with the device camera, and where its settings ask takes a hardware scanner's codes and NFC tags (Android Chrome); writes the code as text, or a list of texts in multiple mode
---

# Barcode / QR

<figure><img src="../../../.gitbook/assets/widget-barcode-qr.png" alt="Goods receipt panel with a Scan pallet button and the last scanned pallet label next to it" width="568"><figcaption></figcaption></figure>

The barcode widget is a scan button: a tap opens the device camera, and the code it reads goes to your logic as text. It reads barcodes and QR codes. In single mode one scan finishes the job; in multiple mode users scan several codes in a row and save them as a list. Your logic can clear the scans and restyle the button.

**Hardware scanners.** Switch on **Hardware scanner** to take codes from a scanner that types like a keyboard, as most do. It works while the page shows and the cursor is in no field; set the scanner to end each code with Enter or Tab.

**NFC tags.** On Android in Chrome, **NFC tags** adds a button that reads tags held to the device: the text or link on the tag, else its serial number.

To show a code instead of reading one, use the [QR Code](../display/qr-code.md) widget.

**Good for:** goods receipt and picking, identifying machines, containers and batches, quick lookups on the shop floor.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/barcode. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`clear`** (from an output, `boolean`): Clears all captured barcodes on truthy values: writes `''` and empties the list being collected.

<details>

<summary>Example</summary>

```json
true
```

</details>

**`button`** (from an output, `object`): Configures the scan button.

<details>

<summary>Example</summary>

```json
{
  "text": "Scan now",
  "type": "success",
  "stylingMode": "contained"
}
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`text`** (into an input, `string | Array<string>`): The scanned result: a single barcode text in `single` scan mode, or an array of all captured texts when saving in `multiple` mode. Writes `''` when cleared. A hardware scanner's code (`hardwareScanner`) and an NFC tag's text (`nfc`: its first text or URL record, else its serial number) are written the same way; in `multiple` mode they join the list, written at once while the camera view is closed.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Look &amp; feel</summary>

* **Scan mode**: Single writes the first code read and closes the camera; multiple collects codes until the check button writes them as an array. Choices: Single, Multiple.
* **Hardware scanner**: Takes what a hardware scanner types as a scan, written as a camera scan is: while the page shows and no field has the focus, a burst of fast keys that ends with the suffix. Typing by hand stays as it is. Of two widgets with it on one page, the one on top takes the scan. In multiple mode a scan joins the list, written at once while the camera is closed.
* **NFC tags**: Android, Chrome only: a Read tag button beside the scan button starts the device's NFC reader, and every tag held to the device writes its first text or URL record, else its serial number, until the page is left. Other browsers show no such button.
* **Button**: The button members press to scan, upload or take a photo.
  * **Button Text**: Label shown on the button; empty shows none.
  * **Icon**: Font Awesome class of an icon shown left of the label, e.g. fa-light fa-camera; empty shows none.
  * **Text Size**: Font size of the label in px. *Set per screen.*
  * **Icon Size**: Size of the icon in px. *Set per screen.*
  * **Button Type**: Color scheme: default uses the accent color, normal is neutral, success green, danger red. Choices: Default, Normal, Success, Danger.
  * **Styling Mode**: Contained fills the button with its color, outlined draws only a border, text shows the label alone. Choices: Text, Contained, Outlined.
  * **Hover Text**: Tooltip shown while the pointer rests on the button; empty shows the label, else "Barcode scanner" in the app's language.
  * **Initially Disabled**: Starts the button greyed out and unclickable until a bound button value enables it.
* **Suffix**: The key the scanner sends after each code, as it is set up. Choices: Enter, Tab. Only when Hardware scanner is on.
* **Key gap**: Longest pause between two keys of a scan, in ms: scanners type within 5 to 20 ms, people take 100 ms and more. Only when Hardware scanner is on.
* **Minimum length**: Fewest characters a scan has; a shorter burst counts as typing. Only when Hardware scanner is on.

</details>

<!-- /generated -->
