---
title: Quality standards
description: Create, test, change, and remove the quality standards that Grayde assesses.
---

A quality standard is a rule, written in [JQL](https://support.atlassian.com/jira-software-cloud/docs/use-advanced-search-with-jira-query-language-jql/), that a work item should meet. For example: every story has a parent epic.

## Global and space standards

| Level | Applies to | Managed by | Where |
|---|---|---|---|
| Global | All spaces | Jira administrators | **Grayde** in the apps menu, under **Global quality standards** |
| Space | One space | Administrators of that space | **Grayde** in the space settings |

A work item is assessed against both. Space administrators can see the global standards in their space settings, but can't change them there.

## Create a standard

Select **Create new quality standard**, or start from the **Templates** tab, and fill in the form.

| Field | What to enter |
|---|---|
| Quality standard name | The name people see in the Grayde panel. Describe the desired situation, such as "Story has a parent epic". |
| JQL condition | What a work item must match to meet the standard. |
| This quality standard only applies to | Optional JQL that limits which work items are assessed. Leave it empty to include all work items. |
| Link to documentation | Optional link to your own explanation. It appears next to the standard in the panel. |

Select **Validate query** to test the JQL. Grayde shows how many work items match and links to them in Jira.

### Example

To check that epics in progress have an assignee:

- **JQL condition:** `assignee IS NOT EMPTY`
- **This quality standard only applies to:** `type = Epic AND statusCategory = "In Progress"`

Epics that are not in progress, and all other work items, are left out. They don't gain or lose points.

:::tip[Using OR]
Put conditions with `OR` in parentheses, such as `(assignee IS NOT EMPTY OR labels = unassigned-ok)`. In a space, the test adds the space to your query, and without parentheses the count would include other spaces.
:::

## Templates

| Template | Condition | Applies to |
|---|---|---|
| Story must have a Parent Epic | `parent != EMPTY` | `type in (Story, Bug, Task)` |
| Items in Sprint must have a Story Point estimate | `'Story Points' IS NOT EMPTY` | `Sprint IS NOT EMPTY` |
| Epics must be assigned | `assignee != EMPTY` | `type = Epic` |
| Epics in progress must have a parent | `'Parent Link' != EMPTY` | `type = Epic AND statusCategory = 'In Progress'` |
| Open Epics must be regularly updated | `updated > -90d` | `type = Epic AND statusCategory = 'In Progress'` |

Field names and work types differ per site. Test a template before you create the standard, and adjust it where needed.

:::note[Standards that depend on time]
Grayde assesses a work item when it changes, not when time passes. A standard such as `updated > -90d` keeps its last result until the work item or a standard changes.
:::

## Change, disable, or delete a standard

- **Edit:** choose **Edit** under **Actions**. A new condition or a new limit on where it applies leads to a new assessment. A new name or link does not.
- **Disable:** switch off **Enabled**. The standard no longer counts, and you can switch it back on.
- **Delete:** choose **Delete** under **Actions**. You can't undo this.

After a change, Grayde reassesses the affected open work items in the background. Large sites are processed in batches and can take several hours. Resolved work items keep their final assessment.
