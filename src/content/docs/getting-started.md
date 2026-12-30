---
title: Getting started
description: Set up Grayde and see your first Grayde scores.
---

Grayde checks your work items against rules you choose, called **quality standards**. The result is a **Grayde score** from 0% to 100% on every assessed work item.

## Before you start

- Grayde is installed on your Jira Cloud site with an active license.
- You are a Jira administrator, for standards that apply to the whole site, or a space administrator, for standards in your own space.

## 1. Create your first quality standard

1. Open **Grayde** from the apps menu in Jira and go to **Global quality standards**. Space administrators open **Grayde** in the settings of their space instead.
2. Open the **Templates** tab and select **Use template** on a standard that fits your way of working.
3. Check the JQL condition and select **Validate query** to see how many work items meet it.
4. Select **Create**.

Grayde now assesses the open work items the standard can apply to. This runs in the background and takes longer on large sites.

## 2. Look at a work item

Open a work item and find the **Grayde** panel. It shows the Grayde score and which standards the work item meets. See [Grayde score](../grayde-score/).

## 3. Follow the trend

Grayde collects statistics once a day, so the first figures appear a day after you start. Then add the [dashboard gadget](../statistics/#dashboard-gadget) to a dashboard your team already uses.

:::tip[Start small]
Begin with three to five standards that your teams agree on. A few standards that people act on are worth more than a long list they ignore.
:::
