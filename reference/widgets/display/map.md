---
description: >-
  Google map plotting bound lat/lng markers with custom icons and labels, auto-centering on them; each kind of marker may have a look of its own, users may move them; a click on a marker writes that marker as delivered
---

# Map

<figure><img src="../../../.gitbook/assets/widget-map.png" alt="Map of Germany with four acme sites as factory markers in their status colors: Hamburg, Berlin, Düsseldorf and Munich" width="688"><figcaption></figcaption></figure>

A map shows places on a Google map: plants, warehouses, vehicles or machines in the field. Your logic delivers the markers with their coordinates, and each marker can bring its own icon, color and label, for example the status color of a site. **Show labels** writes the labels beside the markers; otherwise they show on hover. The map can center itself on the markers, and users zoom and pan as they know it from Google Maps. A user who has moved the map keeps that view while markers come and go, until they press its reset button. A click on a marker gives your logic that marker with everything it carries, such as an id (`onMarkerClick`). The map loads from Google, so the App [asks each user first](../../../app-player/README.md#maps-from-google).

**A look per kind.** Say in **Kinds** what each kind of marker looks like, a truck, a depot or a person: its icon and text then stand on a plate that points at the place. A marker of any other kind keeps the plain icon.

**Markers users move.** With **Allow moving**, users drag a marker, tap it and then the map, or use the arrow keys. Your logic receives the row with its new latitude and longitude (`onMarkerChange`). Save it and deliver the rows again; to refuse the move, deliver the old rows. Give each row an `id`. A row without a place waits below the map as *Not placed* until a user puts it there.

**Good for:** site and fleet overviews, tracking vehicles and containers, service calls in the field.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/map. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`markers`** (from an output, `Array<object>`): The markers to display: a list of objects with `lat` and `lng`, of `"lat, lng"` strings or of `[lat, lng]` pairs, also mixed; one marker may come bare. **Latitude field**, **Longitude field**, **Kind field** and **Text field** name other fields to read. **Kinds** gives a kind of marker an icon and a color: such a marker shows them with its text on a plate that points at its place; any other shows the plain icon. An empty list shows none. A marker that names no place is left out, the others show; with **Allow moving** an object without a place waits in a strip below, `Not placed`, and users drag it onto the map. With `centerOnMarkers` the map fits them whenever their places change, not when the same places are delivered again; a user who dragged or zoomed the map, or moved a marker, keeps that view until they press the map's reset button. A marker may carry fields the map does not read (an id, a name): they are kept and handed back by `onMarkerClick` and `onMarkerChange`.

<details>

<summary>Example</summary>

```json
[
  {
    "id": "plant-berlin",
    "lat": 52.52,
    "lng": 13.405,
    "text": "Berlin plant"
  },
  {
    "id": "plant-munich",
    "lat": 48.137,
    "lng": 11.575,
    "text": "Munich plant",
    "iconColor": "#dc2828"
  }
]
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onMarkerClick`** (into an input, `object | string | array`): Writes the marker a user clicks, exactly as `markers` delivered it: an object with every field it came with (an id, a name), a `"lat, lng"` string as that string.

**`onMarkerChange`** (into an input, `object | string | array`): Writes the marker a user moved, in the shape `markers` delivered it: an object whole, with its new place in its fields **Latitude field** and **Longitude field**, both `null` for a marker taken off the map (**Allow taking off the map**). Only with **Allow moving**. Only an object with an `id` says which of several markers was moved.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>Look &amp; feel</summary>

* **Default center**: Point the map shows at start as [latitude, longitude]; markers move it while center on markers is on.
* **Default zoom**: Zoom level at start, from 1 (world) to about 20 (buildings); 10 shows a city, 15 streets. *Set per screen.*
* **Default icon**: Font Awesome class drawn for a marker that names no icon of its own, e.g. fas fa-map-marker-alt.
* **Default icon size**: Size in px of a marker icon that names no size of its own.
* **Default icon color**: Color of a marker icon that names no color of its own; auto keeps the theme's temperate color.
* **Center on markers**: Fits the map to the markers whenever their places change; a single marker is centered at the default zoom. A user who drags or zooms the map keeps that view until they press the reset button on the map.
* **Show labels**: Draws a marker's text beside its icon, cut where it is long; off, the text is the icon's tooltip only.
* **Show map type selectors**: Shows the map/satellite switch in the top right corner. *Set per screen.*
* **Show traffic information**: Overlays Google's live traffic on the roads.
* **Show transit information**: Overlays Google's public transport lines and stops.

</details>

<details>

<summary>Markers</summary>

* **Latitude field**: Field of a marker's row that holds its latitude.
* **Longitude field**: Field of a marker's row that holds its longitude.
* **Kind field**: Field of a marker's row that says what kind of thing it is.
* **Text field**: Field of a marker's row that holds its label.
* **Kinds**: How each kind of marker looks: its icon with its text; a kind not listed shows the plain icon.
  * **Kind**: Value of the kind field this look belongs to.
  * **Icon**: Icon of this kind of marker.
  * **Color**: Color of this kind of marker; empty or auto keeps the theme's accent.
* **Allow moving**: Lets users drag a marker to another place, or tap it and then the place; the moved marker is written to onMarkerChange. A row without a place waits in the strip "Not placed" below the map.
* **Allow taking off the map**: With Allow moving, lets users also move a marker back to the strip "Not placed" below the map, which then always shows; the row is written with an empty place.

</details>

<!-- /generated -->
