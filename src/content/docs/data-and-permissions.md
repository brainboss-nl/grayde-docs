---
title: Data and permissions
description: Where Grayde stores its data and which Jira permissions it uses.
---

Grayde runs on [Atlassian Forge](https://developer.atlassian.com/platform/forge/), the app platform hosted by Atlassian. Grayde has no servers or databases of its own and doesn't send your Jira data to external services.

## What Grayde stores

| Data | Where |
|---|---|
| Score and result per standard | On the work item in Jira |
| Number of child work items per status category | On the parent work item in Jira |
| Final assessment of resolved work items | Forge storage, hosted by Atlassian |
| Quality standards | Forge storage, hosted by Atlassian |
| Daily statistics | Forge storage, hosted by Atlassian |

## Permissions

| Permission | Why Grayde needs it |
|---|---|
| `read:jira-work` | Read work items, fields, and spaces to assess them |
| `write:jira-work` | Store the result on the work item |
| `write:app-data:jira` | Maintain the custom fields of earlier versions |
| `read:jira-user` | Check whether someone is allowed to manage global standards |
| `storage:app` | Store quality standards, final assessments, and statistics |

## Who can do what

- **Jira administrators** manage global standards.
- **Space administrators** manage the standards of their own space.
- **Everyone who can see a work item** can see its Grayde panel.
