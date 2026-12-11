---
description: Unreleased
---

# v94 — Three Dimensional

<div align="left"><figure><img src="../.gitbook/assets/v94-three-dimensional.webp" alt="The Breaking Bad title as a 3D model on a floor, seen from above: two green tiles with Br and Ba, the remaining letters standing upright, a camper, two people in yellow and a tank under a sign that reads 99.1 % pure" width="563"><figcaption></figcaption></figure></div>

v94 is about what your users see. Your plant appears in 3D, seven new widgets join the palette, dialogs open over a page, and the widgets you know do more. A few things look or behave differently: see [What to check in your Apps](v94-three-dimensional.md#what-to-check-in-your-apps).

## Your plant in 3D

<figure><img src="../.gitbook/assets/live-view-3d-plant.gif" alt="A 3D model of a plant is turned by hand, then the machine standing red under the sign Jammed is clicked and a dialog shows its readings" width="860"><figcaption></figcaption></figure>

* **3D models that follow your values**: the new [Live View](../reference/widgets/display/live-view.md) widget shows a machine, a control cabinet or a whole hall in 3D. A machine turns red, a tank fills, a robot arm swings, a sign says what is wrong. Users turn and zoom the model with the mouse or their fingers, and click a part to learn more. See [A 3D model](../reference/widgets/display/live-view.md#a-3d-model).
* **The assistant builds the model**: show the assistant in the App Builder photos of a machine or the plan of a hall. It builds the model, puts it on your page and connects it, with more than 200 ready parts to start from. You need no 3D program. See [Let the assistant build it](../reference/widgets/display/live-view.md#let-the-assistant-build-it).
* **Photos from your phone**: scan a code in the assistant's panel, and what you photograph at the machine lands in the conversation, without an app and without a sign-in. A colleague on site can do it for you. See [Photos from your phone](../app-builder/assistant.md#photos-from-your-phone).
* **Flat drawings too**: the Live View also brings an SVG drawing to life, with markers on it for pallets, vehicles or sensors that users can move. See [A drawing](../reference/widgets/display/live-view.md#a-drawing).

<figure><img src="../.gitbook/assets/live-view-3d-cabinet.gif" alt="A 3D control cabinet turns red, its doors are clicked open, and inside one of three power supplies stands red" width="525"><figcaption></figcaption></figure>

## Six more new widgets

* **[Scheduler](../reference/widgets/display/scheduler.md)**: orders, shifts and services in a calendar or on a timeline, to move and stretch by drag.
* **[Tree List](../reference/widgets/display/tree-list.md)**: a table whose rows fold open, for lines with their machines or an assembly with its parts.
* **[Pivot Table](../reference/widgets/display/pivot-table.md)**: raw rows summed up by any fields, which users rearrange themselves.
* **[Heatmap](../reference/widgets/display/heatmap.md)**: a value over two categories as colored cells.
* **[QR Code](../reference/widgets/display/qr-code.md)**: a value as a QR code or a barcode to scan.
* **[Page View](../reference/widgets/layout/page-view.md)**: tabs, a step guide or a detail beside a list, inside one page.

## Pages and App actions

* **Panels: dialogs and sheets**: a subpage can open over the page instead of replacing it, as a dialog in the middle or a sheet from an edge, with a size of its own per screen. Edit a row or report a fault without leaving the page. The page tree marks each panel. See [Panels](../concepts/pages-and-app-actions.md#panels).
* **Show and hide by a value**: every widget has the property `visible`. A value shows or hides the widget while the App runs, and the page closes the rows that become empty. See [Show and hide by a value](../concepts/widgets-and-links.md#show-and-hide-by-a-value).
* **Nine more App actions**: **Play sound** gives an alarm a tone, **Speak** reads a text aloud, **Go to** moves the user to the next field, for example after a scan. **Close panel** and **Open menu** serve dialogs and your own menu button, and **Copy**, **Share**, **Print** and **Full screen** use the device. See [App actions](../app-builder/explorers/pages.md#app-actions).
* **The page makes room**: a [group](../reference/widgets/layout/group.md) or [data tiles](../reference/widgets/display/data-tiles.md) with more rows than fit their box no longer run over the widgets below. Those move down, the card around them grows, and the page gets longer.
* **Printing prints the page**: a printed page is the whole page, as wide as the sheet and without the menu. An open panel prints alone.
* **A page switch is faster**: a hidden widget draws nothing until its page shows again, and what a user was editing in a data grid is still there when they come back.
* **Links lead to a page**: `?page=<name>` on an App's URL also works in a tab that already shows the App and after a sign-in. A panel opens over its page.
* **Files behind a link**: the App action **Open link** opens a file of the workspace's Files by its `/shared/` path, and so does a link in a text box.

## More in the widgets you know

* **New kinds of field**: forms, data grids, lists and tiles take a star rating, a segmented choice, a duration, a choice from a hierarchy, the device's position, formatted text, checked code and a file. A number field can open a large keypad for touch panels and gloved hands. See [Form](../reference/widgets/input/form.md).
* **Scan, record, play**: the [barcode](../reference/widgets/input/barcode-qr.md) widget takes hardware scanners and NFC tags, [upload](../reference/widgets/input/upload.md) records sound and video, and the [media view](../reference/widgets/display/media-view.md) plays them.
* **Charts**: the [chart](../reference/widgets/display/chart.md) draws Paretos, histograms, box plots, waterfalls and candlesticks, hands over the point a user clicks and keeps its window in step with others. The [pie chart](../reference/widgets/display/pie-chart.md) draws funnels and pyramids, and a [timeline](../reference/widgets/display/timeline.md) keeps the user's zoom.
* **Gauges and values**: the [circular gauge](../reference/widgets/display/circular-gauge.md) shows several values as rings, and a gauge's numbers take a format. A [value box](../reference/widgets/display/value-box.md) shows a change, a clock, a countdown or formatted text.
* **Grids, lists and groups**: a [data grid](../reference/widgets/display/data-grid.md) cell shows a bar, a lamp or a trend line, users drag a [data list](../reference/widgets/display/data-list.md) into order, and a [group](../reference/widgets/layout/group.md) can be one row that scrolls sideways.
* **Chat, map and iframe**: users write in the [chat](../reference/widgets/display/chat.md) and click [map](../reference/widgets/display/map.md) markers, and the [iframe](../reference/widgets/display/iframe.md) takes its address from a value.
* **Buttons and icons**: [buttons](../reference/widgets/trigger/button.md) and [icons](../reference/widgets/trigger/icon.md) carry a badge, and a button a shortcut key.

## In the Page editor

* **Find a widget**: the widget menus of the [Page editor](../app-builder/page-editor.md#the-toolbar) show tiles, and the display widgets stand in groups with a search. **Delete** takes every selected widget.
* **Test a dialog where it belongs**: in a test run a panel opens over its page, as in the App.

## Fixes

* **Secret inputs**: a credential typed into an input before choosing **Secret Input** was saved in plain text in the App's versions. It is now sealed, in the Apps you already have too. Versions saved before this one still hold it: change such credentials at their source.
* **Data grid columns on large windows**: in a window larger than the page's design size, a [data grid](../reference/widgets/display/data-grid.md)'s columns came out wider than the grid, and the last ones hid behind a scrollbar. They fit now, so a grid in a deployed App can look different.
* **Data grid filters**: a filter comes back as its user left it, and a filter the App presets is a start the user can change or clear.
* **Data grid rows**: a selected row shows as selected where a formatting rule colors it, and a pinned column no longer covers the last one when users edit by cell.
* **Chart axes**: a value axis ends where its start and end value say, and a user's zoom stays while new rows arrive.
* **After a lost connection**: a tab that reconnects many times no longer slows down.
* **One language**: what the App Player says on its own, such as why an upload failed or why an App is not available, is in the App's language too.
* **TVs and headsets**: an App opens in their browsers instead of loading forever.

## What to check in your Apps

The assistant finds these places for you: open an App in the App Builder and ask it to check the App. Every change with its before and after is in [What older Apps must change](../reference/older-apps.md).

**Widgets**

* **Upload** takes files of the ticked categories only. Where users add pictures too, tick **Images** or **Photo**.
* **Data list**: a deleted item writes its record's `id`, as the data grid does, and no longer its position, where the records carry an `id`.
* **Chat** messages and the tooltips of charts and timelines show text: HTML in them no longer takes effect.
* **Text box**: scripts, click handlers and embedded frames in its HTML are taken out.
* **Forms** that users fill in are spaced closer, and may end in free space: lower their height.
* **Charts** draw every title, label and legend you set. Give a cramped one more height.

**Data and files**

* **Reads over several tables** put a column whose name two tables share under its table, such as `row.orders.id`. Text that looks like JSON stays text.
* **Limits**: `limit: 0` reads no row on any database.
* **Text files** are read as they are: blanks, pipes and quotes stay. A file in an encoding other than UTF-8 or Windows-1252 is read by naming it.
* **PDF templates** print empty lines and break long words. Check texts of several lines in the preview.

**Deployed Apps**

* A flow can no longer change the variables, endpoints or theme of a deployed App, only read and run them. In Test it still can.
