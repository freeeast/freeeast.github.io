---
layout: post
title: "Eligibility Traces: Connecting TD Learning and Monte Carlo Methods"
date: 2026-07-25 18:00:00 +0800
description: "An intuitive and mathematical guide to the lambda-return, TD(lambda), Sarsa(lambda), true online methods, and Tree Backup(lambda)."
tags: [reinforcement-learning, eligibility-traces, temporal-difference-learning, sarsa, machine-learning]
categories: [research-notes]
giscus_comments: true
related_posts: true
toc:
  sidebar: left
---

Eligibility traces are one of the most elegant mechanisms in reinforcement learning. They allow a temporal-difference error observed now to update not only the current state but also recently visited states and actions.

This mechanism addresses the **credit-assignment problem**. Imagine a game in which an agent dodges left at the first second, jumps at the tenth second, and defeats the boss at the fifteenth second for a reward of \(+100\). Which earlier decisions deserve credit?

An eligibility trace acts like a fading memory:

- recently visited states or actions retain a strong trace;
- older events retain a weaker trace;
- a new TD error is distributed backward in proportion to those traces.

The trace-decay parameter

\[
\lambda \in [0,1]
\]

controls how quickly this short-term memory fades. Together with discounting by \(\gamma\), it determines how far credit travels backward through experience.

## Why eligibility traces matter

Eligibility traces connect two major approaches to value estimation:

- **one-step temporal-difference learning**, which updates quickly by bootstrapping from the next estimate;
- **Monte Carlo learning**, which waits for a complete return and does not bootstrap within the episode.

The parameter \(\lambda\) produces a spectrum between these approaches. In the episodic prediction setting:

- \(\lambda=0\) gives the one-step TD target;
- \(\lambda \rightarrow 1\) places increasing weight on longer returns;
- at \(\lambda=1\), the forward-view target becomes the full Monte Carlo return, under the usual episodic assumptions.

This connection can be viewed in two ways:

1. the **forward view**, which combines multi-step returns;
2. the **backward view**, which maintains a trace of past states and distributes each new TD error backward.

The forward view is conceptually transparent. The backward view is computationally convenient.

## From the \(n\)-step return to the \(\lambda\)-return

Let \(S_t\), \(A_t\), and \(R_{t+1}\) denote the state, action, and next reward at time \(t\). Let \(V(S_t;\mathbf{w})\) be a parameterized state-value estimate.

The \(n\)-step return is

\[
G_{t:t+n}
=
\sum_{k=1}^{n}\gamma^{k-1}R_{t+k}
+
\gamma^n V(S_{t+n};\mathbf{w}),
\]

provided the episode has not terminated before \(t+n\). If termination occurs, the bootstrap term is omitted.

This target combines:

- rewards actually observed during the next \(n\) steps;
- an estimate of the value remaining after those steps.

For \(n=1\),

\[
G_{t:t+1}=R_{t+1}+\gamma V(S_{t+1};\mathbf{w}),
\]

which is the standard one-step TD target.

As \(n\) grows, the target uses more observed rewards and less bootstrapping. This usually reduces bootstrap bias but can increase variance and delay learning.

## The \(\lambda\)-return

Instead of choosing a single horizon \(n\), the **\(\lambda\)-return** averages returns of many horizons:

\[
G_t^\lambda
=
(1-\lambda)
\sum_{n=1}^{\infty}
\lambda^{n-1}G_{t:t+n}.
\]

The weight assigned to the \(n\)-step return is

\[
(1-\lambda)\lambda^{n-1}.
\]

These weights form a geometric distribution:

\[
(1-\lambda)\sum_{n=1}^{\infty}\lambda^{n-1}=1
\qquad \text{for } 0 \leq \lambda < 1.
\]

The construction therefore performs a genuine weighted average. Short returns receive more weight, while the influence of longer returns decays geometrically.

### Bias and variance

The \(\lambda\)-return provides a continuous way to manage the bias–variance trade-off:

- Short targets bootstrap heavily. They are available quickly and often have lower variance, but inherit bias from the current value estimate.
- Long targets rely more on observed rewards. They bootstrap less but are exposed to more environmental randomness.

The best \(\lambda\) is task-dependent. Eligibility traces do not eliminate the trade-off; they make it tunable.

### Episodic form

If an episode terminates at time \(T\), all horizons extending beyond termination collapse to the same complete return \(G_t\). The \(\lambda\)-return becomes

\[
G_t^\lambda
=
(1-\lambda)
\sum_{n=1}^{T-t-1}
\lambda^{n-1}G_{t:t+n}
+
\lambda^{T-t-1}G_t.
\]

This form makes the endpoints easy to verify:

- when \(\lambda=0\), only \(G_{t:t+1}\) remains;
- when \(\lambda=1\), the target is \(G_t\), the Monte Carlo return.

## The forward view

An offline semi-gradient update using the \(\lambda\)-return is

\[
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha
\left[
G_t^\lambda - V(S_t;\mathbf{w}_t)
\right]
\nabla_{\mathbf{w}}V(S_t;\mathbf{w}_t).
\]

In the simplest offline formulation, an episode is first generated and the required returns are computed afterward. This makes the forward view useful for theory, but inconvenient for continuing tasks or long episodes.

It seems to require looking into the future: before updating the value of \(S_t\), the algorithm needs rewards and estimates from later time steps.

The backward view solves this implementation problem.

## TD(\(\lambda\)): the backward view

TD(\(\lambda\)) maintains an eligibility vector \(\mathbf{z}_t\) with the same dimension as the parameter vector \(\mathbf{w}_t\).

For an **accumulating trace**,

\[
\mathbf{z}_{-1}=\mathbf{0},
\]

\[
\mathbf{z}_t
=
\gamma\lambda\mathbf{z}_{t-1}
+
\nabla_{\mathbf{w}}V(S_t;\mathbf{w}_t).
\]

The one-step TD error is

\[
\delta_t
=
R_{t+1}
+
\gamma V(S_{t+1};\mathbf{w}_t)
-
V(S_t;\mathbf{w}_t),
\]

where the value of a terminal next state is defined as zero.

The parameter update is

\[
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha\delta_t\mathbf{z}_t.
\]

The algorithm calculates only a one-step TD error, but that error updates every parameter currently carrying a trace.

Expanding the recursion shows what the trace stores:

\[
\mathbf{z}_t
=
\sum_{k=0}^{t}
(\gamma\lambda)^{t-k}
\nabla_{\mathbf{w}}V(S_k;\mathbf{w}_k).
\]

Recent gradients receive high weight. Earlier gradients are exponentially attenuated.

### Long-term and short-term memory

A useful analogy distinguishes the two vectors:

- \(\mathbf{w}\) is **long-term memory**, accumulating knowledge across many episodes;
- \(\mathbf{z}\) is **short-term memory**, recording which parameters were recently involved.

Imagine a dog learning a maze. Its weights encode an increasingly stable map. During one run, it leaves fading scent marks at recently visited junctions. When it reaches a reward, the update follows the remaining scent backward, strengthening recent junctions most.

## Accumulating and replacing traces

The equations above use accumulating traces. In a tabular representation, repeatedly visiting a state increases its trace:

\[
z_t(s)
=
\gamma\lambda z_{t-1}(s)
+
\mathbb{1}(S_t=s).
\]

A common alternative is a **replacing trace**:

\[
z_t(s)=
\begin{cases}
1, & s=S_t,\\
\gamma\lambda z_{t-1}(s), & s\neq S_t.
\end{cases}
\]

Replacing traces prevent repeated visits from driving a tabular trace above one. They can work better in some tasks, particularly when states recur frequently. With function approximation, trace variants require more careful definitions because parameters and features may overlap across states.

## What happens at the endpoints?

When \(\lambda=0\),

\[
\mathbf{z}_t
=
\nabla_{\mathbf{w}}V(S_t;\mathbf{w}_t).
\]

Past gradients disappear immediately, and the method reduces to one-step semi-gradient TD.

When \(\lambda=1\), traces decay only through \(\gamma\). In episodic prediction, the offline forward-view target equals the Monte Carlo return. However, it is too broad to say that every conventional online TD(\(1\)) implementation is exactly identical to every Monte Carlo algorithm. Online weight changes, function approximation, trace type, and step-size choices affect the equivalence.

This leads to an important distinction.

## Conventional versus true online methods

The classic equivalence between the forward and backward views is exact in the offline case, and under particular assumptions. In ordinary online TD(\(\lambda\)), weights change during the episode, so later gradients and estimates are computed using different parameter vectors. The conventional backward view is then only an approximation to the online forward view.

**True online TD(\(\lambda\))** restores an exact step-by-step equivalence for linear function approximation. Let

\[
V(S_t;\mathbf{w}_t)=\mathbf{w}_t^\top\mathbf{x}_t,
\]

where \(\mathbf{x}_t\) is the feature vector. The method uses a **Dutch trace**:

\[
\mathbf{z}_t
=
\gamma\lambda\mathbf{z}_{t-1}
+
\left(
1-\alpha\gamma\lambda\mathbf{z}_{t-1}^{\top}\mathbf{x}_t
\right)\mathbf{x}_t.
\]

With \(V_{\text{old}}\) storing the previous next-state estimate, its update can be written as

\[
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha
\left(\delta_t + V_t - V_{\text{old}}\right)\mathbf{z}_t
-
\alpha
\left(V_t-V_{\text{old}}\right)\mathbf{x}_t.
\]

After the update, \(V_{\text{old}}\) is set to \(V_{t+1}\).

The correction terms account for the fact that the weights are changing online. True online TD(\(\lambda\)) achieves the effect of repeatedly revising earlier forward-view updates without explicitly recomputing the entire episode.

## Truncated \(\lambda\)-returns

The exact forward-view return depends on future data. For a continuing task, that future never ends. A practical approximation introduces a horizon \(h\):

\[
G_{t:h}^{\lambda}
=
(1-\lambda)
\sum_{n=1}^{h-t-1}
\lambda^{n-1}G_{t:t+n}
+
\lambda^{h-t-1}G_{t:h}.
\]

The sequence is bootstrapped at the current horizon rather than the end of an episode.

This is reasonable because the contribution of distant events decreases approximately with powers of \(\gamma\lambda\). If \(\gamma\lambda<1\), sufficiently distant terms contribute little.

A truncated forward-view algorithm delays each update until enough future information has arrived. A naive fully online forward-view implementation can repeatedly redo earlier updates whenever the horizon grows, leading to quadratic computation over an episode. Efficient backward-view algorithms avoid that cost.

## From state values to action values

Prediction estimates \(V(s)\), the value of being in a state. Control needs \(Q(s,a)\), the value of taking an action in that state.

This difference is practical. Knowing that a crossroads is a promising location does not tell an agent whether to turn left or right. An action-value function can distinguish those choices.

For an on-policy trajectory, the \(n\)-step Sarsa return is

\[
G_{t:t+n}
=
\sum_{k=1}^{n}\gamma^{k-1}R_{t+k}
+
\gamma^n Q(S_{t+n},A_{t+n};\mathbf{w}).
\]

The action-value \(\lambda\)-return averages these targets in the same way as the state-value version.

## Sarsa(\(\lambda\))

Sarsa(\(\lambda\)) is the backward-view on-policy control method. Its TD error is

\[
\delta_t
=
R_{t+1}
+
\gamma Q(S_{t+1},A_{t+1};\mathbf{w}_t)
-
Q(S_t,A_t;\mathbf{w}_t).
\]

For an accumulating trace,

\[
\mathbf{z}_t
=
\gamma\lambda\mathbf{z}_{t-1}
+
\nabla_{\mathbf{w}}Q(S_t,A_t;\mathbf{w}_t),
\]

followed by

\[
\mathbf{w}_{t+1}
=
\mathbf{w}_t+\alpha\delta_t\mathbf{z}_t.
\]

A tabular episodic version is:

```text
initialize Q(s, a)

for each episode:
    initialize S
    choose A from the behavior policy derived from Q
    z(s, a) = 0 for all state–action pairs

    repeat:
        take action A
        observe reward R and next state S'
        choose A' from the same policy, unless S' is terminal

        δ = R + γ Q(S', A') - Q(S, A)
        z(S, A) = z(S, A) + 1

        for every (s, a):
            Q(s, a) = Q(s, a) + α δ z(s, a)
            z(s, a) = γ λ z(s, a)

        S = S'
        A = A'
    until S is terminal
```

The name “Sarsa” comes from the transition tuple

\[
(S_t,A_t,R_{t+1},S_{t+1},A_{t+1}).
\]

Because the next action is selected from the behavior policy, the method learns the value of that policy, including its exploration.

### What about Q-learning?

Eligibility traces can also be combined with off-policy control, but not by blindly substituting the Q-learning target into Sarsa(\(\lambda\)).

**Watkins’s Q(\(\lambda\))** uses the Q-learning TD target

\[
\delta_t
=
R_{t+1}
+
\gamma\max_a Q(S_{t+1},a)
-
Q(S_t,A_t).
\]

Its traces are typically cleared when the behavior takes a non-greedy action. This prevents later off-policy actions from assigning credit through a trajectory that no longer matches the greedy target policy.

Other algorithms—including Peng’s Q(\(\lambda\)), Tree Backup, and importance-sampling methods—make different trade-offs. “Q-learning with traces” therefore refers to a family of algorithms, not one universal update.

## Variable discounting and trace decay

The discount and trace parameters need not be global constants. They can depend on state, action, or transition:

\[
\gamma_t=\gamma(S_t), \qquad
\lambda_t=\lambda(S_t,A_t).
\]

State-dependent discounting provides a clean representation of termination. Setting

\[
\gamma(S_{\text{terminal}})=0
\]

cuts off the influence of all rewards beyond the terminal transition. Episodic and continuing problems can then be described within a common stream-based formalism.

A recursive form of the state-value \(\lambda\)-return is

\[
G_t^\lambda
=
R_{t+1}
+
\gamma_{t+1}
\left[
(1-\lambda_{t+1})V(S_{t+1})
+
\lambda_{t+1}G_{t+1}^\lambda
\right].
\]

The target blends two choices at the next state: bootstrap from the current estimate, or continue following the longer return.

## Tree Backup(\(\lambda\))

Sarsa follows the single action actually sampled at the next state. This can produce high-variance targets when the policy is stochastic.

**Tree Backup** instead incorporates the expected values of actions under a target policy \(\pi\), while recursively following the sampled branch for the action that was actually taken.

For action values, its one-step expected target is based on

\[
\sum_a \pi(a\mid S_{t+1})Q(S_{t+1},a).
\]

One common Tree Backup TD error is

\[
\delta_t
=
R_{t+1}
+
\gamma_{t+1}
\sum_a \pi(a\mid S_{t+1})Q(S_{t+1},a)
-
Q(S_t,A_t).
\]

The associated trace decays not only through \(\gamma\lambda\), but also through the target-policy probability of the sampled action:

\[
\mathbf{z}_t
=
\gamma_t\lambda_t
\pi(A_t\mid S_t)
\mathbf{z}_{t-1}
+
\nabla_{\mathbf{w}}Q(S_t,A_t;\mathbf{w}_t),
\]

with indexing conventions varying between presentations.

The policy-probability factor suppresses traces along actions that are unlikely under the target policy. This enables an off-policy backup without per-decision importance-sampling ratios, although it can also cause traces to decay quickly.

An intuitive comparison is:

- **Sarsa:** learn primarily from the sampled route;
- **Tree Backup:** follow the sampled route while also using value estimates for the unselected branches.

Tree Backup does not literally observe unchosen outcomes. It evaluates those branches using the current action-value estimates.

## Practical guidance

Eligibility traces introduce another hyperparameter and additional state. A few practical principles help:

1. **Tune \(\lambda\) jointly with \(\alpha\).** Longer traces can enlarge and correlate updates, so a step size that is stable at \(\lambda=0\) may not remain stable.
2. **Reset traces at episode boundaries.** Unless the formulation explicitly uses a continuing trace, old credit should not leak into a new episode.
3. **Handle terminal bootstrapping correctly.** The next-state value is zero after termination.
4. **Choose trace type deliberately.** Accumulating, replacing, Dutch, and off-policy-corrected traces are not interchangeable.
5. **Check the policy relationship.** Sarsa is on-policy; Watkins’s Q(\(\lambda\)) and Tree Backup handle off-policy learning differently.
6. **Normalize or control features.** With function approximation, large feature gradients can create large traces and unstable updates.
7. **Do not assume larger \(\lambda\) is better.** Long credit assignment is helpful only when distant events are genuinely informative.

## A compact conceptual summary

Eligibility traces solve a temporal credit-assignment problem with a simple idea:

> Keep a fading record of what was recently responsible for the current prediction, then use each new TD error to update that record.

The forward view explains the target as a weighted mixture of multi-step returns. The backward view implements a closely related computation using a short-term trace. True online methods correct the subtle mismatch caused by weights changing within the episode.

This family of ideas extends naturally from prediction to control:

- TD(\(\lambda\)) estimates state values;
- Sarsa(\(\lambda\)) learns on-policy action values;
- Watkins’s Q(\(\lambda\)) adapts traces to greedy off-policy control;
- Tree Backup(\(\lambda\)) incorporates target-policy expectations over unsampled branches.

The result is a flexible bridge between immediate bootstrapping and long-horizon outcomes—one that lets an agent learn online while assigning credit across time.
