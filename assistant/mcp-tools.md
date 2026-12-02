---
description: >-
  Every tool the MCP server serves: what it changes and what needs your go
---

# MCP tools

Every tool the platform serves to an AI, generated from the code. It is a map, not a manual: you never call these tools yourself. Read it to see what an AI can and cannot do in your workspace, and to name a tool when you tell your AI client what to allow and what to ask you about first.

The [built-in assistant](README.md) works with the same tools. So does your own AI client, through the [MCP server](mcp-server.md), whether it connects by the [workspace's MCP address](../app-manager/ai-clients.md) or runs as a local MCP server. Three differences, all noted in the tables: a read-only connection is served the reading tools only, the tools that hand files over work with local paths on a local MCP server and with the workspace's shared files everywhere else, and the built-in assistant carries the platform law with it instead of reading it through `get_platform_law`.

Each tool describes itself, and that description is what the AI reads: how the platform expects the tool to be used, what it refuses, what its answer holds. It is written for the AI, so this page leaves it out and gives each tool's name, its group and what it may do. When a name does not say enough, ask your AI client for the tool's description. What no single tool can carry, the rules for building a good App, is the [platform law](README.md#what-it-builds-by).

{% hint style="info" %}
Reading live values, data, logs and screenshots is one family, and an installation can switch it off: the tools then refuse. See [what it reads](README.md#what-it-reads).
{% endhint %}

<!-- generated -->
<!-- Generated from heisenware-cloud/mcp (src/catalog.ts, built to dist/). Regenerate with scripts/reference/mcp-tools.mjs; edit outside this block only. -->

The server serves 128 tools. A read-only connection serves the 42 that only read; the others are not offered at all.

The marks:

* `write`: changes something, so a read-only connection does not offer it.
* `go`: needs your explicit go, as `confirm: true` from your own AI client or the approval card of the built-in assistant.
* `files`: hands paths on the machine the server runs on. The local MCP server does that; the workspace's MCP address serves the same tool with the workspace's shared files instead.
* `ask`: an App user gets this tool too, through [Ask](../app-manager/ask.md).

A tool without `write` only reads.

A tool whose work a rollback restores needs no go: `delete_executor`, `delete_widget` and `delete_page` do not, `delete_app` does.

## The platform

What is there to build with, and what the machines are doing.

| Tool | Marks |
| --- | --- |
| `get_platform_law` | `ask` |
| `get_deployment_info` |  |
| `list_capabilities` |  |
| `describe_class` |  |
| `get_connector_guide` |  |
| `list_agents` | `ask` |
| `get_agent` | `ask` |
| `get_agent_log` | `ask` |
| `list_containers` | `ask` |
| `get_container_log` | `ask` |

## Agents you build

A native agent is compiled for one machine and installed there. These tools say what can go into one, build it, and hand over the installer.

| Tool | Marks |
| --- | --- |
| `list_buildable` |  |
| `list_builds` |  |
| `get_build_requirements` |  |
| `build_agent` | `write` `go` |
| `get_installer` | `write` |

## Apps, versions and releases

An App as a whole: what it is, what it was, and what its users run.

| Tool | Marks |
| --- | --- |
| `list_apps` | `ask` |
| `create_app` | `write` |
| `set_app_identity` | `write` |
| `describe_app` | `ask` |
| `check_migration` |  |
| `checkpoint` | `write` |
| `list_checkpoints` |  |
| `rollback` | `write` |
| `export_app` | `write` `files` |
| `import_app` | `write` `files` |
| `list_app_texts` |  |
| `translate_app` | `write` |
| `deploy_app` | `write` `go` |
| `delete_app` | `write` `go` |

## The flow

Executors on the Flowboard, their addresses, their triggers and the wires between them.

| Tool | Marks |
| --- | --- |
| `create_executor` | `write` |
| `get_executor` |  |
| `delete_executor` | `write` |
| `set_address` | `write` |
| `set_dynamic_address` | `write` |
| `set_loop` | `write` |
| `set_input_default` | `write` |
| `add_trigger_source` | `write` |
| `connect` | `write` |
| `disconnect` | `write` |
| `connect_trigger` | `write` |
| `disconnect_trigger` | `write` |
| `add_extension` | `write` |
| `update_extension` | `write` |
| `delete_extension` | `write` |
| `set_comment` | `write` |
| `create_section` | `write` |
| `update_section` | `write` |
| `delete_section` | `write` |
| `create_annotation` | `write` |
| `update_annotation` | `write` |
| `delete_annotation` | `write` |
| `create_subflow` | `write` |
| `call_subflow` | `write` |
| `set_subflow_timeout` | `write` |

## Variables, endpoints and events

An App's own values, the doors other callers use, and backend subscriptions.

| Tool | Marks |
| --- | --- |
| `define_variable` | `write` |
| `update_variable` | `write` |
| `delete_variable` | `write` |
| `define_endpoint` | `write` |
| `update_endpoint` | `write` |
| `delete_endpoint` | `write` |
| `get_app_contract` | `ask` |
| `trigger_endpoint` | `write` `ask` |
| `tap_event` | `write` |
| `stop_listening` | `write` |
| `list_registrations` |  |
| `end_registration` | `write` `go` |

## Pages and widgets

What users see: pages, the widgets on them, and the links that carry values.

| Tool | Marks |
| --- | --- |
| `add_page` | `write` |
| `update_page` | `write` |
| `delete_page` | `write` |
| `reorder_pages` | `write` |
| `move_page` | `write` |
| `pin_page_props` | `write` |
| `unpin_page_props` | `write` |
| `list_widget_types` | `ask` |
| `get_widget_manifest` | `ask` |
| `create_widget` | `write` |
| `copy_widget` | `write` |
| `delete_widget` | `write` |
| `get_widget_props` |  |
| `set_widget_props` | `write` |
| `set_widget_geometry` | `write` |
| `restack_widget` | `write` |
| `pin_widget_props` | `write` |
| `unpin_widget_props` | `write` |
| `group_widgets` | `write` |
| `ungroup_widgets` | `write` |
| `set_group_bindings` | `write` |
| `set_widget_value_scope` | `write` |
| `link_widget` | `write` |
| `unlink_widget` | `write` |
| `link_page` | `write` |
| `unlink_page` | `write` |
| `link_action` | `write` |
| `unlink_action` | `write` |

## Navigation and theme

The App's menu and its look, and the brand a public website shows.

| Tool | Marks |
| --- | --- |
| `pin_navigation_props` | `write` |
| `unpin_navigation_props` | `write` |
| `get_app_theme` |  |
| `set_app_theme` | `write` |
| `read_website` |  |

## The data model

The tables of the workspace's own database.

| Tool | Marks |
| --- | --- |
| `get_data_model` |  |
| `define_table` | `write` |
| `preview_reshape` |  |
| `reshape_data_model` | `write` `go` |
| `adopt_drift` | `write` |

## Reading data

Every database and InfluxDB a flow connected, the files their rows point to, and what an analysis becomes.

| Tool | Marks |
| --- | --- |
| `list_data_sources` | `ask` |
| `describe_data_source` | `ask` |
| `query_database` | `ask` |
| `query_timeseries` | `ask` |
| `compute_table` | `ask` |
| `open_file` | `files` `ask` |
| `create_report` | `write` `ask` |
| `show_charts` | `ask` |

## Files

The workspace's shared files.

| Tool | Marks |
| --- | --- |
| `list_shared_files` |  |
| `read_shared_file` |  |
| `write_shared_file` | `write` |
| `fetch_shared_file` | `files` |
| `upload_shared_file` | `write` `files` |
| `move_shared_files` | `write` |

## Testing and looking

Starting the App, probing one node, and the eyes.

| Tool | Marks |
| --- | --- |
| `test_app` | `write` |
| `stop_app` | `write` |
| `invoke_executor` | `write` |
| `get_executor_status` | `ask` |
| `read_value` |  |
| `layout_lint` | `write` |
| `screenshot` | `write` `ask` |
| `use_app` | `write` |

## Talking to you

The two tools whose result is not a change but a message.

| Tool | Marks |
| --- | --- |
| `show_user` |  |
| `report_platform_issue` |  |

## The Ask surface

An App user who asks in the App, or from their own AI client, is served 22 of these tools: the reading ones as they are, and a few in a form of their own, for one App and its data. [Ask](../app-manager/ask.md) says what that reach is.

| Tool | At the user seat |
| --- | --- |
| `get_platform_law` | A form of its own. |
| `list_agents` | The same tool. |
| `get_agent` | A form of its own. |
| `get_agent_log` | The same tool. |
| `list_containers` | The same tool. |
| `get_container_log` | The same tool. |
| `list_data_sources` | The same tool. |
| `describe_data_source` | The same tool. |
| `query_database` | The same tool. |
| `query_timeseries` | The same tool. |
| `open_file` | The same tool. |
| `compute_table` | The same tool. |
| `create_report` | The same tool. |
| `show_charts` | The same tool. |
| `describe_app` | A form of its own. |
| `list_widget_types` | A form of its own. |
| `get_widget_manifest` | A form of its own. |
| `trigger_endpoint` | A form of its own. Asks the user first. |
| `get_app_contract` | A form of its own. |
| `get_executor_status` | A form of its own. |
| `screenshot` | A form of its own. |
| `list_apps` | A form of its own. |

<!-- /generated -->
