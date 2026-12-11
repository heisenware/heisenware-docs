---
description: >-
  How an App's pages are arranged, how users move between them, how a panel opens over a page, and the actions an App performs on itself, from switching the page to playing a sound.
---

# Pages and App actions

## Pages

An App is a set of **pages**. Pages nest one level deep:

* **Top-level pages** fill the navigation menu.
* A **subpage** hangs off one top-level page, stays out of the menu and is reached by a link.

A page has no title of its own. A heading on a page is a text box, like any other content, which leaves you free to build the header the App needs.

A page is as tall as one screen unless you give it more. See [Screens and layouts](screens-and-layouts.md#how-tall-a-page-is).

A page keeps its state while the user is on another one: what they typed is still there when they come back, and its widgets show the newest values.

## Panels

A **panel** is a subpage with a size of its own. A link to it does not replace the page: the panel opens **over** the page, which stays as it is, with its values, and the panel is closed again. It is the place for what happens on top of a page: editing one row, reporting a fault, a detail on demand.

<figure><img src="../.gitbook/assets/page-panel-dialog.png" alt="A page about packaging line 2, darkened, with the dialog Report a fault open over it: machine, description, a line stopped switch, Cancel and Send report" width="1048"><figcaption><p>A panel as a dialog: the page beneath waits</p></figcaption></figure>

In the middle of the screen a panel is a **dialog**; at an edge it slides in as a **sheet**. You build it like any page, with widgets, and you turn a subpage into one in [its page settings](../app-builder/explorers/pages.md#panels).

* **Open it** with a page link, on a click or on a value, like any page.
* **Close it** with the action **Close panel**: on a Cancel button, or on the output that says the save went through. **Back** closes it too, and so do Escape and a click outside, unless you switch that off. A panel has no close button of its own.
* **One at a time**: a panel that links to another panel is replaced by it, and closing leads back to the page.
* **It loads when it opens**: executors that run on page load run each time, so that is where to fetch what it shows.

### Panels inside a page

A [page view](../reference/widgets/layout/page-view.md) is a widget that shows panels inside its box instead, one at a time: tabs, a step guide, a detail beside a list. A link to such a panel shows it there.

## The navigation menu

How users move between top-level pages is one choice for the App:

* **none**: no menu. Navigation happens through your own buttons.
* **bottom tabs**: a bar at the bottom, as phone apps have.
* **left menu**: a rail beside the page. It takes its width from the page.
* **drawer**: a burger button in the corner; the menu slides over the page, which keeps its full width. Any button of yours can open it instead, with the action **Open menu**.

The menu is one setting for the App, and it can be pinned per screen: bottom tabs on the phone and a drawer on the desktop is one shared choice plus one pin.

There is no built-in top bar. A title bar with a logo, a heading and a logout button is widgets you place, grouped and made sticky so they stay while the page scrolls. See [Screens and layouts](screens-and-layouts.md#sticky-widgets).

## App actions

An **App action** is something the App does to itself in the browser. It has no place on a page and is not a widget:

| Action | What it does | Runs on |
| --- | --- | --- |
| **Switch page** | opens another page of the App, or a panel | a click, a value |
| **Back** | returns to the page shown before, or closes the panel | a click |
| **Close panel** | closes the panel that is open | a click, a value |
| **Open menu** | opens the burger menu | a click |
| **Go to** | brings a widget of the page into view, the cursor in its first field | a click, a value |
| **Toast** | shows a short message | a click, a value |
| **Play sound** | plays a tone or a sound file | a click, a value |
| **Speak** | reads a text aloud, in the App's language | a click, a value |
| **Open link** | opens a URL or a file, in this tab or a new one | a click, a value |
| **Copy** | puts a text on the device's clipboard | a click |
| **Share** | hands a link to the device's share sheet | a click |
| **Print** | prints the whole page without the menu, or the open panel alone | a click |
| **Full screen** | shows the App on the whole screen, or leaves it | a click |
| **Reload** | restarts the App in this tab | a click, a value |
| **Logout** | forgets the device's credentials and restarts the App | a click, a value |

An action runs in one of two ways: on a click, or on a value.

### On a click

Drop a page or an action onto a button, an icon or an image. The click runs it. When the widget also fires executors, those run first, and an action that leaves the page (Logout, Open link, Reload) happens after.

A toast carries its message, and optionally its kind (info, warning, error, success), how long it stays and where it appears. An open link takes a URL that must be `https://`, `mailto:` or a path on this platform: `/app/…` is how you link to the same App in another language, `/shared/…` opens a file of the workspace.

### On a value

Drop a page or an action onto an executor's output, a modifier, a filter or an error handler. Then your logic runs it: **every value that is true runs the action, and a value that is false never does.** On a filter, everything that passes runs the action.

<figure><img src="../.gitbook/assets/toast-on-an-output.gif" alt="The Toast chip is dragged from the App actions at the foot of the Pages and actions explorer onto an executor's output; a dialog asks for the message, and the output then carries a Toast chip"><figcaption><p>An action that needs settings asks for them where it lands</p></figcaption></figure>

Two ways to use the value:

* **As a switch only**: the value decides whether the action fires. The message, the URL or the page is the one you set on the link.
* **As the parameter**: the value itself is the toast's message, the text to speak, the sound, the URL to open, the page or the widget to go to. This is how an error handler becomes an error toast: link the toast to the error handler, take the message from the value, and set its kind to error.

**Some actions run on a click only.** Sending every user back through their own history would mean nothing, and opening the menu is the user's own choice. Copy, Share, Print and Full screen belong to the user too: a browser allows most of them only when the user clicks.

**Sounds need a first click.** A browser plays no sound and speaks no text before the user has touched the page or pressed a key. Where a value arrives before that, the user sees a notice instead. A wall display that nobody touches needs a browser set to allow sound.

### Who sees it

A value-driven action reaches the clients the value reaches, and that follows the [scope](scopes.md) of the run:

* A user started the chain: it happens in the window where the user clicked, and in no other window of that user. A timer the user started there also ticks in that window's scope, so "log out after ten minutes" needs nothing configured.
* Nobody started it, as with a poll or a machine event: it happens on every connected screen. That is how one signal switches every panel in the hall to the alarm page, or logs everyone out.

### Routing by a poll

Where a poll decides which page belongs on screen, let it act only when that decision **changes**, and treat the user's own navigation as part of the decision. Otherwise the next poll throws the user back to where they were a moment ago.

Keep page links in one place: one executor that says "go to this page", fed by every source of navigation, with one page link per page behind a filter.

{% hint style="info" %}
**Logging out** forgets the credentials on the device, ends the session and restarts the App in every window of that browser. An App with a login lands on its sign-in screen, an App with a master password asks again, and an App open to everyone gets a new anonymous user.
{% endhint %}
