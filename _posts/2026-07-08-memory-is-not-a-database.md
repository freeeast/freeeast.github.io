---
layout: post
title: Memory Is Not a Database
date: 2026-07-08 10:00:00 +0800
description: Why long-horizon agents need memory policies, not only larger context windows.
tags: generative-agents
categories: research-notes
---

It is tempting to describe an agent's memory as a database: observations go in, a query retrieves relevant entries, and the model continues reasoning. That description is useful for implementation, but incomplete as a research model.

A database optimizes storage and access. An agent's memory must also decide what experience means, how it changes future behavior, and when older interpretations should be revised. Those choices make memory a policy rather than a passive container.

## Three timescales

For long-horizon agents, I find it useful to separate at least three timescales:

1. **Working context** holds the immediate state needed for the current action.
2. **Episodic memory** records events, participants, time, place, and causal links.
3. **Consolidated knowledge** summarizes patterns that should survive beyond a single episode.

Collapsing these layers into one vector store creates predictable failure modes. Recent but unimportant details dominate retrieval; repeated events crowd out rare but consequential ones; and summaries become detached from the evidence that produced them.

## Retrieval changes the agent

Retrieval is not only a search problem. Each retrieved memory changes the model's interpretation of the present, which changes the next action, which generates new experience. A useful evaluation therefore cannot stop at retrieval precision. It should ask whether the selected memory improves behavioral coherence over time.

This suggests evaluating memory systems with questions such as:

- Does the agent preserve commitments across interruptions?
- Can it distinguish a one-off event from a stable preference?
- Does new evidence correct an outdated belief?
- Can another researcher trace a decision back to the memories that shaped it?

The engineering interface may still look like a database. The research object is a continuously updated model of experience.
