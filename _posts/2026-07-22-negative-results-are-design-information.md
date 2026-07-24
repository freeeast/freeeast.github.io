---
layout: post
title: Negative Results Are Design Information
date: 2026-07-22 10:00:00 +0800
description: How limited gains can sharpen hypotheses and improve experimental design.
tags: research-practice
categories: research-notes
---

A model that fails to improve a benchmark is not automatically an unproductive experiment. The value depends on whether the experiment makes a clear hypothesis easier to accept, reject, or refine.

During my work on multimodal emotion recognition, several architectural additions produced limited or inconsistent gains. That outcome forced more useful questions than a small positive result might have:

- Was the added module solving a failure mode that actually appeared in the data?
- Did the training objective align with the reported metric?
- Was the improvement robust across speakers, classes, and random seeds?
- Did extra capacity compensate for a weak baseline rather than add a new capability?

## From result to diagnosis

A negative result becomes design information when the experiment isolates a decision. Controlled ablations, seed-level reporting, and error analysis make it possible to distinguish an ineffective idea from an inconclusive implementation.

This is especially important in systems research, where many modules interact. If memory, retrieval, planning, and reflection all change at once, an improved outcome says little about why the system improved. A smaller factorial design can be more informative than a larger demonstration.

## What I now record

For each experiment, I try to preserve:

1. the hypothesis in one sentence;
2. the expected observable change;
3. the minimal comparison that tests it;
4. the failure cases that would change the next design;
5. the conditions under which the conclusion should not be generalized.

The goal is not to celebrate failure. It is to make every run reduce uncertainty.
