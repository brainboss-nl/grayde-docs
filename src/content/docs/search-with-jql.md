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

## Fields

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

:::caution[Check your spelling]
Jira doesn't warn you about a misspelled Grayde field. The search returns no work items instead.
:::
