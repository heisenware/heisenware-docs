---
description: >-
  Shows an SVG drawing from the workspace's Files and changes its parts, named by element id, from one bound object of values: fill and line color, text, shown or hidden, rotation, fill level, opacity; a click on a clickable part writes its id
---

# Live View

<figure><img src="../../../.gitbook/assets/widget-live-view.png" alt="Live view of packaging line 2: a syrup tank at 82 percent, the capper stopped in red with the note Cap jam, two machines waiting, and a needle showing bottles per minute" width="1048"><figcaption></figcaption></figure>

<figure><img src="../../../.gitbook/assets/widget-live-view-markers.png" alt="Hall plan with shelves, a dock and two presses, on which pallets, a forklift and a person stand as markers; two pallets wait below, not placed yet" width="1048"><figcaption></figcaption></figure>

A live view shows a drawing that follows your values: a tank fills, a machine turns red, a needle turns, a note appears. The drawing is an SVG file from the [Files explorer](../../../app-builder/explorers/files.md). Every part you want to change needs an id in the drawing, which a drawing program lets you set.

**What a part shows.** Link one object that holds all the values. In the settings, each entry under **Effects** ties a part to one field of that object and says what the value does: fill or line color, text, shown or hidden, rotation, fill level or opacity. Parts you list under **Clickable parts** take a click, and the part's id goes to your logic.

**Markers** stand on the drawing for things that come and go: pallets, vehicles, people, sensors. Each row of `markers` is one marker. Its `id` identifies it, its kind gives it an icon and a color, and its text is the label. **Markers stand** says where:

* **At a place**: the row names a part of the drawing, such as a shelf. The places are the parts inside one group of the drawing, called `places` unless you name another.
* **At an exact spot**: the row gives the spot as two fractions from 0 to 1, from the left and from the top. For things that do not move, leave the fractions out and drag each marker onto the drawing while the widget's settings are open.

A marker whose row says nowhere waits below the drawing as *Not placed*.

**Moving markers.** With **Allow moving**, users drag a marker, or tap it and then where it should go. Your logic receives the whole row with its new place. Save it and deliver the rows again; to refuse the move, deliver the old rows.

<figure><img src="../../../.gitbook/assets/widget-live-view-sensors.png" alt="Hall plan with temperature sensors as markers at exact spots, each with its reading and a color for cold, normal or warm" width="1048"><figcaption></figcaption></figure>

**Good for:** plant and line overviews, warehouse plans, sensors on a floor plan.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/live-view. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`values`** (from an output, `object`): The values the drawing shows, as ONE object. Each entry of the effects prop reads one field of it by its dot path (`tank.level`) and applies it to one part; a field that is missing leaves its part as drawn, a field no effect reads is ignored.

<details>

<summary>Example</summary>

```json
{
  "tank": {
    "level": 62,
    "temperature": 71.5
  },
  "valve": {
    "state": "open"
  },
  "pump": {
    "running": true,
    "speed": 1450
  },
  "count": 128
}
```

</details>

**`markers`** (from an output, `Array<object>`): The markers, one row each: things that stand on the drawing (pallets, people, sensors). **Kind field** says what kind of thing a row is (**Kinds** gives each kind an icon and a color), **Text field** its label. A row may bring a look of its own, over its kind's: `icon`, a Font Awesome class, and `iconColor`, a CSS color or a theme color name. A row is known by its `id`. Where it stands, **Markers stand**: `place`, at the part of the drawing its **Place field** names - the places are the parts inside the drawing's group **Places** (`places` unless named); `spot`, at an exact spot, **X field** and **Y field**, fractions 0 to 1 of the drawing's width and height from its top left corner - a row without them stands where a member placed it on the canvas (**Spots**). A row that stands nowhere waits in a strip below, `Not placed`.

<details>

<summary>Example</summary>

```json
[
  {
    "id": "P12",
    "place": "A3",
    "kind": "pallet",
    "text": "P12"
  },
  {
    "id": "P14",
    "place": "Dock",
    "kind": "pallet",
    "text": "P14"
  },
  {
    "id": "Mia",
    "place": "Press 8",
    "kind": "person",
    "text": "Mia"
  }
]
```

</details>

**`path`** (from a file, `string`): The file-server path of the drawing, an SVG file: written to the staticData prop (create_widget props / upload_shared_file's sharedPath), or linked as a file. A linked path wins over the prop.

<details>

<summary>Example</summary>

```json
"/shared/uploads/plant.svg"
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onPartClick`** (into an input, `string`): Writes the id of the part that was clicked. Only the parts listed in the clickableParts prop take a click.

**`onMarkerClick`** (into an input, `object`): Writes the row of the marker a user clicked, as `markers` delivered it.

**`onMarkerChange`** (into an input, `object`): Writes the row of the marker a user moved, whole: with **Markers stand** `place` its place field (**Place field**) holds the new place, with `spot` its fields **X field** and **Y field** hold the new spot and the place field the area it lies in. `null` for a marker taken off the plan (**Allow taking off the plan**). Only with **Allow moving**.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Content</summary>

* **Path**: Path of the drawing in the Files, an SVG file (/shared/...); a linked file path wins over it.
* **Effects**: What the bound values do to the drawing: each entry reads one field and applies it to one part. A part is an element of the drawing with an id; a group takes its children along.
  * **Part**: Id of the element in the drawing this effect changes. A color on a group reaches the children that state none of their own: name the shape itself to recolor it.
  * **Value field**: Field of the bound values that drives the effect; a dot reaches into a nested object (tank.level). A missing field leaves the part as drawn.
  * **Effect**: What the value does to the part: a color (as it comes, or mapped), a text, shown while truthy, a rotation in degrees, a fill level of 0 to 100, an opacity of 0 to 1. Choices: Fill color, Line color, Text, Shown or hidden, Rotation, Fill level, Opacity.
  * **Color mappings**: Colors by value: the value is matched against these entries, compared as text; no match keeps the color as drawn. Without entries the value itself is the color: a CSS color or a theme color name. Only when Effect is Fill color.
    * **Value**: Value this entry matches, compared as text; an object is matched by its status field. Only when Effect is Fill color.
    * **Color**: Color of the part for this value; empty or auto keeps the color as drawn. Only when Effect is Fill color.
  * **Turns around**: Point of the part its rotation turns around, in the part as drawn. Choices: Center, Top, Bottom, Left, Right, Top left, Top right, Bottom left, Bottom right. Only when Effect is Rotation.
  * **Fills from**: Side of the part the level rises from. Choices: Bottom, Top, Left, Right. Only when Effect is Fill level.
* **Clickable parts**: Parts that take a click: a click writes the id of the part to the linked input, and the keyboard reaches the part too.

</details>

<details>

<summary>Markers</summary>

* **Markers stand**: At a place: in the part of the drawing its row names. At an exact spot: where you drag each marker on the canvas while these settings are open. Choices: At a place (a part of the drawing), At an exact spot.
* **Places**: Group of the drawing whose parts are the places markers stand at; empty takes the group with the id places.
* **Place field**: Field of a marker's row that names the place it stands at.
* **Kind field**: Field of a marker's row that says what kind of thing it is.
* **Text field**: Field of a marker's row that holds its label.
* **Kinds**: How each kind of marker looks; a kind not listed shows a pin.
  * **Kind**: Value of the kind field this look belongs to.
  * **Icon**: Icon of this kind of marker.
  * **Color**: Color of this kind of marker; empty or auto keeps the theme's accent.
* **Allow moving**: Lets users drag a marker to another place, or tap it and then the place; the moved row is written to onMarkerChange.
* **Allow taking off the plan**: With Allow moving, lets users also move a marker back to the strip "Not placed" below the plan, which then always shows; the row is written with an empty place.
* **X field**: Field of a marker's row that holds its spot from the left, 0 to 1; a row without it stands where it was placed on the canvas. Only when Markers stand is At an exact spot.
* **Y field**: Field of a marker's row that holds its spot from the top, 0 to 1. Only when Markers stand is At an exact spot.
* **Spots**: Where each marker was placed on the canvas, by the id of its row. Only when Markers stand is At an exact spot.
  * **Marker**: Id of the marker's row. Only when Markers stand is At an exact spot.
  * **From the left**: Part of the drawing's width, 0 to 1. Range 0 to 1. Only when Markers stand is At an exact spot.
  * **From the top**: Part of the drawing's height, 0 to 1. Range 0 to 1. Only when Markers stand is At an exact spot.

</details>

<details>

<summary>Look &amp; feel</summary>

* **Image fitting**: How the drawing meets its box when their shapes differ. Choices: Contain (whole drawing, bars if needed), Cover (fill the box, crop the rest), Fill (stretch to the box). *Set per screen.*
* **Focal point**: Which part of the drawing stays visible when the fitting crops it or leaves room. Choices: Center, Top, Bottom, Left, Right, Top left, Top right, Bottom left, Bottom right. *Set per screen.*

</details>

<!-- /generated -->
