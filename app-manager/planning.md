---
description: >-
  The assistant in the App Manager: your first App, plans for several Apps, and
  what the workspace knows.
---

# The Assistant page

<figure><img src="../.gitbook/assets/manager-assistant.png" alt="The Assistant page in a workspace without an App: the question what to build first with four answers to click, the company's logo and colors as its website shows them, the message box, and the project knowledge at the right"><figcaption></figcaption></figure>

**Assistant**, in the App Manager's menu, is the [assistant](../assistant/README.md) with no App open and your whole workspace in view. A new account gets its first App here. After that it is where you plan: which Apps a case needs, before any of them is built.

It builds no content. Executors, widgets and wiring are made in the [App Builder](../app-builder/README.md), where you watch it happen.

{% hint style="info" %}
The page is there where the installation runs the assistant. The Heisenware cloud does. Your own server does once you give it an AI key ([Install](../self-hosting/install.md#the-env-file)); without one there is no assistant, and you work through [your own AI client](ai-clients.md) instead.
{% endhint %}

## Your first App

In the Heisenware cloud, a workspace without an App opens this page with one conversation, and it ends in your first App.

{% stepper %}
{% step %}
### Say what you want

The assistant asks what you two shall build. Click an answer or write your own, and hand over what you have: a list, a photo, a form on paper. If you signed up with your company's address, it has read your company's website, and your App wears its logo and colors.
{% endstep %}

{% step %}
### Answer its questions

One at a time: who uses the App, what it shows, where the data comes from. Then it proposes an App.
{% endstep %}

{% step %}
### Open the App Builder

On your go it creates the App and hands you the link. In the App Builder the build starts by itself, in three stages: the data, the pages, and what users do.
{% endstep %}
{% endstepper %}

The first App is on the house: up to a limit, building it costs none of your credits. **Not now** leaves it for later. Once the workspace holds an App, the page is for planning.

## Plan several Apps

{% stepper %}
{% step %}
### Bring the documents

Requirements, a data sample, a logo, a sentence about the shift that keeps going wrong: upload them to **Project knowledge**, or hand them over with your message. The assistant writes what it understood into the project notes: the requirements, the decisions, the shape of the data.
{% endstep %}

{% step %}
### Answer what a plan cannot invent

It asks, and the answers belong to you:

* each App's **name** and its one-sentence role;
* the **corporate design**: the look, the accent color, backgrounds, radius, font, a logo if there is one;
* the **devices** each App runs on. They become its screens: a kiosk terminal or an HMI panel at a machine, a desktop dashboard, a phone in a pocket, a tablet carried around.
* the **language** the Apps speak;
* the **navigation** that fits the device.
{% endstep %}

{% step %}
### Say go

The assistant creates the Apps, empty: each with its name, description, icon, screens, language, navigation and theme, and nothing inside. It writes their ids and roles into the project notes and hands you a link into each App's Builder.
{% endstep %}

{% step %}
### Build in the Builder

Open an App and build it there, with the assistant beside you. It reads the project notes when you agree, so it starts knowing what was decided here.
{% endstep %}
{% endstepper %}

## The conversation

Hand over files with the paperclip, or drop or paste them into the conversation. The phone button brings [photos from your phone](../app-builder/assistant.md#photos-from-your-phone).

Three kinds of card come up:

* **Approval required**: before anything that changes something, a card names what and offers **Approve** or **Reject**. Nothing happens until you click one.
* **Platform issue**: the assistant suspects a defect in the platform. The card shows the whole report it would send. **Inform Heisenware** files it and shows you the link; the tick **Include this conversation (credentials redacted)** decides whether the conversation rides along, and **Dismiss** folds the card and sends nothing. On a self-hosted installation nothing is sent home: the button copies the report for you to mail.
* **Notes**: where the assistant would point at something on a canvas in the Builder, here it writes a note instead.

The assistant's steps fold as in the Builder, see [It works in the open](../app-builder/assistant.md#it-works-in-the-open). **Stop** ends a run; what was done is kept.

At the message box you choose [where the AI runs](../assistant/README.md#where-the-ai-runs) and [how hard it thinks](../assistant/README.md#how-hard-it-thinks), and see the credits left.

**Start over**, the round arrow at the top, forgets this conversation and begins a new one, after asking you. What was built and every project note stay. A conversation belongs to you and the workspace you are in: other members do not read it, and it survives closing the tab.

## Project knowledge

Beside the conversation stands **Project knowledge**, in two groups:

* **Project notes**: what the assistant distilled, as Markdown files in the workspace's `project/` folder. They are the handover to every Builder session.
* **Uploads**: the files you brought.

Both are shared with your whole team, unlike the conversations. Drop files anywhere on the rail or use **Upload**. On each file: the paperclip hands it to the next question, the arrow downloads it, and the trash deletes it for everyone. Clicking a Markdown, text, image or PDF file opens it for reading.

Project notes and the files you hand the assistant open to members only. A file an App uses also opens to whoever may open your Apps.

## What it costs

The assistant spends the account's credits, here as in the App Builder; only your first App is on the house. **Plan & Billing** shows [what was spent and by whom](plan-and-billing.md#ai-usage-and-credits). Your own AI through the [MCP server](ai-clients.md) spends none.
