---
description: >-
  Draws the bound value - a text or a number - as a code to scan: a QR code, Data Matrix, Code 128, EAN-13, EAN-8, UPC-A, Code 39 or PDF417; a value the code cannot hold leaves the box empty
---

# QR Code

<figure><img src="../../../.gitbook/assets/widget-qr-code.png" alt="Three codes for station 7: a QR code, a Data Matrix and a Code 128 barcode with its number below" width="1048"><figcaption></figcaption></figure>

The QR code widget draws the value you link to it as a code to scan: a QR code, a Data Matrix, or a barcode such as Code 128 or EAN-13. The value is a text or a number, such as a link to the station's page or an order number. A value the code cannot hold leaves the box empty, so nothing is shown that would scan wrongly; the Page editor says why.

To read codes instead of showing them, use [Barcode / QR](../input/barcode-qr.md). To put a code into a document, see [Barcode generation](../../functions/utilities/barcode-generation.md).

**Good for:** opening a page on a phone, order and pallet codes on a screen, pairing devices.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/qr-code. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`value`** (from an output, `string | number | null`): What the code holds, drawn as the kind of code the settings name. A number is drawn as its text. Empty, null, or a value the code cannot hold (letters or a wrong check digit in an EAN, more than a QR code takes) leaves the box empty - nothing that would scan wrongly; the Builder's canvas says why.

<details>

<summary>Example</summary>

```json
"https://example.com/station/7"
```

</details>

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Look &amp; feel</summary>

* **Type**: The kind of code the value is drawn as. QR code: any text, a link or an ID, up to about 2,300 characters at medium error correction. Data Matrix: any text, for small labels. Code 128: letters, digits and signs. EAN-13: 12 digits, or 13 with the check digit. EAN-8: 7 digits, or 8 with the check digit. UPC-A: 11 digits, or 12 with the check digit. Code 39: digits, capital letters, space and - . $ / + %. PDF417: any text, a stacked code for documents. A value the code cannot hold leaves the box empty; the Builder's canvas says why. Choices: QR code, Data Matrix, Code 128, EAN-13, EAN-8, UPC-A, Code 39, PDF417.
* **Color**: Color of the bars, the squares and the readable text. Empty or auto draws dark on light in every theme: the theme's text color where it is dark on the theme's surface, near-black on white in a dark theme. A theme color name or a color draws in that color; a code scans best dark on light.
* **Background color**: Color of the box and of the quiet zone around the code. Empty or auto is light in every theme: the theme's surface color where the text is dark on it, white in a dark theme.
* **Error correction**: How much of the code may be damaged or covered and it still scans. More correction makes a larger code of smaller squares for the same value. Choices: Low: 7% may be damaged, Medium: 15% may be damaged, Quartile: 25% may be damaged, High: 30% may be damaged. Only when Type is QR code.
* **Show text**: Shows the value in readable digits and letters under the bars. Only when Type is Code 128, EAN-13, EAN-8, UPC-A or Code 39.

</details>

<!-- /generated -->
