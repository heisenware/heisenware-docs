---
description: >-
  What an App built on an older version has to change, from v93-0 on, and how to find the places that need it.
---

# What older Apps must change

An App built on v93 keeps running in later versions, and the platform converts what it can by itself. What it cannot convert is on this page: one entry per change since v93-0, what it **was** and what it **is now**.

You do not have to read it. Ask the assistant, or your own AI client, to check the App:

> Check this App for what has changed.

It applies the same list to that App's records and names the executors, modifiers, triggers, inputs and widgets that have to change. The App Builder says in one line that an App leans on something older, so you find out without asking.

{% hint style="info" %}
Change a place only where it leans on the old behavior. Most entries describe something that still exists and only behaves differently, so an App built today may use it quite correctly.
{% endhint %}

Some changes cannot be seen in an App's records at all, because nothing in them says which behavior the App expected. Those are marked, and they are the ones worth reading even when the check comes back clean.

What is new, rather than changed, is in the [release notes](../release-notes/v94-three-dimensional.md).

<!-- generated -->
<!-- Source: heisenware-cloud/mcp/src/core/migrationRules.json.
     Regenerate with scripts/reference/migrations.mjs; edit outside this block only. -->

## Flows, triggers and values

* **Was:** A `$token` resolved in whatever value an input or an address part held, one that arrived at run time too: over a wire, from a widget, as a call's parameter or an endpoint's argument. Before v93-beta25 `set_dynamic_address` kept its value there.
  **Now:** A `$token` resolves only in a value set at design time (`set_input_default`, `set_address`, `set_dynamic_address`); a value that arrives is taken as it came. Set the address part again with `set_dynamic_address`; where arriving text has to carry a variable, a modifier builds it (`$name` is a binding there).

* **Was:** A variable that held nothing - no default, nothing written - read as nothing, and its `$token` stayed as written: a function received the text `$name`, an expression `undefined`. A default of `null` was stored as a value.
  **Now:** It is `null`, as `$USER` is without a client: where it is read and where its token is used; a name that is no variable stays as written. A default of `null` is none: `update_variable` with `defaultValue: null` removes it, and `''` is a value.
  *The records cannot show this one: check it yourself.*

* **Was:** The tabs of one user were one client: a value one tab wrote and a `$variable` it set were every tab's of that user.
  **Now:** A browser window is a client of its own: its values, its variables and a page or action switched by a value are that window's. What a user's windows share lives in a `<client>` instance, which stays one per user, or in a backend instance keyed by `$USER`.
  *The records cannot show this one: check it yourself.*

* **Was:** A constructor created a shared instance whose name begins with `__` and six hex characters (`__0a1b2c`), typed or from data. Its agent dropped it at its next restart: that shape is a per-user instance's name.
  **Now:** A constructor refuses such a name. A shared instance takes another name; one instance per user is named with `<client>`.

* **Was:** A failure that came over the bus began with the call that failed, `[vrpc <agent>-<Class>-<function>]: <reason>`: in an executor's status `message` and in an error handler's `message` and `cause`.
  **Now:** They hold the reason alone; the backend's log names the call (`get_container_log`). A modifier that cut off or matched the `[vrpc ...]: ` part reads the reason as it is.

* **Was:** A release took every function the App Builder's backend takes: a flow could call a function that builds an App on the Variables, Endpoints or Themes of a release, its own App's or another's (`define`, `update`, `rename`, `remove`, `applyData`, `reveal`), and the release wrote the change into its records.
  **Now:** A release takes what runs an App: every read, `Executor.trigger` and `setInputValue`, the endpoints' `trigger`, `triggerWith`, `setInput1` to `setInput10`, `getInput1` to `getInput10`, `getOutput` and `getStatus`, and `Application.reportClient`; no request creates or deletes an instance. Any other function answers `Could not find function` in the deployed App, while Test in the App Builder still runs it. A flow writes a runtime variable by an output or extension, and calls another App through its endpoints.

## Widgets and pages

* **Was:** A map and a form's Location fields loaded Google Maps at once.
  **Now:** They load it after the user agrees: until then a map is an offer in its place and a Location field a plain text box with the offer beside it, and the browser keeps the choice per App. An App whose consent is covered otherwise (a works agreement, its own banner) loads at once: `set_app_identity` `thirdPartyConsent: 'covered'`, on the member's word only.

* **Was:** A data grid's detail card (`appearance.detailMode: 'vertical'`) only showed its columns, whatever `dataEditing.allowUpdating` said.
  **Now:** With `allowUpdating` the card edits its columns as the detail table does: a change is saved at once and emits `onChange` with the whole row. A detail column that must not change there: `editing: 'disabled'`.

* **Was:** A data grid column with `isClickable` showed its cells as links and took their click from the row, whether or not anything was linked to `onLinkClick`.
  **Now:** Its cells are links only while `onLinkClick` is linked. Not linked, they are plain cells and a click on them is the row's (selection, `onRowClick`): link `onLinkClick`, or set `isClickable` false.

* **Was:** A form's number field with a `precision` showed at most that many decimals: at precision 2, `4.5` read `4.5` and `4` read `4`. A `precision` of 0 without a prefix, suffix or separator changed nothing.
  **Now:** It shows exactly that many, padded with zeros, as a grid column does: `4.50` and `4.00`; 0 shows whole numbers. Leave `precision` empty for a number shown as typed.

* **Was:** Data written into a form (`formData`, `autoFill`) was checked like typing: a required field written empty (`''`, `null`) or a value that broke a rule showed its message at once.
  **Now:** Written data never shows a validation message, and a field it writes loses the one it showed. Messages come from the submit button, `validate` and the user's edits: a form that must show what is missing in the data it was handed gets `validate` after the data.

* **Was:** A form's number field put its `prefix` and `suffix` into the number pattern as written: a `%` showed the value times 100 (0.5 read `50 %`) and took a typed 50 as 0.5; `#`, `0`, `,`, `.`, `;` and `'` acted as digits, separators and pattern signs.
  **Now:** Prefix and suffix are text, shown as written: with the suffix `%`, 50 reads `50 %` and a typed 50 is 50. A field that held a fraction for a `%` suffix holds the percent number: convert in the flow (`x * 100` into the form, `x / 100` out of it).

* **Was:** A group's row handed its children values alone: a command bound to a child (a form's `readOnly` and `disabled`, a data list's `searchValue`, a button's `done`, a toast's `message`) never ran, the other commands ran by their value, and a button's `disable` lost against its setting at the mount.
  **Now:** A child takes a command from its row as every widget takes one: it runs when the row hands it a new value, the first one included, after the setting at the mount. A row binding of a command that did nothing acts now: take it out with `set_group_bindings` where it must not act.

* **Was:** A chat message's `content` was read as HTML: tags in it took effect - a link, a picture, a handler that runs -, beside `**bold**` and line breaks. So were a chart point's argument, value and tag and a timeline's category in their tooltips.
  **Now:** They are text: HTML in them shows as written. A chat message's only markup is `**bold**` and line breaks. A flow that wrote HTML into a chat message or into what a tooltip shows writes text.

* **Was:** A text box showed its `htmlText` as written: event handlers (`onclick`, `onerror`) and `javascript:` links in it ran, frames in it (`<iframe>`, `<object>`, `<embed>`) loaded.
  **Now:** It is cleaned before it shows: scripts, event handlers, script links and frames are taken out, and so are a link to a `data:` address, in a drawing `<use>`, `<animate>`, `<set>` and `<foreignObject>`, and an `id` that a document or a form has as a property (`title`, `body`, `links`). Everything else looks as written. What ran on a click is a button, an icon or an image with its click linked; an embedded page is an `iframe` widget, a file or a video a `mediaView`.

* **Was:** Data tiles with `dataHandling.allowUpdating` kept the look of tiles that only show, and their text, number, date and select boxes and check boxes took no click or touch: only the keyboard, a switch, a slider and a calendar edited.
  **Now:** Tiles that edit draw their fields as boxes and take a click in each, as a data list's items do; every edit emits `onChange`. Tiles whose fields must only show: `allowUpdating: false`.

* **Was:** A data list's `onDelete` always wrote the deleted item's `index`: its place in `data`, counted from 0 (the record's own `index` where it carries one). It never wrote the record's `id`.
  **Now:** It writes the record's `id` where the records in `data` carry one, as the data grid does, and the `index` only where they carry none. Read the records that reach `data`. They carry no `id`: nothing to change. They carry one: a flow that takes the value as a place (`x[index]`, `filter((r, i) => i !== index)`, a lookup of the id by the place) takes it as the id.

* **Was:** A form widget that edits spaced its fields and columns as the theme does; only a read-only one took the closer spacing of a data list's item, so switching `readOnly` moved its fields.
  **Now:** A form spaces its fields as a data list's item does, editing or not: 10 px below each field and none above, half the theme's gap between columns. A form whose `height` was set for the wider spacing ends in free space: lower its `height`.

* **Was:** A chart, pie chart, polar chart, timeline or sankey whose plot had too little room - mostly a chart of several panes, or a small one on a phone - left out its outside legend, then its title, axis titles and axis labels, without a word.
  **Now:** Every part is drawn as set and takes its room from the plot: where a plot now looks cramped, give the widget more height on that screen (a chart: enough for each pane).

## Databases

* **Was:** Text that is no number (`'1,5'` with a decimal comma, `'abc'`) written into a `number` field was stored as NaN: it read back null and made `sum` and `avg` over the column NaN.
  **Now:** A row function refuses it: `'1,5' is not a valid number for price in table orders`. A modifier turns such text into a number (decimal point) before the write; a computed NaN is stored as null.
  *The records cannot show this one: check it yourself.*

* **Was:** Date text with day and month in numbers, not year first, written into a `date` or `dateonly` field was read month first: `01.10.2026` was stored as 10 January; `13.10.2026` was refused as `'Invalid date'`.
  **Now:** A row function refuses such text and text that is no date: `'01.10.2026' is not a valid date for at in table orders: write ISO 8601, year first (2026-10-01T08:30:00+02:00)`. A modifier turns day-first text into ISO 8601 with the plant's offset before the write.
  *The records cannot show this one: check it yourself.*

* **Was:** A filter list mixing `and` and `or` on one level applied the last word to every link: `[a, 'and', b, 'or', c]` was `a OR b OR c`.
  **Now:** It is refused: `Mixing 'and' and 'or' inside one group of a filter is not allowed: bracket the conditions, ...`. Bracket what each word joins: `[[a, 'and', b], 'or', c]`.

* **Was:** In a filter over several tables a comparison of two columns joined the tables wherever it stood: in an `or` group it was ANDed onto the rest - `[['orders.customerId', '=', 'customers.id'], 'or', ['orders.total', '>', 100]]` read the joined rows with a total above 100. Under `!` the column was compared with the other column's name as text.
  **Now:** A comparison of two columns joins only at the top of the filter or in an `and` group; in an `or` group or under `!` it filters, comparing the two columns. An `or` group joins a table when each of its conditions compares a column of it with one of another table of the read; a table nothing else links is refused: `Could not find a join condition to link table "customers": ...`. Put the join at the top: `[join, 'and', [a, 'or', b]]`.

* **Was:** In a filter over several tables a key of a JSON column compared with a column (`['profiles.settings.ownerId', '=', 'users.id']`) was compared with the column's name as text: it answered no rows, or the read was refused with `Could not find a join condition` when it was the only link. A value naming a column was text also against a bare column and with `contains`, `startswith`, `endswith`.
  **Now:** A value that names a column of the read's tables is that column, whatever the other side is. A JSON key compared with it is read as a number against a number column, against a text column the column is read as text, and it joins as two columns do; against any other column it is refused: `Cannot compare the JSON key ... with ..., a DATE column: ...`. A comparison whose value names a column takes `=`, `<>`, `>`, `>=`, `<`, `<=`: `Unsupported join operation: contains`.

* **Was:** A filter meant different things over one table and over several. Over several tables `[field, '=', null]` and `[field, '<>', null]` answered no rows, and `>` `>=` `<` `<=` compared a JSON key with text that is a number (`['orders.meta.total', '>', '100']`) by the alphabet. On one table a negated `>` `>=` `<` `<=` on a JSON key (`['!', ['meta.rank', '>', 1]]`) answered the rows it should leave out. A JSON key compared as a number ended the read where a row held text that is no number (`'n/a'`); on MySQL, MariaDB and SQLite that text counted as 0.
  **Now:** One table or several, on every database: null with `=` is IS NULL and with `<>` IS NOT NULL; a list as the value of `=` is IN; a JSON key is compared as a number against a number or a list of numbers and, with `>` `>=` `<` `<=`, against text that is a number; a key whose text is no number matches no number; a negation negates.

* **Was:** A read over several tables answered flat rows, each column under its name: without `fields` every column of every table, so a name two tables have - each table's `id`, `createdAt`, `updatedAt` - came once, holding one table's value (on PostgreSQL, MySQL, SQL Server and SQLite the last named table's). `fields` naming two columns of one name (`['orders.id', 'customers.id']`) answered one of them. On MariaDB both reads were refused: `Error in results, duplicate field name ...`.
  **Now:** A column comes under its name; one whose name another selected column or a table of the read has comes under its table: `{ total, name, orders: { id }, customers: { id } }`. Without `fields` a row holds every column of every table, so each table's `id`, `createdAt` and `updatedAt` are `row.orders.id`, `row.customers.id`: read them there.

* **Was:** A key of digits in a filter's JSON path (`meta.tags.0`) was the key "0" on MySQL, MariaDB, SQL Server and SQLite, also where the value is a list; on PostgreSQL a minus and digits (`meta.tags.-1`) was a position from the end of a list. `between` and `notbetween` compared a key with numbers given as text (`['meta.rank', 'between', ['2', '10']]`) as text. Against true or false PostgreSQL read a key as a boolean: text such as `yes` or `t` matched true, other text ended the read; on the other databases `<>` with true or false matched a key that holds other text. `<>` with a list was refused.
  **Now:** A key of digits is a position where the value is a list and a key where it is an object, on every database; a minus and digits is a key. `between` and `notbetween` compare a key as a number against numbers given as text, as `>` does. Against true or false a key is the text true or false: one that holds other text matches neither `=` nor `<>`. `<>` with a list is NOT IN.

* **Was:** `limit: 0` read no row over one table on PostgreSQL, MySQL, MariaDB and SQLite, and every row on SQL Server and over several tables on every database; `'0'` over several tables read no row. Over several tables a limit or offset that is no whole number was read by its leading digits (`'5 rows'` was 5); over one table a limit given as text failed on MySQL and the database refused other text.
  **Now:** A limit and an offset are a whole number, 0 or more, or text that is one, the same over one table and over several on every database: `limit: 0` reads no row. Anything else is refused: `Invalid limit "x": ...`. For every row leave `limit` out.

* **Was:** A read over several tables read every text that starts with `{` or `[` and is JSON as JSON: a `text` field holding `{"foot":"left"}` came as an object, over one table as its text. A `json` field holding such text came as an object on PostgreSQL, MySQL and MariaDB, as JSON text on SQLite. On SQL Server a `json` field came as its value also where its text comes over one table.
  **Now:** A row over several tables holds what each column holds, as over one table: a `json` field its value, any other field what it holds - text that looks like JSON is text. Where a flow reads keys of such text, parse it (`Tools.jsonParse`) or keep the value in a `json` field.

* **Was:** A read over several tables answered a byte column's raw bytes; a read over one table answered `[binary, 1234 bytes]`.
  **Now:** A byte column answers `[binary, 1234 bytes]`, over one table and over several: a row never carries bytes. A file a flow needs is kept as a file - its entry in a `file` field, its content in the file store (`Files.store`).

* **Was:** On SQL Server a `json`, `file` or `files` field came as its text in every process but the one that defined the table - in a deployed App, and in the App Builder after a restart -, and a write of an object to it was refused (`string violation`).
  **Now:** On SQL Server a `json`, `file` or `files` field is its value in every process, over one table and over several: `defineTable` marks its TEXT column with the extended property `hwFieldType`. A field whose column carries no mark - a table defined before v94-0, or made by SQL - is text, and refuses an object, until `defineTable` defines the table again. A flow that parsed the field's text takes its value.
  *The records cannot show this one: check it yourself.*

## Time series

* **Was:** Downsampling stored hours in `W+` for a week, days in `M+` for a month, weeks (from Thursday) in `Y+` for a year and months in `F+` for ever.
  **Now:** Downsampling stores 5-minute windows in `D+` for a week and hours in `F+` for ever; `W+`, `M+` and `Y+` are gone, what they held is in `F+`, each day, week and month dated at its middle. A day, a week or a month is cut when read: `readDownsampled(name, { timeZone })`, or `readRows(name, { bucket: 'F+', every: '1d', func: 'sum', aggFunc: 'count', timeZone })`. `read('F+', ...)` with `every` joins mean, min, max and count into one value: read `F+` through these two.

* **Was:** `every` cut its windows in UTC whatever `timeZone` said: a day ended at 00:00 UTC, a window of `1w` began on Thursday.
  **Now:** `every` of `read` and `readRows`, and the days, weeks and months of `readDownsampled`, are cut in `timeZone`, UTC without it: a day ends at the zone's midnight, `1w` begins on Monday. `readDownsampled` cuts them from the hours of `F+` when it reads.

* **Was:** `readDownsampled` took `start` and `stop` as it could: a text it did not know answered no rows, `'-1'` was the year 2001, a number meant milliseconds, and a duration of `start` counted back from `stop`.
  **Now:** `readDownsampled` takes `start` and `stop` as `read` and `readRows` do: a duration back from now (`'-12h'`), an RFC 3339 time, epoch seconds or `'now()'`. Any other text fails the call, and so does a `start` that is not before `stop`.

* **Was:** A point with a tag named `time`, `_field` or `_measurement`, a name or tag value ending in a backslash or holding a line break, or a measurement beginning with `#` was answered `true`: the database refused it together with every point written beside it, or took it for a comment and stored nothing.
  **Now:** Such a point fails its call with the reason; the points written beside it are stored. Rename the tag or the measurement.

## Files

* **Was:** An upload widget took a picture whatever file categories were ticked (`restrictions.accept`).
  **Now:** It takes files of the ticked categories only. Where users add pictures too, tick `Images`, or `Photo` for the camera.

## Utility functions

* **Was:** PdfTemplate `fillTemplate` answered nothing, without an error, when the document could not be drawn: a value with a letter its text variable's font lacks (`č`, `ı`) or with a line break, a file that is gone. A variable handed an object, as a file entry for a picture, printed nothing. Its editing functions (`addElement`, `changeElement`, ...) reported success the same way, also for an element the template does not hold.
  **Now:** They fail naming why, so the error handler runs: a check for an empty answer behind `fillTemplate` never holds. A value with a letter its font lacks is drawn whole in Roboto; what Roboto lacks too (an emoji) fails the fill, naming the variable and the characters; so does a variable handed an object: hand a picture's `base64`. A text variable made without a font is written in Roboto, not Helvetica.

* **Was:** A PDF template's text and text variable printed their lines 24 pt apart, whatever their Line Height (`lineHeight`) said.
  **Now:** The lines of a text stand its Line Height apart, in points from one line's foot to the next. A text with a Line Height that runs over more than one line prints otherwise: check it in the template's preview, or set its Line Height to 24.

* **Was:** A turned element of a PDF template printed turned about another point than the Template editor turns its box: a picture, a PDF page and a text's background about their lower left corner, a text about the start of its first line. It printed beside its box.
  **Now:** Every element turns about the upper left corner of its box, as the Template editor shows it, and prints where its box stands. A turned element placed by where it printed, not by its box, prints elsewhere: check it in the template's preview and move its box.

* **Was:** A PDF template's text of several lines had its first line centred between its box's top and bottom and the others below it, where they could run out of the box; without a Line Height (`lineHeight`) its lines stood 24 pt apart, whatever its font size.
  **Now:** A text's lines stand as one block, centred between its box's top and bottom as a line of one is, and without a Line Height 1.2 times the font size apart. A text or text variable that prints more than one line - a line break, a line wider than its box, a value of several lines - prints its first line higher, and without a Line Height its lines at another spacing: check it in the template's preview with such a value. A Line Height of 24 keeps the old spacing.

* **Was:** A PDF template's text and text variable printed without their empty lines: a blank line between two paragraphs, or at the start, was left out. A word wider than its box ran past the box's right edge.
  **Now:** A text prints as written: an empty line is a line, and a word wider than its box breaks where it reaches the box's edge, the text behind it flowing on. A text or text variable with an empty line or a word wider than its box - a long number, a mail address, a value of such words - prints more lines, its first line higher: check it in the template's preview with such a value.

## Connectors

* **Was:** Mip `read` called whatever method `<Service>.<method>` named: `read('MDUnits.delete', ...)` deleted.
  **Now:** `read`, `getReadParameters` and `getReadableFields` take a service's `list...` methods only and refuse any other: `create`, `update`, `delete` and `execute` call those, `rawServiceCall` answers as MIP sends it.

* **Was:** Mip `getOrders` and `getPersons` left out a `fields` entry whose beginning none of their reads takes (`oderArticle`, `firstname`).
  **Now:** They refuse it, naming the beginnings they take: `getOrders` `order`, `ordertype`, `operation`, `component`, `productionresource`; `getPersons` `person`.

* **Was:** Mip `read` sent a filter on a field the service neither filters by nor returns to MIP, which ignored it and answered every row.
  **Now:** `read` refuses it, naming the field and the service: `getReadParameters` and `getReadableFields` name what it takes. A filter on a field MIP returns but does not filter by is applied by the connector to the rows.
  *The records cannot show this one: check it yourself.*

* **Was:** A plain text read (`File.readTxt`, `File.read` of a .txt, a text read with `typeOverride` 'text/plain') decoded a file that is not UTF-8 by the encoding a detection guessed: Windows-1252 text often arrived as Cyrillic or Greek, a Cyrillic or Greek file arrived as written.
  **Now:** Without `encoding` a byte order mark names UTF-8 or UTF-16, other UTF-8 reads as UTF-8 and the rest as Windows-1252. A file in another encoding is read with its WHATWG label in `encoding`: 'windows-1251', 'iso-8859-5', 'iso-8859-7'.

* **Was:** `File.readTxt` (and `File.read` of a .txt) cleaned a text file as a document's text: every `|` became `"`, runs of blanks and tabs shrank to one, `&amp;` read `&`, curly quotes became straight ones, and a UTF-8 file with few characters beyond ASCII could arrive garbled.
  **Now:** It answers the file as it is. Where a flow parsed the cleaned text, read the blanks, pipes, quotes and entities as the file holds them.

<!-- /generated -->
