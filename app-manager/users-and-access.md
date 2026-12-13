# App users and access

Every App decides for itself who may open it, even when several Apps sit in the same workspace. You set that on the App's page in the App Manager, under **Access Settings**, and you see everyone who uses the App under **App users**.

{% hint style="info" %}
#### Users vs. members

This page is about the users of your Apps. The people who build the Apps are members: see [Members](members.md).
{% endhint %}

## Access modes

**Access Mode** offers five choices. A change applies at once, to everyone who has the App open, so do not change it more often than your users can follow.

<figure><img src="../.gitbook/assets/manager-access-mode.png" alt="The Access Settings card of an App, with its Access Mode list"><figcaption></figcaption></figure>

### Anyone can use the app

The App is open. Whoever has the link or scans the QR code is in, with no sign-in. The Player still gives each device an identity of its own, a generated name it remembers, so your logic can tell one terminal from another.

{% hint style="info" %}
#### Up to 10 000 devices

An App open to anyone, or behind a master password, takes up to 10 000 devices. A device not seen for 90 days is let go when a new one needs the room, and at a restart; when it comes back it is written again under the name it remembers. Past the limit a new device is refused, and the Player says *This app takes no more new devices*. A device the App knows still gets in. Removing devices under **App users** makes room.
{% endhint %}

### Users must provide a master password

One password, shared by everyone allowed in. You set it under **Master Password**, in the same card. The browser keeps the answer, so a user types it again only on another device, in a private window, or after clearing the browser's data.

### Users have to sign-up

Every user has an account of their own, with an email and a password or their Google account. Heisenware keeps the accounts; you do not have to create them. The browser keeps the sign-in until the user logs out or clears its data. After five wrong passwords within half an hour a user has to wait half an hour. To offer a way out, drop the Logout [App action](../app-builder/explorers/pages.md#app-actions) onto a button, or onto an executor's output.

### Users have to sign-up and provide a master password

Both of the above: a personal account and the shared password.

### Only previously invited users can login

Only the addresses you invite can get in. The App's page then shows an invite field beside **App users**.

* **Programmatically**: the [`users` class](../reference/functions/utilities/users.md) makes an access link from a flow, so another App can hand one out.
* **Ask**: only in this mode can an App be opened to [Ask](ask.md), where its users question the workspace's data with an AI. Switching to another mode ends Ask for the App; the Manager asks before it does.

## Signing in with a company account

In the three modes with a sign-in, the App's sign-in method decides who checks a user's password. **Users sign in with** sits under **Access Mode**:

* **Email and password of this app**: the App's own accounts, as above.
* **Their company account (LDAP / Active Directory)**: the company directory your IT already runs. Users sign in with their company email or username and their company password. The platform checks the password with the directory and never stores it.

The choice applies at once and on its own: changing the access mode never changes it. It is offered on your own server and on-premise. In the Heisenware cloud the card says so in one line instead of the choice.

### The workspace's directory

A workspace has one company directory for all its Apps, and only the owners of the workspace set it up: **Set up the directory** while there is none, **Directory settings** once there is. The card of an App that uses it names the server and the base DN; other members read there that an owner changes the directory.

| Field | What it takes |
| --- | --- |
| **Server address** | `ldaps://dc1.acme.example:636`, or an `ldap://` address with **StartTLS**. Use the name the server's certificate carries, not an IP address. LDAP without TLS is refused. |
| **Base DN** | Where users are searched, with everything below it, such as `DC=acme,DC=example`. |
| **Service account (bind DN)** | A read-only account the platform finds users with. |
| **Service account password** | Stored encrypted on this server and never shown again. The field opens empty; left empty, the stored password stays. When the server, its port or the account changes, it is asked for again. |
| **Login attributes** | What users type to sign in, comma-separated. On Active Directory: `mail`, `sAMAccountName`, `userPrincipalName`. |
| **Email attribute** | The address that names the user in the App, their `$USER`. A user whose entry has none cannot sign in. |
| **User filter (optional)** | An LDAP filter that only the users who may sign in match, such as a group: `(memberOf=CN=App Users,OU=Groups,DC=acme,DC=example)`. |
| **Name shown to users (optional)** | What your users call this account, such as `Windows account`, up to 40 characters. The sign-in page of every App that uses the directory names it, and so does the email that grants access. |
| **Password tries per user** | How many wrong passwords of one user the platform passes on to the directory within half an hour: 1 to 5, and 3 unless you change it. Keep it below your directory's lockout threshold. |
| **CA certificate (optional)** | Your company's root certificate (PEM), when the server's certificate comes from your own authority. |

**Test connection** tries the settings as they stand in the form, saved or not, and shows the certificate the server presents. **Test a login** looks up one user by what they would type, without a password, and says whether they would get in. Saving tests nothing, so test before you save. **Remove directory** deletes the settings and the stored password; it works only while no App signs in with the directory.

{% hint style="info" %}
#### What your IT provides

* A read-only service account that may search the directory.
* The directory server's name, reachable from the platform's server over LDAPS (port 636) or over LDAP with StartTLS (port 389).
* The root certificate of your own certificate authority, if the directory's certificate comes from it.
* Optionally a group whose members may use the Apps, for the user filter. On Active Directory a nested group needs the matching rule: `(memberOf:1.2.840.113556.1.4.1941:=<the group's DN>)`.
{% endhint %}

### What the users notice

* **The sign-in** asks for *Company email or username* and the password. A line under the title says to sign in with the company account, with the **Name shown to users** in brackets where you gave one, and that the App has no password of its own. **Forgot password?** answers that the App cannot reset a company password and that the company's IT does. There is no sign-up and no Google button: the directory keeps the accounts and their passwords.
* **Who gets in**: in the sign-up modes everyone the directory verifies and the user filter lets through; in the invite-only mode only the addresses you invite, with their company account.
* **`$USER`** is the address of the Email attribute, also for someone who typed a username.
* **The session** lasts three hours and then renews against the directory without the user noticing. Someone removed from the directory, or from the group of the user filter, loses access at the next renewal, within three hours. After 30 days the password is asked again. A directory that does not answer ends no open session, but a new sign-in then says that the company directory cannot be reached.
* **Wrong passwords**: the platform passes on three wrong passwords of one user within half an hour, or the number you set as **Password tries per user**, whichever of their logins the user typed. After that the sign-in asks them to wait half an hour, so that your directory's own lockout does not lock the company account. A directory that locks at five wrong passwords is safe with three; one that locks at three needs fewer.
* **Logging out** ends the user's sessions of this App on every device.

## Inviting users

Type the address and click **Invite**. What happens depends on what the address already has:

* **New to the platform**: an invitation email with a link that sets a password.
* **Known, but never set up a way in**: a fresh invitation email. The link sent before stops working, except the very first invitation's, which keeps working until one of the two sets a password.
* **Known, with a password of their own**: no password link. They get an email saying this App is now open to them.
* **Already a user of this App**: nothing is sent, and the Manager offers to send them a password reset instead. Use it for someone who cannot get in.

A row with **Invitation pending** has never been taken up. Its icon sends the invitation again.

An installation that sends no email hands you the link instead, to pass on yourself: an invitation's, or a password reset's. It works once, for 30 days.

In an App whose users sign in with their company account, nobody sets a password. An invite registers the address and sends an email that says to sign in with the company account: the company email or username and its password. The Manager offers no password reset there, and no row shows **Invitation pending**.

## App users

The table shows everyone the App holds, 25 at a time:

| Column | What it shows |
| --- | --- |
| **Email/Username** | The address of a user with an account, or the name a device remembers for itself. |
| **Name** | The first and last name, where the user gave one. |
| **Verified** | Whether the address has been confirmed. |
| **Last Login** | When they were last in, or **Invitation pending**. |
| **Browser**, **Device** | What they came with. |

In an open App or one behind the master password, the rows are devices rather than people: one row per device that ever opened the App, by the name it remembers.

<figure><img src="../.gitbook/assets/manager-app-users.png" alt="The user list of an App anyone can open: one row per device, each with the name it remembers, its browser and its device"><figcaption></figcaption></figure>

In the sign-up modes and the invite-only mode they are people: the **Email/Username** column holds the address, **Name** the name the user gave, and a user who signs in from several devices with the same address stays one row.

The trash icon removes a user, person or device alike: their record goes, their session ends, and their [Ask](ask.md) conversation goes with them. A person who holds nothing else in the account, neither another App nor a membership, is deleted altogether.

An App that asks its users to sign in opens for a member's own AI client only as one of these users, where the member granted it: see [App sign-ins](ai-clients.md#app-sign-ins). Removing the user closes the App to that client too.

{% hint style="info" %}
#### Managing users from a flow

The [`users` class](../reference/functions/utilities/users.md) lists an App's users from the Flowboard and makes an access link for one. Inviting and removing happen here, on this screen.
{% endhint %}

## Using who is there

Your logic reads the user of the scope it runs in from the `$USER` [variable](../concepts/variables-and-endpoints.md): the address of a signed-in user, the device's name in the open modes, and empty where no person is involved. Use it to greet by name, to filter a query so each user sees only their own rows, or to record who did something.

If a table keeps each row's owner in an `email` field, a `getTableData` executor filters for the signed-in user's own rows:

```yaml
# name
orders
# options
filter: [email, =, $USER]
```

On a kiosk the same mechanism names the terminal: the device's `$USER` becomes the machine it stands at, and every query takes that as an input.
