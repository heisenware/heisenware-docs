---
description: Unreleased
---

# v94 — Three Dimensional

<div align="left"><figure><img src="../.gitbook/assets/v94-three-dimensional.webp" alt="The Breaking Bad title as a 3D model on a floor, seen from above: two green tiles with Br and Ba, the remaining letters standing upright, a camper, two people in yellow and a tank under a sign that reads 99.1 % pure" width="563"><figcaption></figcaption></figure></div>

v94 is about what your users see. Your plant appears in 3D, seven new widgets join the palette, dialogs open over a page, and the widgets you know do more. Beneath it, the workspace gets a Unified Namespace: one tree of the plant's values that Apps, devices and systems share. The assistant leads newcomers to their first App, and its AI can run in the EU. A few things look or behave differently: see [What to check in your Apps](v94-three-dimensional.md#what-to-check-in-your-apps).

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

## The plant's names: a Unified Namespace

* **MQTT & UNS**: a new page of the App Manager shows the workspace's topics as one tree: what Apps, devices and systems publish, under names of their own or the plant's UNS, such as `hamburg/line1/press1/temperature`. Each topic shows what it holds now, who published it, when it was written, and its quality. Events, the messages the broker does not keep, are marked as they pass. **Remove** takes out what was left behind. See [MQTT & UNS](../app-manager/mqtt-and-uns.md).
* **A variable takes its place in the UNS**: in its dialog, a variable publishes its value under a UNS name, or reads what is published there. `line1/<machine>` over a list is one branch per element, so one variable carries every press of a line. Only the deployed App publishes, a name has one writer, and a value carries its time and quality: it turns Bad when its executor fails. See [A place in the UNS](../concepts/variables-and-endpoints.md#a-place-in-the-uns).
* **Endpoints run over MQTT**: an endpoint with a UNS name is run by other systems, a machine or an MES, with a JSON object of its inputs, and answers where the call says. What the broker kept runs nothing, and a call that comes again is answered, not run again. See [Run by other systems over MQTT](../concepts/variables-and-endpoints.md#run-by-other-systems-over-mqtt).
* **History per branch**: **Keep history** on a branch writes every Good value under it into the workspace's database, numbers for ever and ever coarser, anything else for a year. The page draws it, and `getHistory` of the new [Unified Namespace (UNS)](../reference/functions/storage/uns.md) class reads it in an App, for every machine at once.
* **Connections to other UNSs**: join the UNS to a customer's broker or another installation. Branches come in under the names they have here, or go out, with their time and quality; Sparkplug comes in as names and values. See [Connections to other UNSs](../app-manager/mqtt-and-uns.md#connections-to-other-unss).
* **A login for every device**: on the same page, anything that speaks MQTT gets a login of its own, with a username and a password you choose, so the details can go to whoever installs the device before it ever signs in. A dot says live whether it is online, offline or was refused, and why. **Set access** turns the tree into tick boxes, Subscribe and Publish per branch. See [Devices and systems](../app-manager/mqtt-and-uns.md#devices-and-systems).
* **Free topics, more doors**: a device's topics need no domain in front any more, and it signs in on 8883, or over WebSocket on 443 where only HTTPS gets out. MQTT 5 works, and a topic takes 20 levels.

## Ways in, where they are needed

* **Access**: one table of everything that signs in to the workspace from outside: what it is, whether it is online, where it was made, with **Switch off** and **Remove**. See [Access](../app-manager/access.md).
* **Developers**: last in the menu, API keys for programs of your own, the addresses they reach the workspace at, and a first call in Node. See [Developers](../app-manager/developers.md).
* **Waiting to be let in**: a device or a program that tries a login nobody made, naming the workspace, waits where its kind belongs, and a member lets it in with the password it tried.
* **MCP**: Microsoft 365 Copilot has its own tab, with its state, its agents and their setup, and each AI client that builds has **App sign-ins**: the users of login Apps it may open the released App as. Inside a company network, Claude Desktop connects through mcp-remote on your computer. See [AI clients](../app-manager/ai-clients.md).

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
* **Chat, map and iframe**: users write in the [chat](../reference/widgets/display/chat.md), click [map](../reference/widgets/display/map.md) markers and move them, each kind of marker has a look of its own, and the [iframe](../reference/widgets/display/iframe.md) takes its address from a value.
* **Buttons and icons**: [buttons](../reference/widgets/trigger/button.md) and [icons](../reference/widgets/trigger/icon.md) carry a badge, and a button a shortcut key.

## In the Page editor

* **Find a widget**: the widget menus of the [Page editor](../app-builder/page-editor.md#the-toolbar) show tiles, and the display widgets stand in groups with a search. **Delete** takes every selected widget.
* **Test a dialog where it belongs**: in a test run a panel opens over its page, as in the App.

## The assistant

* **Your first App, with the assistant**: in the Heisenware cloud, a new account meets a conversation that ends in its first App: a few questions, your company's logo and colors, and the build starts by itself. It is on the house. See [Your first App](../app-manager/planning.md#your-first-app).
* **The AI can run in the EU**: beside Claude by Anthropic in the USA, the assistant and Ask can run on GLM 5.3 at Hetzner in the EU. An owner of the account decides what the account may use, and each member picks for a new conversation. See [Where the AI runs](../assistant/README.md#where-the-ai-runs).
* **The Assistant page**: **Planning** in the App Manager's menu is now [**Assistant**](../app-manager/planning.md), and **AI clients** is **MCP**.
* **Credits where you spend them**: the message box shows what the account has left and what the last run cost.
* **The Flowboard follows**: while the assistant builds, the board brings into view what it touches, until you move the board yourself.

## Data and files

* **Files stay with whom they concern**: what you hand the assistant, project notes and backups open to members only. A file an App uses also opens to whoever may open your Apps.
* **Time series in your time zone**: downsampled data keeps its hours for ever, and a read cuts days, weeks from Monday and months from them in the time zone it is given, with `windowOffset` for shifts. `read` and `readRows` cut their windows the same way. A database moves to this by itself at its first start. A text among the numbers no longer stops the downsampling, a point InfluxDB cannot store fails its call instead of taking other points with it, and large backups restore. See [Timeseries database](../reference/functions/storage/timeseries-database.md#downsampling-pipeline).
* **Files in their own encoding**: text, CSV, HTML, Markdown and XML files keep their umlauts, also those written by Excel on Windows. See [File I/O](../reference/functions/connectors/file-i-o.md).
* **Copied tables**: a duplicated table takes rows and reads like its original at once. Of two copies made at the same moment under one name, the first one stays.
* **An App takes its files along**: an exported App carries the folder of files it names while it runs, such as a picture per machine. They stayed behind before. See [Bundles](../app-builder/test-and-deploy.md#bundles).

## Running Apps

* **Updates leave your Apps alone**: a running App runs on through a platform update and moves to the new version at its next start.
* **A start that fails says so**: an App the platform cannot start or stop names the reason and is never shown as running.

## Fixes

* **MQTT 5**: a device that signed in with MQTT 5 was refused as if its password were wrong. It is let in now.
* **Plain values over MQTT**: a message that is a bare number reached `onJsonMessage` without its value. A plain value arrives as `value` now: `{ value: 72.4, __topic__ }`.

* **Secret inputs**: a credential typed into an input before choosing **Secret Input** was saved in plain text in the App's versions. It is now sealed, in the Apps you already have too. Versions saved before this one still hold it: change such credentials at their source.
* **Data grid columns on large windows**: in a window larger than the page's design size, a [data grid](../reference/widgets/display/data-grid.md)'s columns came out wider than the grid, and the last ones hid behind a scrollbar. They fit now, so a grid in a deployed App can look different.
* **Data grid filters**: a filter comes back as its user left it, and a filter the App presets is a start the user can change or clear. The line under the grid names every value of a filter; on a column with options it left some blank or named the wrong one.
* **Data grid rows**: a selected row shows as selected where a formatting rule colors it, and a pinned column no longer covers the last one when users edit by cell. Rows with pictures stand level with a pinned column, and the item count shows in every grid that asks for it.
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
* **Limits**: `limit: 0` reads no row on any relational database.
* **Time series**: `W+`, `M+` and `Y+` are gone, what they held is in `F+`: read it with `readDownsampled` or `readRows`. Windows are cut in `timeZone`, UTC without it, and a week begins on Monday instead of Thursday. `readDownsampled` refuses a `start` or `stop` it does not know, and a write refuses a tag named `time`, `_field` or `_measurement`.
* **Text files** are read as they are: blanks, pipes and quotes stay. A file in an encoding other than UTF-8 or Windows-1252 is read by naming it.
* **PDF templates** print empty lines and break long words. Check texts of several lines in the preview.

**Logins and devices**

* The **Integrations** page is gone. What it held moved: MQTT logins to [MQTT & UNS](../app-manager/mqtt-and-uns.md), VRPC clients to [Developers](../app-manager/developers.md), where they are API keys, and Microsoft 365 Copilot and App sign-ins to [MCP](../app-manager/ai-clients.md). [Access](../app-manager/access.md) lists them all. Every login keeps working.
* **Agent onboarding** in the App Builder's Functions explorer is gone. A client that tries a login nobody made, naming the workspace, waits to be let in instead.
* The **local MCP server** is no longer offered and will go. One made before works for now: move its AI client to the [MCP address](../assistant/mcp-server.md#a-local-mcp-server-made-before).
* A device's topics need no domain in front any more, and one that still sends it keeps working: the domain is then its first level. Change a device's topics and the App that listens to them together.

**Deployed Apps**

* A flow can no longer change the variables, endpoints or theme of a deployed App, only read and run them. In Test it still can.
