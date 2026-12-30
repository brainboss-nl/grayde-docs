---
title: Grayde score
description: How the Grayde score is calculated and how to read the Grayde panel on a work item.
---

The Grayde score is the percentage of applicable quality standards that a work item meets.

> Grayde score = standards met ÷ standards that apply × 100, rounded to a whole number

A work item that meets 3 of the 4 standards that apply scores 75%. Every standard has the same weight, global or space. When no standard applies, the score is 100%.

## The Grayde panel

Open a work item to see the panel.

- **Score bar:** the Grayde score. Hover over it to see how many standards are met.
- **Fails:** the standards the work item doesn't meet yet. Shown by default.
- **Passes:** the standards it meets. Select the button to show them.
- **Global:** this label marks a standard that applies to the whole site.
- **Information icon:** opens the explanation your administrator linked to the standard.
- **Last assessment:** when Grayde last assessed the work item.

| Score | Bar color |
|---|---|
| Above 90% | Dark green |
| 75% to 90% | Light green |
| 50% to 74% | Orange |
| 25% to 49% | Light red |
| Below 25% | Dark red |

## When the score is updated

- **You create, change, or assign a work item:** Grayde assesses it shortly afterward.
- **A quality standard changes:** Grayde reassesses the affected open work items in the background.
- **The number of child work items changes:** Grayde reassesses the open parent if a quality standard uses [these counts](../search-with-jql/#child-work-item-fields).
- **You resolve a work item:** Grayde does one final assessment. The score then stays as it is.
- **You reopen a work item:** normal assessments resume.

## "Not verified"

Grayde signs every score it stores. If a score was changed by something other than Grayde, the panel shows **Not verified**. Grayde then recalculates the score, or restores the final assessment of a resolved work item. You don't need to do anything.
