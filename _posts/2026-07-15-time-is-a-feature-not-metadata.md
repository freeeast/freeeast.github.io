---
layout: post
title: Time Is a Feature, Not Metadata
date: 2026-07-15 10:00:00 +0800
description: Temporal structure should shape representation, retrieval, and evaluation.
tags: temporal-learning
categories: research-notes
---

Many learning pipelines preserve a timestamp but do not let time influence the representation itself. The timestamp survives as metadata while the model treats observations as an unordered collection.

That shortcut is costly whenever meaning depends on order, duration, recurrence, or change. A single post may be ambiguous; a trajectory can reveal escalation. One conversation turn may look neutral; its relationship to earlier turns can change its interpretation.

## What temporal structure contributes

Time can encode several different signals:

- **Order:** what happened before and after an event.
- **Distance:** whether two events occurred minutes or months apart.
- **Duration:** how long a state persisted.
- **Rhythm:** whether a behavior is regular, accelerating, or disrupted.
- **Recency:** how quickly older evidence should decay.

These signals should not be reduced to one positional index. The right representation depends on the task and on the mechanism that produced the data.

## Evaluation must also be temporal

Random train-test splits can leak future information into the past and exaggerate deployment performance. User-level separation helps, but it does not answer every temporal question. For systems that will make predictions as data arrive, evaluation should reproduce that direction of information flow.

In agent systems, temporal evaluation is equally important. A three-hour simulation may expose short-term consistency while saying little about daily routines, delayed consequences, or memory consolidation. Compressing time can make long experiments practical, but the compression rules must remain explicit.

Treating time as a feature means making these assumptions visible in the model, the dataset, and the evaluation protocol.
