# Flowboard

The Flowboard holds the logic of the whole App: what it fetches, computes, stores, and sends to machines and other systems. It runs even when nobody has a page open.

You build it by dragging functions onto the board, where each becomes an [executor](../../concepts/executors-and-instances.md), and wiring the executors together.

## Putting executors on the board

* **From the Explorer**: drag a function out of the [Functions explorer](../explorers/functions.md) and drop it on the board.
* **From the toolbar**: **New Echo Executor**, the first icon, drops an `echo`, the carrier that hands a value on unchanged. The other everyday functions sit in the Functions explorer under *Utilities*: [Data Processing](../../reference/functions/utilities/data-processing.md) holds `combine`, `jsonParse` and the rest, [Event Simulation](../../reference/functions/utilities/event-simulation.md) the impulses.
* **Duplicate**: select executors or a section and use **Duplicate** in the toolbar.

<figure><img src="../../.gitbook/assets/drop-a-function-on-the-board.gif" alt="A function is dragged out of the Functions explorer and dropped on the board, where it becomes an executor"><figcaption><p>A function dropped on the board becomes an executor</p></figcaption></figure>

## Wiring

Drag from an item of one executor and drop it on an item of another. What the wire does depends on where it lands:

* **Output to input**: the value arrives at that argument. That alone does not run anything.
* **Output to trigger**: the second executor runs when the first produces. No value is handed over.
* **Own input to its own trigger**: a **hot input**. Every value that arrives there runs the executor, whoever wrote it: a wire, a widget, the Player.

<figure><img src="../../.gitbook/assets/wire-a-hot-input.gif" alt="An output is dragged onto another executor's input, which draws the wire; then that input is dragged onto its own trigger, which comes to read on input update"><figcaption><p>First the wire, then the same input dropped on its own trigger</p></figcaption></figure>

Dropping on a trigger adds the source with *update* and opens its menu at once, so you can switch to *change*, *true* or *all updated*. A page dropped on a trigger makes it *on page load*; a widget dropped on it makes a widget event.

{% hint style="warning" %}
A value arriving at an input never runs an executor by itself. Something has to trigger it. See [Triggers and wires](../../concepts/triggers-and-wires.md).
{% endhint %}

What happens when several wires meet, and which user sees which value, is in [When streams meet](../../concepts/when-streams-meet.md) and [Scopes](../../concepts/scopes.md).

## What sits on an executor

* The **trigger** on the left: the list of reasons to run. Right-click it for **App Start** with its interval, **App Stop**, **Process One By One**, **Delay execution**, and on a subflow blueprint **Time out**. A click runs the executor once.
* The **inputs**, in the order of the function's arguments. Right-click one for **Secret Input**, **Insert Variable** or **Clear Content**.
* The **outputs** on the right: the return, and one event output per value an event or a callback delivers. See [Backend events](../../concepts/backend-events.md).
* **Extensions** on any output: [modifier](modifier.md), [filter](filter.md), [recorder](recorder.md) and [error handler](error-handler.md). The **+** on the output adds one.
* The [**status dot**](../../concepts/executors-and-instances.md#status) on the header, and the executor's **comment**, the line you write to say why the node is there. Right-click the executor for **Add Comment**, **Publish as Endpoint…**, the address entries, **Clear Cache** and **Delete Executor**.

## Sections

A section is a titled, colored frame around the executors of one stage. Select two or more executors and click the group icon in the toolbar; with a section selected as well, the same icon adds them to it, and selecting framed executors lets it release them again. An executor belongs to at most one section.

A frame can be collapsed, and the toolbar folds or unfolds every section at once. Sections are a visual aid: the logic never sees them, and a released App does not carry them.

A section can become a reusable executor of its own: **Activate Subflow** on its title bar. **New Subflow** in the toolbar drops an empty one, a section with its blueprint ready. See [Subflows](../../concepts/subflows.md).

<figure><img src="../../.gitbook/assets/frame-a-section.gif" alt="Two executors are selected with Ctrl and a click, and the group icon draws a titled frame around them"><figcaption><p>Select the executors of one stage, then the group icon</p></figcaption></figure>

## Annotations

Place documentation cards anywhere on the board with the annotation tool, for example to sketch the architecture of an App, explain a path that spans several executors, or leave instructions for other members.

A card holds rich text: headings, lists, tables, quotes, code blocks, links and pictures. Double-click a card to edit it; a code block in the `mermaid` language is drawn as a diagram. A fold hides details under a title line that opens with a click: select the blocks and press the fold button. A code block in the `svg` language is drawn as a picture. **Card colour** in the editor's header tints it, for example in the color of the section it explains. Cards keep the width you give them and grow with their content. Zoomed out, the text lifts a little to stay legible but never leaves its card.

Annotations say what no single node can say. Why one executor is there belongs in its comment.

<figure><img src="../../.gitbook/assets/flowboard-annotation.png" alt="An annotation card with a heading, a paragraph, a mermaid flowchart and a list, tinted in the colour of its section"><figcaption><p>A card explaining a path that spans several executors, with a <code>mermaid</code> block drawn as a diagram</p></figcaption></figure>

## Finding things

Press **Ctrl+F** (Cmd+F on a Mac) over the Flowboard or the Page editor, or click **Find** in the toolbar. Type what you look for:

* an executor by its function, class, instance or comment, or by a value typed into its inputs, such as a table's name;
* an extension by its comment, an annotation by its text, a section by its title;
* a widget by the text it shows or its kind, a page by its name;
* anything by its id.

Enter goes to the next match, Shift and Enter to the one before. The board or the page moves there and opens what hides the match, such as a folded section.

To see what something is linked to, press Ctrl+F with the pointer on the selected widget, or on a [variable](../explorers/variables.md) in the Explorer.

## Finding your way

* **Panning**: trackpad, the mouse wheel for vertical and Shift with the wheel for horizontal movement, or the WASD keys.
* **Zooming**: pinch, Ctrl with the mouse wheel, the toolbar's **Zoom In** and **Zoom Out**, or the Q and E keys.
* **Fit**: **F**, or the fit icon. With something selected it frames the selection.
* **Trace**: select one executor or extension and the toolbar offers **Trace & Fit Upstream** (left Alt and click), **Trace & Fit Downstream** (right Alt and click) and **Trace & Fit Full Stream**. The board then highlights what feeds this node, what it feeds, or both, and fits it into view.
* **Follow the assistant**: while the [assistant](../assistant.md) builds, the board keeps in view what it makes. Move or zoom the board yourself, and it stays where you put it until your next message.

Pan and zoom behave the way the [App Builder settings](../README.md#settings) say.

## Tidying up

The board previews every layout change before it keeps it: moved nodes turn orange, and the toolbar offers **Accept Layout Shifts** (the check) and **Discard Layout Shifts** (the arrow).

* **Clear Collisions**: moves nodes just far enough apart to remove overlaps.
* **Auto-Format All**: rebuilds the whole layout, grouping connected logic into islands. With a selection it formats the selection alone.
* A new node that lands on top of others pushes them aside the same way.

## Search and replace

Select at least two executors to activate **Replace** in the toolbar, then replace a string across the whole selection, for example a machine's IP address or an instance name.

{% hint style="warning" %}
The replacement runs over every text the selected executors hold: addresses, inputs, expressions, comments and their last values. Secrets stay as they are. Search for something distinctive, and look at the result before you build on it.
{% endhint %}

<figure><img src="../../.gitbook/assets/search-and-replace.gif" alt="With two executors selected, Replace asks for the string and its replacement and rewrites both"><figcaption><p>The oven controller moved to another address, in both executors at once</p></figcaption></figure>
