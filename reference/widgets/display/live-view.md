---
description: >-
  Shows a drawing (SVG) or a 3D model (X3D) from the workspace's Files and changes its parts, named by element id, from one bound object of values: fill and line color, text, shown or hidden, rotation, movement, fill level, opacity; a click on a clickable part writes its id
---

# Live View

<figure><img src="../../../.gitbook/assets/live-view-3d-plant.gif" alt="A 3D model of a plant with machines, racks, a truck and people; it is turned by hand, then the machine standing red under the sign Jammed is clicked and a dialog shows its speed, temperature and running hours" width="860"><figcaption></figcaption></figure>

A live view shows a picture of your plant that follows your values: a machine turns red, a tank fills, a robot arm swings, a sign says what is wrong. The picture is a [3D model](live-view.md#a-3d-model) or a flat [drawing](live-view.md#a-drawing). Users see at a glance where something happens, and click it to learn more.

Both work the same way. Link one object that holds all the values. In the settings, each entry under **Effects** ties one part of the picture to one field of that object and says what the value does. Parts you list under **Clickable parts** take a click, and the name of the part goes to your logic.

**Good for:** plant and line overviews, machines, control cabinets, warehouse plans, sensors on a floor plan.

## A 3D model

<figure><img src="../../../.gitbook/assets/live-view-3d-station.gif" alt="A 3D model of a station at work: the tank fills, the robot arm moves, a carton travels on the conveyor, and the sign Almost full appears over the tank" width="840"><figcaption></figcaption></figure>

### What a value does

| Effect | On a 3D model |
| --- | --- |
| **Fill color** | Colors a part, for example red for a fault. |
| **Text** | Puts a sign over a part. An empty text takes the sign away. |
| **Rotation** | Turns a part: a door on its hinge, a robot arm at its joint, a fan. |
| **Movement** | Moves a part along a line: a carton on a belt, a lift. |
| **Fill level** | Fills a part: a tank, a silo. |
| **Opacity** | Makes a part see-through, so that users look into a housing and click what is inside. |
| **Shown or hidden** | Shows a part or takes it away: a person in a zone, a pallet on its place. |

Parts glide from one value to the next. A few values a second are enough for a smooth movement, which runs about half a second behind.

A model that opens shows more than one that does not. Here a power supply fails: the cabinet turns red, and a click on its doors leads to the cause.

<figure><img src="../../../.gitbook/assets/live-view-3d-cabinet.gif" alt="A 3D control cabinet turns red under the sign 0.0 V; a click on each door opens it, and inside one of three power supplies stands red" width="525"><figcaption></figcaption></figure>

### Looking around

Users turn and zoom the model. **3D model: allow turning** switches that off, and two settings beside it choose the side the model is first seen from.

| | Mouse | Fingers |
| --- | --- | --- |
| **Turn** | Drag | One finger sideways |
| **Tilt** | Drag up or down | Two fingers up or down |
| **Zoom** | Ctrl and the wheel | Two fingers apart or together |
| **Move the picture** | Drag with the right button, when zoomed in | One finger, when zoomed in |
| **See all of it again** | Double-click | Double tap |

### Let the assistant build it

You need no 3D program. The [assistant in the App Builder](../../../app-builder/assistant.md) builds the model from photos or a plan, puts it on your page and connects it to your values.

1. **Say what you want to see**, for example *Show our packaging line in 3D*.
2. **Show it the real thing.** For a machine, take a photo straight at each side and one of the type plate. For a hall, a floor plan or a sketch on paper will do. Photos get there quickest [from your phone](../../../app-builder/assistant.md#photos-from-your-phone).
3. **Correct it in words**: *The fan sits higher*, *the second tank is larger*.
4. **Say what should be live.** The assistant names the parts that can be and links them.

It starts from more than 200 ready parts: machines, conveyors, robots, tanks, cabinet devices, sensors, people, and the furnishings of a home.

<figure><img src="../../../.gitbook/assets/live-view-3d-parts.png" alt="Ten of the ready parts: 3D printer, CNC lathe, gear hobbing machine, grinding machine, injection moulding machine, laser cutter, laser marker, a plain machine, milling center and spline rolling machine" width="1200"><figcaption></figcaption></figure>

A model is there to recognize a thing and see its state, not to measure it. Serial numbers, names and faces on your photos stay out of it.

<details>

<summary>Bring a model of your own</summary>

The file is X3D, the ISO standard for 3D as text. Upload it in the [Files explorer](../../../app-builder/explorers/files.md) and enter its path in the widget's settings.

* Lengths are metres, y points up, and the front looks to +z.
* A part is a group or a shape with a `DEF` name. That name stands in **Effects** and **Clickable parts**.
* Shapes have plain colors. Pictures on surfaces, scripts, lights and links to other files are left out.
* Other formats, such as STEP, GLB or OBJ, do not show.

</details>

## A drawing

<figure><img src="../../../.gitbook/assets/widget-live-view.png" alt="Live view of packaging line 2: a syrup tank at 82 percent, the capper stopped in red with the note Cap jam, two machines waiting, and a needle showing bottles per minute" width="1048"><figcaption></figcaption></figure>

The drawing is an SVG file from the [Files explorer](../../../app-builder/explorers/files.md). Every part you want to change needs an id in the drawing, which a drawing program lets you set. A value changes a part's fill or line color, its text, rotation, fill level or opacity, or shows and hides it.

### Markers

<figure><img src="../../../.gitbook/assets/widget-live-view-markers.png" alt="Hall plan with shelves, a dock and two presses, on which pallets, a forklift and a person stand as markers; two pallets wait below, not placed yet" width="1048"><figcaption></figcaption></figure>

**Markers** stand on a drawing for things that come and go: pallets, vehicles, people, sensors. A 3D model shows none. Each row of `markers` is one marker. Its `id` identifies it, its kind gives it an icon and a color, and its text is the label. **Markers stand** says where:

* **At a place**: the row names a part of the drawing, such as a shelf. The places are the parts inside one group of the drawing, called `places` unless you name another.
* **At an exact spot**: the row gives the spot as two fractions from 0 to 1, from the left and from the top. For things that do not move, leave the fractions out and drag each marker onto the drawing while the widget's settings are open.

A marker whose row says nowhere waits below the drawing as *Not placed*.

With **Allow moving**, users drag a marker, or tap it and then where it should go. Your logic receives the whole row with its new place. Save it and deliver the rows again; to refuse the move, deliver the old rows.

<figure><img src="../../../.gitbook/assets/widget-live-view-sensors.png" alt="Hall plan with temperature sensors as markers at exact spots, each with its reading and a color for cold, normal or warm" width="1048"><figcaption></figcaption></figure>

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

**`path`** (from a file, `string`): The file-server path of the drawing, an SVG file, or of the 3D model, an X3D file: written to the staticData prop (create_widget props / upload_shared_file's sharedPath), or linked as a file. A linked path wins over the prop.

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

* **Path**: Path of the drawing (an SVG file) or the 3D model (an X3D file) in the Files (/shared/...); a linked file path wins over it.
* **Effects**: What the bound values do to the drawing: each entry reads one field and applies it to one part. A part is an element of the drawing with an id, or of a 3D model with a DEF name; a group takes its children along.
  * **Part**: Id of the element in the drawing this effect changes. A color on a group reaches the children that state none of their own: name the shape itself to recolor it.
  * **Value field**: Field of the bound values that drives the effect; a dot reaches into a nested object (tank.level). A missing field leaves the part as drawn.
  * **Effect**: What the value does to the part: a color (as it comes, or mapped), a text - on a 3D model a sign over the part, none for an empty text -, shown while truthy, a rotation in degrees, a movement of 0 to 100 percent of a distance, a fill level of 0 to 100, an opacity of 0 to 1. Choices: Fill color, Line color, Text, Shown or hidden, Rotation, Movement (3D model), Fill level, Opacity.
  * **Color mappings**: Colors by value: the value is matched against these entries, compared as text; no match keeps the color as drawn. Without entries the value itself is the color: a CSS color or a theme color name. Only when Effect is Fill color.
    * **Value**: Value this entry matches, compared as text; an object is matched by its status field. Only when Effect is Fill color.
    * **Color**: Color of the part for this value; empty or auto keeps the color as drawn. Only when Effect is Fill color.
  * **Axis (3D model)**: Axis of a 3D model the part turns around; a drawing turns in its plane. Choices: Up and down, Left and right, Back and front. Only when Effect is Rotation.
  * **Turns around**: Point of the part its rotation turns around, in the part as drawn. A joint is the place a 3D model gives the part: where an arm turns. Choices: Center, Joint (3D model), Top, Bottom, Left, Right, Top left, Top right, Bottom left, Bottom right. Only when Effect is Rotation.
  * **Distance**: How far the part moves at a value of 100, in metres; negative for the other way. Only when Effect is Movement (3D model).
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
* **3D model: seen from (degrees)**: Where a 3D model is looked at from, in degrees around it: 0 is its front, 90 its right side, 180 its back.
* **3D model: seen from above (degrees)**: How far from above a 3D model is looked at: 0 is level with it, 90 straight from above.
* **3D model: allow turning**: Lets users turn and zoom a 3D model.

</details>

<!-- /generated -->
