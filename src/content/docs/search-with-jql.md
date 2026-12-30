---
title: Search with JQL
description: Use Grayde scores in Jira filters, boards, and dashboards.
---

You can use Grayde data in every place that accepts JQL, such as filters, boards, and dashboards.

## Examples

Open work items with a score below 50%:

```txt
resolution IS EMPTY AND graydeScore < 50
```

Work items in one space that don't meet at least one standard, lowest score first:

```txt
project = ABC AND graydeFails > 0 ORDER BY graydeScore ASC
```

Work items in the current sprint that meet every standard:

```txt
sprint IN openSprints() AND graydeScore = 100
```

Epics without child work items:

```txt
type = Epic AND graydeChildItems = 0
```

## Score fields

| Field | Meaning |
|---|---|
| `graydeScore` | Grayde score, from 0 to 100 |
| `graydeScoreGlobal` | Score on global standards only |
| `graydeScoreProject` | Score on space standards only |
| `graydePasses` | Number of standards met |
| `graydePassesGlobal` | Number of global standards met |
| `graydePassesProject` | Number of space standards met |
| `graydeFails` | Number of standards not met |
| `graydeFailsGlobal` | Number of global standards not met |
| `graydeFailsProject` | Number of space standards not met |
| `graydeValidationDate` | Date of the last assessment |

:::note[A score of 0 on one level]
When only global standards apply to a work item, `graydeScoreProject` is 0, and the other way around. Use `graydeFailsProject > 0` to find work items that don't meet a space standard.
:::

## Child work item fields

| Field | Meaning |
|---|---|
| `graydeChildItems` | Number of child work items |
| `graydeChildItemsToDo` | Number of child work items in the status category To Do |
| `graydeChildItemsInProgress` | Number of child work items in the status category In Progress |
| `graydeChildItemsDone` | Number of child work items in the status category Done |

Grayde counts direct child work items only, up to 1,000 per parent.

You can also use these fields in a [quality standard](../quality-standards/). For example, to check that epics in progress have child work items:

- **JQL condition:** `graydeChildItems > 0`
- **This quality standard only applies to:** `type = Epic AND statusCategory = "In Progress"`

Grayde reassesses an open parent when its counts change.

:::note[Work items without counts]
When no enabled quality standard uses these fields, Grayde counts the child work items of a parent only after one of them changes. Until then, a search on these fields doesn't find that parent. With such a standard, Grayde adds missing counts when it assesses the work item.
:::

## Good to know

:::caution[Check your spelling]
Jira doesn't warn you about a misspelled Grayde field. The search returns no work items instead.
:::
