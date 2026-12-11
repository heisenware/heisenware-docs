# Test and deploy

Building is half the work. The App Builder's top right corner holds the rest: run the App yourself, save versions to go back to, move an App between workspaces as a bundle, and release it to your users.

<div align="center"><figure><img src="../.gitbook/assets/builder-deploy-bar.png" alt="The top bar's right side: Tags, the deployed version, Test and Deploy"><figcaption></figcaption></figure></div>

## Test

**Test** starts the App in the Builder, with its logic live: executors that run at App start run, polling starts, instances are created, widgets become clickable and every link carries values.

* The top bar changes colour while the test runs, and the four editors are locked. Stop the test to go on building.
* **Stop** ends the run. A test App keeps running and keeps polling until you stop it.
* Clicking an executor's trigger on the [Flowboard](flowboard/README.md) runs that executor by hand, during a test and outside it.
* Users see nothing of this. The test runs on the Builder's own backend, against the real agents, databases and machines.

{% hint style="warning" %}
A test is real. It writes into the same databases, sends the same emails and moves the same machines as the deployed App.
{% endhint %}

## Versions

A **version** is a saved state of your App, taken on the spot. There are two kinds, and they sit in one list:

* a **checkpoint**, saved while you build, by you or by the assistant, to go back to;
* a **release**, saved by every deploy and named `v1-release`, `v2-release` and so on.

The list opens with the **Tags** button in the top bar.

<figure><img src="../.gitbook/assets/builder-versions.png" alt="The version list open from the top bar, with the App's saved versions and the field that names a new one" width="460"><figcaption></figcaption></figure>

* **Save a version**: type a name and click **Save**. A name takes lower-case letters, digits and hyphens.
* Each entry shows its name and its age. The icons rename it, export it as a bundle, or delete it.
* **Go back**: click an entry and confirm **Switch**. The version is laid on top of the App as it is now; no history is rewritten, so every version in the list, the newer ones included, stays there to switch to.

{% hint style="warning" %}
Save a version before you switch to an older one. What you have built since the last version is kept in the App's history, but only a version you saved has a name and a row in the list.
{% endhint %}

### What a version holds

A version holds the App's records: its pages and widgets, its executors with their extensions, sections and annotations, the definitions of its variables and endpoints, and its theme.

{% hint style="warning" %}
#### What a version does not hold

The [data model](database-editor.md) and the rows of your tables, and the files in the [Files explorer](explorers/files.md). Those belong to the workspace, not to the App: going back to an earlier version never changes a table or brings back a deleted file.
{% endhint %}

### What a rollback changes, and what it does not

Switching to a version changes the App in the Builder. It does not change what your users run: they keep the released version until you deploy again.

## Bundles

A **bundle** is an App in a file, with the extension `.hwt`. It is how an App moves between workspaces, accounts and servers.

A bundle carries:

* the App's records, as a version holds them;
* every file in `uploads/` and `project/` that the App references, and the App's icons. Code that builds a file name at run time, such as `'/shared/uploads/icons/' + name`, takes the whole `icons` folder along, so keep such files in a folder of their own rather than directly under `uploads`;
* the shape of the tables the App's functions name, with the tables they relate to.

It does not carry rows, runtime files, backups or secrets.

### Export

The export icon on a version row packs that version, writes the `.hwt` file to your computer and then reports what it packed: how many referenced files went along, which ones were referenced but not found, which secrets the other side will have to enter, and which tables travel.

{% hint style="info" %}
A version holds the App's records only. The files it references and the shape of the tables are packed as they are today. To export your App as it is now, save a version first.
{% endhint %}

### Import

**Import** at the bottom of the list takes a `.hwt` file. The bundle becomes a new version named after the file; your App does not change until you click that version and confirm the switch.

The import report says what happened:

* **Files**: restored, already here, kept unchanged where this server's copy differs, or missing.
* **Tables**: what was added to the workspace's data model. Nothing is removed and nothing is changed: where the workspace holds a field with another type, it keeps its own and the report says so.
* **Secrets to enter**: secret variables and secret inputs arrive empty, named one by one.
* **Agents not present on this server**: the agents the App addresses that this platform does not know yet.

A bundle exported by a platform older than v93 is upgraded to the current record schema while it is imported. What such an App still does the old way is a separate question: ask the assistant to check it. See [Upgrading from v92](../self-hosting/upgrading-from-v92.md).

{% hint style="info" %}
Save a version of your App before you switch to an imported one. It is your way back if the bundle is not what you expected.
{% endhint %}

## Deploy

**Deploy** makes the current build the one users get. It is the only action here that users notice.

Deploying saves a release version and asks the platform for it, the same way the assistant's `deploy_app` does. The platform checks the plan first and then replaces the App's own backend with one that runs the new build; until then the App goes on running the release before. A deployed App runs on a backend of its own, `app-backend-<appId>`, separate from the Builder's.

* Deploy is greyed out while a test runs. Stop the test first.
* An App that has open users loses its connection for the moment the backend takes. Their pages stay on screen with their last values, under a *Restoring the connection* badge, and come back by themselves. Then the Player notices the new version and reloads itself: nothing a user has typed and not sent survives that.
* **Nothing from the test run carries over.** No value you saw while testing is in the released App, so every display needs a source of its own that runs on App start, on page load or at an interval. See [Triggers and wires](../concepts/triggers-and-wires.md#reading-data-when-the-app-opens).
* **A released App does not change itself.** A flow that changes how an App is built, such as one that defines a variable, works in a test and fails in the released App.

Once the new release answers, after at most 45 seconds, the **Distribute Your App** dialog shows the App's link and its QR code. If it takes longer, a note says how far it got: the backend is starting, or the platform starts the release within about a minute. A note that the App still runs the version before asks you to stop and start it with the caret beside the version button. The version button in the top bar, `v1`, `v2`, …, opens it again whenever you need it. Before the first deploy it reads `v0` and does nothing.

<figure><img src="../.gitbook/assets/deploy-an-app.gif" alt="Deploying an App: the version counts up and the Distribute Your App dialog shows the link and its QR code"><figcaption></figcaption></figure>

### The running App

The caret next to the version button tells you how the deployed App is doing, and lets you act:

* **RUNNING**, with **Stop App**: the App is up. Stopping it takes it off the air; its users see *Under maintenance*.
* **EXITED**, with **Start App**: it is stopped. **Start App** brings it back, on the platform's current version. A platform update never interrupts an App that runs: the App takes the new version at its next start or deploy.
* **UNAVAILABLE**, **Requires Deployment**: nothing has been released yet.
* **RESTARTING**, **Problem Encountered**: the App's backend cannot stay up. Ask the [assistant](assistant.md) to read its log.

### Your plan decides

How many Apps may run at once, and whether they may run at all, is part of the account's plan. A deploy on an expired plan opens the plan dialog instead of releasing, and an expired plan starts no App, whoever asks. When the platform refuses a start, a stop or a deploy, a notice says why, naming the plan where the plan is the reason, and the action stays on offer. A refused deploy changes nothing for your users: on Free beyond its one App, or beyond the Apps your plan allows, the release before keeps serving. On Free, the plan of an installation that runs without a licence, the App shows a small *powered by Heisenware* mark, and an owner of the account finds **Get license** in the top bar: it opens an email to Heisenware asking for a licence. For an owner of the account, the dialog of an expired plan or an ended free trial leads to **Plan & Billing**, or to **Plan & License** where the plan comes from a licence; every other member reads that an owner of the account can start a plan or renew it. See [Plan and billing](../app-manager/plan-and-billing.md).
