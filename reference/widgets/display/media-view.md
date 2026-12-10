---
description: >-
  Displays bound media — pdf, image or svg, and a video (mp4, webm, mov) or sound (mp3, wav, ogg) in the browser's player — from a file object, file-server path or URL
---

# Media View

<figure><img src="../../../.gitbook/assets/widget-media-view.png" alt="Media view showing a PDF work instruction for the changeover to orange juice 0.5 l" width="608"><figcaption></figcaption></figure>

A media view shows a document or picture your logic hands it, or plays a video or sound: a PDF, an image, an SVG graphic, an MP4 or an MP3, from the file server, from an upload or from a web address. Unlike the image widget, it shows whatever arrives while the App runs, so the work instruction can follow the order, and the photo the selected machine. Handed a list of files, it shows the first one with the number of files on its corner.

**Video and sound** play in the browser's own player. They start on a click, by themselves when the page opens, or when your logic says so (`play`); when one ends, it can run an executor (`onEnded`). A video that starts by itself is muted, and a sound waits until the user has clicked on the page once.

**Good for:** work instructions and drawings for the current order, photos from uploads, training videos, certificates and reports.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/media-view. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `string | object | Array<object>`): The medium to display (pdf, jpeg, png, gif, webp or svg) or to play (mp4, webm or mov video; mp3, wav, ogg or m4a sound): a file object, a file-server path or a URL. A single-element array is unwrapped.

<details>

<summary>Example</summary>

```json
{
  "name": "report.pdf",
  "type": "application/pdf",
  "path": "/shared/uploads/report.pdf"
}
```

</details>

**`clear`** (from an output, `boolean`): Truthy values clear the displayed medium.

<details>

<summary>Example</summary>

```json
true
```

</details>

**`play`** (from an output, `boolean`): Truthy plays the video or sound, falsy pauses it. It acts on the medium its delivery finds: deliver `data` before it. On a page that does not show it waits until the page shows. Where the browser refuses sound nobody clicked for, a video plays muted.

<details>

<summary>Example</summary>

```json
true
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onEnded`** (fires a trigger): Triggers the linked executor when the video or sound has played to its end, once per end. With `loop` set the medium starts again and never ends.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Look &amp; feel</summary>

* **Image fitting**: How a picture or a video meets its box when their shapes differ; PDFs and sounds ignore it. Choices: Contain (whole image, bars if needed), Cover (fill the box, crop the rest), Fill (stretch to the box), None (natural size, clipped), Scale down (never enlarge). *Set per screen.*
* **Focal point**: Which part of a picture or a video stays visible when the fitting crops it or leaves room. Choices: Center, Top, Bottom, Left, Right, Top left, Top right, Bottom left, Bottom right. *Set per screen.*
* **Corner radius**: Rounding of the corners, from square to circle; theme keeps the theme's radius. Choices: Theme, Square, Low, Medium, High, Circle.

</details>

<details>

<summary>Playback</summary>

* **Show controls**: Shows the browser's controls of a video or a sound: play and pause, position, volume. Without them it starts by itself or by a link to play.
* **Start by itself**: A video or a sound starts when its page shows, without a click. A video then starts muted; a browser plays sound only where the user has clicked before.
* **Repeat**: At its end the video or the sound starts again. It then never ends, and nothing is emitted at its end.

</details>

<!-- /generated -->
