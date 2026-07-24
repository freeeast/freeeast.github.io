---
layout: page
title: Deterministic World
description: A long-horizon environment for memory, planning, and social interaction in autonomous agents.
importance: 1
category: research
related_publications: false
---

**Role:** Researcher · **AIoT Lab, CUHK** · **November 2025–present**  
**Supervisor:** Dr. Di Duan · **Status:** Manuscript under review

Deterministic World is a tick-based simulation environment for studying how autonomous agents maintain coherent behavior across long horizons. The system connects a Unity world to a FastAPI service and treats perception, memory, retrieval, planning, dialogue, reflection, and action as explicit parts of an agent loop.

## Research questions

- How should an agent divide a full day into executable plans without losing long-term intent?
- Which memories should be retained, retrieved, or consolidated as experience accumulates?
- When should the agent replan globally, and when is a local repair sufficient?
- How can several agents interact socially while maintaining consistent individual histories?

## System design

The environment uses a 1,440-minute daily constraint and a rolling 180-minute planning window. Plans are decomposed into actions, monitored during execution, and revised when world state or social interaction makes the original plan invalid. Memory combines short-term working context, an episodic graph, and dense retrieval; movement is grounded through Unity NavMesh.

The current prototype supports three agents over three simulated hours, representing more than 180 equivalent real-world hours of interaction. The repository will be released after the review process.
