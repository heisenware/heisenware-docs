---
description: >-
  Captures webcam photos with aspect-ratio crop and quality presets — legacy, superseded by Upload
---

# Photo

<figure><img src="../../../.gitbook/assets/widget-photo.png" alt="Damage report panel with a Take photo button" width="568"><figcaption></figcaption></figure>

The photo widget takes pictures with the device camera, cropped to a fixed aspect ratio and in the quality you choose. After each picture your logic receives what the widget holds: the photo itself when it holds one, a list of photos when it holds several, ready for a [`file` or `files` field](../../functions/storage/relational-database.md#files-in-a-table). For new Apps, use the upload widget instead: it takes photos as well as files, and it replaces this widget.

**Good for:** damage and quality photos in existing Apps.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/photo. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Emits" %}
**`images`** (into an input, `object | Array<object>`): Writes what the widget holds after every photo taken or removed. Holding one photo (`maxPhotos` is 1, the default) it writes that photo's entry, and nothing once it is empty; holding several it writes the list of their entries. Reads either shape.

**`onClick`** (fires a trigger): Triggers the linked executor when a photo is captured.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Look &amp; feel</summary>

* **Storage type**: File uploads each photo as JPEG into the workspace's file store and delivers a reference; buffer keeps it in the value as base64, at most 64 kB altogether. Choices: File, Buffer.
* **Button**: The button members press to scan, upload or take a photo.
  * **Button Text**: Label shown on the button; empty shows none.
  * **Icon**: Font Awesome class of an icon shown left of the label, e.g. fa-light fa-camera; empty shows none.
  * **Text Size**: Font size of the label in px. *Set per screen.*
  * **Icon Size**: Size of the icon in px. *Set per screen.*
  * **Button Type**: Color scheme: default uses the accent color, normal is neutral, success green, danger red. Choices: Default, Normal, Success, Danger.
  * **Styling Mode**: Contained fills the button with its color, outlined draws only a border, text shows the label alone. Choices: Text, Contained, Outlined.
  * **Hover Text**: Tooltip shown while the pointer rests on the button; empty shows "Take a photo" in the app's language.
  * **Initially Disabled**: Starts the button greyed out and unclickable until a bound button value enables it.
* **Aspect ratio**: Width-to-height ratio of the crop frame over the camera view; portrait orientation flips it. Choices: 16/9, 4/3, 7/5 (DIN A4).
* **Resolution**: JPEG quality of the saved photo: low 50%, medium 80%, high 100%; the camera stream is always asked for 1920x1080. Choices: Low, Medium, High.
* **Orientation**: Portrait makes the crop frame taller than wide, landscape wider than tall. Choices: Portrait, Landscape.
* **Maximum number of photos**: Number of photos the widget holds; the button disables once reached. With 1 the widget delivers that one photo (for a file field), with more a list of photos (for a files field).
* **Thumbnail size**: Height of the preview thumbnails. *Set per screen.*

</details>

<!-- /generated -->
