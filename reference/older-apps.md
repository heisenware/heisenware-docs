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

What is new, rather than changed, is in the [release note](../release-notes/v93-blue-meth.md).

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

* **Was:** A failure that came over the bus began with the call that failed, `[vrpc <agent>-<Class>-<function>]: <reason>`: in an executor's status `message` and in an error handler's `message` and `cause`.
  **Now:** They hold the reason alone; the backend's log names the call (`get_container_log`). A modifier that cut off or matched the `[vrpc ...]: ` part reads the reason as it is.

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

* **Was:** A group's row handed its members values alone: a command bound to a member (a form's `readOnly` and `disabled`, a data list's `searchValue`, a button's `done`, a toast's `message`) never ran, the other commands ran by their value, and a button's `disable` lost against its setting at the mount.
  **Now:** A member takes a command from its row as every widget takes one: it runs when the row hands it a new value, the first one included, after the setting at the mount. A row binding of a command that did nothing acts now: take it out with `set_group_bindings` where it must not act.

* **Was:** Data tiles with `dataHandling.allowUpdating` kept the look of tiles that only show, and their text, number, date and select boxes and check boxes took no click or touch: only the keyboard, a switch, a slider and a calendar edited.
  **Now:** Tiles that edit draw their fields as boxes and take a click in each, as a data list's items do; every edit emits `onChange`. Tiles whose fields must only show: `allowUpdating: false`.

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

## Utility functions

* **Was:** PdfTemplate `fillTemplate` answered nothing, without an error, when the document could not be drawn: a value with a letter its text variable's font lacks (`č`, `ı`) or with a line break, a file that is gone. A variable handed an object, as a file entry for a picture, printed nothing. Its editing functions (`addElement`, `changeElement`, ...) reported success the same way, also for an element the template does not hold.
  **Now:** They fail naming why, so the error handler runs: a check for an empty answer behind `fillTemplate` never holds. A value with a letter its font lacks is drawn whole in Roboto; what Roboto lacks too (an emoji) fails the fill, naming the variable and the characters; so does a variable handed an object: hand a picture's `base64`. A text variable made without a font is written in Roboto, not Helvetica.

* **Was:** A PDF template's text and text variable printed their lines 24 pt apart, whatever their Line Height (`lineHeight`) said.
  **Now:** The lines of a text stand its Line Height apart, in points from one line's foot to the next; a text without one keeps 24 pt. A text with a Line Height that runs over more than one line prints otherwise: check it in the template's preview, or clear its Line Height.

* **Was:** A turned element of a PDF template printed turned about another point than the Template editor turns its box: a picture, a PDF page and a text's background about their lower left corner, a text about the start of its first line. It printed beside its box.
  **Now:** Every element turns about the upper left corner of its box, as the Template editor shows it, and prints where its box stands. A turned element placed by where it printed, not by its box, prints elsewhere: check it in the template's preview and move its box.

## Connectors

* **Was:** Mip `read` called whatever method `<Service>.<method>` named: `read('MDUnits.delete', ...)` deleted.
  **Now:** `read`, `getReadParameters` and `getReadableFields` take a service's `list...` methods only and refuse any other: `create`, `update`, `delete` and `execute` call those, `rawServiceCall` answers as MIP sends it.

* **Was:** Mip `getOrders` and `getPersons` left out a `fields` entry whose beginning none of their reads takes (`oderArticle`, `firstname`).
  **Now:** They refuse it, naming the beginnings they take: `getOrders` `order`, `ordertype`, `operation`, `component`, `productionresource`; `getPersons` `person`.

* **Was:** Mip `read` sent a filter on a field the service neither filters by nor returns to MIP, which ignored it and answered every row.
  **Now:** `read` refuses it, naming the field and the service: `getReadParameters` and `getReadableFields` name what it takes. A filter on a field MIP returns but does not filter by is applied by the connector to the rows.
  *The records cannot show this one: check it yourself.*

<!-- /generated -->
