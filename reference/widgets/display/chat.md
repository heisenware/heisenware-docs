---
description: >-
  Displays a conversation of user and bot messages, with bold text and expandable source citations; an optional input line sends the message a user writes
---

# Chat

<figure><img src="../../../.gitbook/assets/widget-chat.png" alt="Chat with two questions about line 2 and the answers of a bot, each answer with a source document icon" width="688"><figcaption></figcaption></figure>

A chat shows a conversation between users and a bot, oldest message first. A message is shown as written: text between two pairs of asterisks (`**like this**`) is bold, a line break starts a new line, and anything else, HTML included, shows as the text it is. Each answer can list its sources, such as the page of a manual it was taken from. Your logic delivers the conversation, for example from an AI model that answers questions from your shift logs and work instructions, and can clear it again.

**Writing messages.** Switch on **Allow sending** and an input line appears below the messages. What a user sends goes to your logic (`onSend`); the chat shows it only once your logic delivers it with the conversation. Deliver it at once and the answer when it is there, and link `disabled` to hold the next message back until then.

**Good for:** assistants that answer from plant documents, support and help desks, message histories.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/chat. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The conversation to display, oldest first.

<details>

<summary>Example</summary>

```json
[
  {
    "role": "user",
    "content": "How do I reset the filter?"
  },
  {
    "role": "bot",
    "content": "Open **Settings** and press *Reset*.",
    "sources": [
      {
        "name": "manual.pdf",
        "pageNumber": 12,
        "lineFrom": 3,
        "lineTo": 9
      }
    ]
  }
]
```

</details>

**`clear`** (from an output, `boolean`): Truthy values clear the conversation.

<details>

<summary>Example</summary>

```json
true
```

</details>

**`disabled`** (from an output, `boolean`): Truthy disables the input line and its send button, falsy enables them; what the user has written stays. A value that is true while an answer is on its way keeps the next message back until then.

<details>

<summary>Example</summary>

```json
true
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onSend`** (into an input, `string`): Writes the text of a message when the user sends it from the input line (setting `allowSending`), by the send button or Enter; on a touch screen by the button only. The chat does not add the message to the conversation: the conversation is what `data` delivers. The flow that takes the message delivers the new conversation on `data`: with this message at once, and again with the answer.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs.

<details>

<summary>Look &amp; feel</summary>

* **Allow sending**: Lets users write a message in an input line below the messages; sending emits onSend with its text. The chat shows the message once data delivers it.

</details>

<!-- /generated -->
