# AI clients

<figure><img src="../.gitbook/assets/manager-ai-clients.png" alt="The AI clients screen: the workspace's MCP address, the clients to pick from by their logo, and the table of connections underneath"><figcaption></figcaption></figure>

Connect your own AI to a workspace: Claude, ChatGPT, Microsoft Copilot, Gemini, Le Chat or any client that speaks the [Model Context Protocol](https://modelcontextprotocol.io). It gets the same tools the [assistant](../assistant/mcp-server.md) uses, creating Apps, wiring executors, placing widgets, verifying the result, and works in the workspace **as you, with your rights**, until you disconnect it. You spend your own AI subscription; nothing runs through Heisenware's models.

Nothing is installed: your AI client reaches the workspace at its **MCP address** and you sign in with your App Manager login. This holds for a client on your own computer too, such as Claude Code or Claude Desktop.

The invited users of an App connect their AI client by the App's own address instead, with a reach of its own: see [Ask](ask.md).

## The MCP address

Open **MCP** in the App Manager's menu. The first card shows the workspace's MCP address:

```
https://<your platform host>/<account>.<workspace>/mcp
```

For example `https://acme.heisenware.cloud/acme.default/mcp`. Every AI client takes this one address; it finds the sign-in by itself.

Opened in a browser, the address answers `405 Method not allowed`. That is expected: the server is stateless, takes every call as a POST request and has nothing to push, so it offers nothing to a browser's GET.

On an on-premise installation the card also says that the installation runs on a self-signed TLS certificate, which AI clients refuse until they trust it, and offers it: **Download the certificate** saves it as `heisenware.crt`. How a computer trusts it: [Trust the certificate](../self-hosting/install.md#trust-the-certificate).

## Connect your AI client

The card below lists the vendors by their logo: Anthropic, OpenAI, Microsoft, Google, Mistral Le Chat, and Other for any client. A vendor with several products shows each as a tab with the product's own mark. Pick the vendor, then your product, and the card gives the numbered steps in that product's own words, with the address, or the line to paste, right in the step that takes it. In short:

| Vendor | Product | Where the address goes |
| --- | --- | --- |
| **Anthropic** | **claude.ai** | In the sidebar **Customize**, then **Connectors**. **+ Add**, then **Add custom connector**, give it a name and paste the address. **Add**, then **Connect**. |
| | **Claude Desktop** | The same steps as claude.ai. Its connector calls from Anthropic's cloud, as on claude.ai, not from your computer. |
| | **Claude Code** | `claude mcp add --transport http heisenware <MCP address>` in a terminal. Then start Claude Code (restart it if it was open), type `/mcp` and choose **Authenticate**. On an on-premise installation it first needs the certificate, see [below](#claude-code-on-premise). |
| **OpenAI** | **ChatGPT** (on the web) | Plugins, **+**, **Add custom MCP server**; the address as the server URL, authentication **OAuth**. Create it as a plugin and install it. In a ChatGPT workspace an admin or owner may have to add it. |
| | **Codex** | Two lines in a terminal: `codex mcp add heisenware --url <MCP address>`, then `codex mcp login heisenware`. Sign in when your browser opens; `/mcp` in Codex then shows the server. The Codex IDE extension and the desktop app use the same servers, so it is there in all of them. |
| **Microsoft** | **Copilot Studio** | In your agent: Tools, Add a tool, New tool, **Model Context Protocol**; authentication **OAuth 2.0** with **Dynamic discovery**. Nothing to set up in Heisenware. To use the agent in Microsoft 365 Copilot, publish it from Copilot Studio (Channels, Teams and Microsoft 365 Copilot). |
| | **Microsoft 365 Copilot** | Set up once for your whole organization, see [below](#microsoft-365-copilot). |
| | **GitHub Copilot** (in VS Code) | `.vscode/mcp.json` in your project, or your user settings: `{ "servers": { "heisenware": { "type": "http", "url": "<MCP address>" } } }`. Start the server and sign in. |
| **Google** | **Gemini** (on the web) | **Settings**, then **Connected Apps**. Under Custom apps, **Add a custom app**, paste the address, **Next**. Google offers custom apps to adults in the US with Keep Activity on; once added, the app is in Gemini on the phone too. |
| | **Antigravity** (the IDE or the CLI) | `~/.gemini/config/mcp_config.json`: `{ "mcpServers": { "heisenware": { "serverUrl": "<MCP address>" } } }`. In Antigravity, **Customizations**, then **MCP Servers**, and sign in: choose **Build apps** or **Only look**, then **Allow**, and paste the authentication code your browser shows back into Antigravity. |
| **Mistral Le Chat** | | An administrator of your Le Chat organization opens Connectors and adds a custom connector (an MCP server): the address, authentication **OAuth 2.1**. Everyone then signs in with their own account. |
| **Other** | | Any MCP client that connects by an address (streamable HTTP): paste the address and sign in when asked. |

A client that cannot sign in at all, a script or an automation tool, cannot connect yet.

On an on-premise installation that is not published, the card leaves out the products their vendor's cloud calls, and Claude Desktop connects through mcp-remote on your computer instead: see [Claude Desktop inside your network](#claude-desktop-inside-your-network).

{% hint style="info" %}
#### The server is named after its workspace

Every line the page hands you registers the server under the name of the workspace: `heisenware` for the `default` workspace, `heisenware-<workspace>` for any other. Your client puts that name in front of every tool (`mcp__heisenware__describe_app`) and every prompt, so two workspaces can live in one client without colliding.
{% endhint %}

{% hint style="warning" %}
#### Your AI plan decides

The AI vendors offer custom MCP servers on some plans only, and they change this often. As of November 2026: Claude's free plan allows one custom connector; ChatGPT's free plans offer no custom MCP server, its Business, Enterprise and Edu plans do. Check your vendor's current terms.
{% endhint %}

### Claude Code on-premise

An on-premise installation serves the self-signed TLS certificate its installer made, and Claude Code refuses it: the server shows as failed. The Claude Code steps on such an installation say so before step 2. Start Claude Code with the certificate trusted:

```bash
NODE_EXTRA_CA_CERTS=/opt/heisenware/certs/heisenware-fullchain.pem claude
```

To keep it, add `export NODE_EXTRA_CA_CERTS=/opt/heisenware/certs/heisenware-fullchain.pem` to your shell profile. The file is `certs/heisenware-fullchain.pem` in the installation's folder: `/opt/heisenware` on Linux and WSL, `/Users/Shared/heisenware` on a Mac, where the path changes accordingly. On another computer, use a copy: **Download the certificate** under the MCP address saves it as `heisenware.crt`, and its path takes the place of the one above. With a certificate of your own from a publicly trusted authority ([Certificates](../self-hosting/install.md#certificates)), Claude Code needs none of this.

### Other clients on-premise

Codex, GitHub Copilot in VS Code, Antigravity and most other clients take the certificates your computer trusts. On an installation with its own self-signed certificate, their steps start with one more: **Download the certificate** under the MCP address, then, in the folder you saved `heisenware.crt` to, put it among your computer's trusted certificates:

* on a Mac: `sudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain heisenware.crt`
* on Windows: `certutil -user -addstore Root heisenware.crt`
* on Debian or Ubuntu: `sudo cp heisenware.crt /usr/local/share/ca-certificates/ && sudo update-ca-certificates`

Then restart the client. Leave Codex's `CODEX_CA_CERTIFICATE` and `SSL_CERT_FILE` unset: with them, Codex refuses this certificate. A client built on Node.js takes `NODE_EXTRA_CA_CERTS` with the file's path instead, as Claude Code does.

## Sign in and allow

The first time your AI client needs the workspace, your browser opens Heisenware's own page: it names the AI client, the workspace, your login and where the browser returns afterwards. You choose what it may do:

* **Build apps**: everything you can do in this workspace: create and change Apps, run them, read their data.
* **Only look**: read how Apps are built and what runs, never what they hold: no data, no logs, no screenshots. It changes nothing; the platform's broker refuses every call that would.

The choice is yours, not your role's: every member who reaches the workspace may pick either. **Allow** connects the client; **Cancel** sends it back empty-handed.

## Tool approval in your AI client

Your AI client may ask you before every tool call. That is the client's own safeguard, not Heisenware's, and the platform cannot switch it off:

* **Claude** asks until you choose **Always allow**, on the question itself or for every tool at once in the connector's settings (Always allow, Needs approval or Blocked, per tool or per group). Owners of Claude Team and Enterprise organizations can set defaults.
* **ChatGPT** asks before every change it makes in the workspace.

The tools tell your client which of them only read and which cannot be undone, so the clients group them accordingly. A sensible setting: allow everything without asking, except `build_agent`, `delete_app`, `deploy_app`, `end_registration` and `reshape_data_model`. Those five also need an explicit `confirm: true` on Heisenware's side, which your AI client has to ask you for.

## Connected AI clients

The table at the bottom of the page lists the connections: the AI client and where it returns after a sign-in, its access (**Full access**, **Read-only access**, or _Ask in app_ for an [Ask](ask.md) connection of an App user), when it was connected and when it was last used. You see your own connections; owners of the workspace see every member's, with the login beside each. **Refresh** reads the list again.

**Disconnect** ends a connection at once: the next call of that client is refused, and it can connect again only after someone signs in and allows it anew. A connection nobody has used for 90 days is dropped the next time the member's access changes, and a member holds at most 20 at a time: the least recently used goes first.

### App sign-ins

An App that asks its users to sign in does not open for an AI client by itself: the client builds as you, and you are no user of the App. A connection with full access has **App sign-ins** on its row, with the number of sign-ins it holds. The dialog takes an **App** and the user it **Signs in as**, and **Add** grants it: from then on the AI client opens the App's released version as that user, and what it renders, clicks and reads there is that user's. A kiosk login names its device.

No password is needed and none is kept: the platform hands the user's short session to the client each time it opens the App, so removing a sign-in closes the App to it at once. The connection's member and the owners of the workspace grant and remove them. A sign-in whose App no longer asks for one, or whose user is no user of the App any more, is marked so. A read-only connection has no App sign-ins.

## Files

The workspace has no access to the files on your computer, nor to your AI client's. Files travel through the workspace's shared files instead:

* `export_app` keeps the bundle in the workspace; `import_app` takes that bundle, or a `.hwt` file uploaded to the workspace.
* `fetch_shared_file` hands a file from the shared files to the client: a picture as a picture, a PDF as its text, or one page of it as a picture for a scan or a drawing, an Excel (XLSX) or Word (DOCX) file and a text file as their text. Other formats cannot travel to it.
* `open_file` does the same for a file a table row points to ([Files in a table](../reference/functions/storage/relational-database.md#files-in-a-table)).
* `upload_shared_file` brings a file into `uploads/` or `project/` of the shared files, in one of three ways:
  * from a public https address. Addresses in a private network are refused.
  * as the file's content in the call, up to 15 MB. Your client writes out every byte, so this suits small files only.
  * by an upload address: the client sends the file there itself, and the file never passes through the AI model. An address takes one file, once, within 15 minutes. This is the way for a client that runs commands on your computer, such as a coding assistant in your terminal.

A file none of these reaches, such as an attachment in a chat in your browser, you upload in the Builder's [Files explorer](../app-builder/explorers/files.md) and tell your AI client its name.

## The platform law

Building a good App follows rules no single tool can carry. A connected AI client gets them as the **platform law**, in sections: the tool `get_platform_law` answers its front page and each section, and the server tells every client to read the front page before its first build action. A tool that builds does not run before the client has read the sections it builds on. It names them, the client reads them and calls the tool again, so the first call of such a tool is refused once: that is the law arriving, not an error. More on [the platform law](../assistant/mcp-server.md#the-platform-law-comes-first).

## Reach from outside (on-premise)

Many AI clients are called from their vendor's cloud. A Heisenware cloud account and a server installation answer on public hosts, so nothing more is needed. An **on-premise installation** inside your company network is out of their reach until you publish it:

1. Publish the platform through a door to the internet: Microsoft Entra Application Proxy, or your own reverse proxy. Publishing the path `/<account>.<workspace>/mcp` is enough; you may let through only your AI provider's servers.
2. Enter the public address the door gives you under **Reach from outside**, at the bottom of the AI clients page (owners of the account).

The page then shows the published MCP address beside the inside one, and hands the published one to every client that calls from a cloud. Signing in stays inside your network: the browser that opens the consent page is yours.

Until the installation is published, the **Connect your AI client** card offers only what reaches it from where it runs: Claude Desktop and Claude Code, Codex, GitHub Copilot, Antigravity and Other. claude.ai, ChatGPT, Copilot Studio, Microsoft 365 Copilot, Gemini and Le Chat are called from their vendor's cloud, which cannot reach the installation, so they are not offered; the card says they show once the installation is published. A vendor left with fewer products names the ones left.

Claude Desktop is offered with mcp-remote in place of its connector, since its connector too would call from Anthropic's cloud.

### Claude Desktop inside your network

[mcp-remote](https://www.npmjs.com/package/mcp-remote) is a widely used open-source helper: Claude Desktop starts it on your computer, and it speaks to the workspace's MCP address from there, sign-in included. Your computer is inside the network, so it reaches the installation where Anthropic's cloud cannot. The **Claude Desktop** tab gives the steps:

1. Open Claude Desktop's settings file: **Settings**, **Desktop app**, **Extensions**, **Manage**, then **Edit config** under Local MCP servers. Add the lines the step shows, beside what the file holds:

   ```json
   {
     "mcpServers": {
       "heisenware": {
         "command": "npx",
         "args": ["-y", "mcp-remote", "https://heisenware.plant.local/acme.default/mcp"]
       }
     }
   }
   ```

   Claude Desktop starts mcp-remote with npx, so your computer needs [Node.js](https://nodejs.org). On an installation with its own self-signed certificate the lines also carry `NODE_EXTRA_CA_CERTS`, so that mcp-remote trusts it. The path they name, `/opt/heisenware/certs/heisenware-fullchain.pem`, is the one on the installation's own machine: on your computer, name a copy instead, which **Download the certificate** under the MCP address saves as `heisenware.crt`.
2. Quit Claude Desktop completely and open it again.
3. A browser opens with this workspace: sign in, allow Claude Desktop once, and its tools are there.

The file lies in `~/Library/Application Support/Claude/claude_desktop_config.json` on a Mac and in `%APPDATA%\Claude\claude_desktop_config.json` on Windows.

## Microsoft 365 Copilot

Microsoft 365 Copilot is the one AI client that does not connect by the address alone: it does not register itself, so an admin of your Microsoft 365 registers its sign-in once, by hand, for your whole organization. Every member who builds in the workspace can set it up, best together with that admin; it takes a few minutes. On an on-premise installation it is offered once the installation is published ([Reach from outside](#reach-from-outside-on-premise)): Microsoft 365 Copilot calls from Microsoft's cloud.

Everything about it is in one place: pick **Microsoft** on the AI clients page, then the tab **Microsoft 365 Copilot**. It says where your organization stands:

* **Not set up yet**: why it needs a setup, the four steps, and **Set it up**.
* The setup isn't finished: the registration ID from Microsoft's Teams Developer Portal is still missing.
* Your organization has set up the agent: it reaches you once your Microsoft 365 admin has deployed it to you: open it among your agents in Microsoft 365 Copilot and sign in here the first time it asks. Your connection then shows under [Connected AI clients](#connected-ai-clients).

Each agent is listed with **Ready to deploy** or **Registration ID missing**. **Continue the setup** or **Open** opens its setup again. **Remove** stops the agent at once for everyone who uses it and ends their connections; in Microsoft 365, remove its registration in the Teams Developer Portal and the agent in the admin center too. **Set up another agent** starts a second one, such as a new agent after an update that changed Heisenware's tools.

### Set it up

**Set it up** asks for the agent's name in Microsoft 365 Copilot, as your users will see it, and **Create** opens the setup with its four steps.

{% stepper %}
{% step %}
#### Register the agent's sign-in

In Microsoft's [Teams Developer Portal](https://dev.teams.microsoft.com/tools/oauth-configuration), Tools, **OAuth client registration**, register a client. The setup shows every value under the portal's own field names, each with a copy button:

| Portal field | Value |
| --- | --- |
| Registration name | the agent's name and the workspace |
| Base URL | the workspace's MCP address |
| Restrict usage by org | My organization only |
| Restrict usage by app | **Any Teams app**. With an existing Teams app ID, Copilot answers every tool call with an error |
| Client ID, Client secret | issued by the workspace (the secret is hidden until you choose Show) |
| Authorization endpoint, Token endpoint, Refresh endpoint | the workspace's MCP server |
| Scope | `build` |
| Enable Proof Key for Code Exchange (PKCE) | **on**. The portal has it off: switch it on, Heisenware refuses a sign-in without it |

Save. The portal then shows an **OAuth client registration ID**.
{% endstep %}

{% step %}
#### Enter the registration ID

Paste that ID into the setup and save it.
{% endstep %}

{% step %}
#### Deploy the agent

**Download the agent package**, a zip file Heisenware builds for this agent. In the [Microsoft 365 admin center](https://admin.microsoft.com), open Agents, All agents, **Add agent**, choose the file, check the name and the icon, finish the deployment and choose the users or groups who build with Heisenware.

The agent works one to two days after its first upload; until then Copilot says the Heisenware tools aren't available. A new Microsoft 365 needs more than a day before it runs custom agents at all.

After a Heisenware update, download the package again and upload it the same way. Where the update changed Heisenware's tools, the package is a new agent: keep the old one until the new one works, then remove it.
{% endstep %}

{% step %}
#### Sign in once

Everyone chosen finds the agent among their agents in Microsoft 365 Copilot. The first time it needs Heisenware, each of them signs in on Heisenware's page and decides what it may do. Their connections show under [Connected AI clients](#connected-ai-clients), where each can be ended.

They sign in in the browser Copilot runs in: Copilot opens Heisenware's page in a window of its own, and a sign-in finished in another browser never reaches it.
{% endstep %}
{% endstepper %}
