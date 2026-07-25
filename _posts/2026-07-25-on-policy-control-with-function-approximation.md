---
layout: post
title: "On-Policy Control with Function Approximation"
date: 2026-03-20 20:00:00 +0800
description: "A practical guide to semi-gradient Sarsa, n-step action-value learning, and differential Sarsa for continuing average-reward problems."
tags: [reinforcement-learning, function-approximation, sarsa, average-reward, temporal-difference-learning]
categories: [research-notes]
giscus_comments: true
related_posts: true
toc:
  sidebar: left
---

Tabular reinforcement learning assigns a separate value to every state or state–action pair. That approach becomes impossible when the state space is large, continuous, or only partially observed.

**Function approximation** replaces the table with a parameterized model:

$$
\hat q(s,a;\mathbf{w}) \approx q_\pi(s,a).
$$

The model might be linear in engineered features, a neural network, or another differentiable function. Its parameters \(\mathbf{w}\) are shared across many inputs, allowing experience from one state–action pair to generalize to similar pairs.

This article develops on-policy control with function approximation in two settings:

1. episodic tasks using semi-gradient Sarsa;
2. continuing tasks using an average-reward objective and differential Sarsa.

## Prediction, control, and on-policy learning

Prediction estimates the value of a fixed policy. Control improves a policy while learning its value.

For state-value prediction, an update example has the form

$$
S_t \longrightarrow U_t.
$$

For action-value control, it becomes

$$
(S_t,A_t) \longrightarrow U_t,
$$

where \(U_t\) is a target for the true action value \(q_\pi(S_t,A_t)\).

An algorithm is **on-policy** when the policy generating behavior is also the policy being evaluated and improved. In Sarsa, for example, an \(\varepsilon\)-greedy policy both selects actions and defines the action values being learned.

On-policy does not mean “no exploration.” It means that exploration is part of the policy being evaluated. Off-policy learning, by contrast, separates a behavior policy from a target policy.

## Why “semi-gradient”?

Suppose the learning objective at time \(t\) is

$$
\frac{1}{2}
\left[
U_t-\hat q(S_t,A_t;\mathbf{w}_t)
\right]^2.
$$

If \(U_t\) contains another estimate produced by the same parameters, then the target also depends on \(\mathbf{w}_t\). A full gradient would differentiate through both the prediction and the bootstrap target.

A **semi-gradient** method treats the target as fixed and differentiates only the current prediction:

$$
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha
\left[
U_t-\hat q(S_t,A_t;\mathbf{w}_t)
\right]
\nabla_{\mathbf{w}}
\hat q(S_t,A_t;\mathbf{w}_t).
$$

This is not simply a computational shortcut. It defines the standard TD-style update, but it also means the method is generally not performing gradient descent on a single stationary supervised-learning loss.

## Episodic semi-gradient Sarsa

For one-step Sarsa, the target is

$$
U_t
=
R_{t+1}
+
\gamma
\hat q(S_{t+1},A_{t+1};\mathbf{w}_t).
$$

If \(S_{t+1}\) is terminal, its action value is zero and the target reduces to \(R_{t+1}\).

The TD error is

$$
\delta_t
=
R_{t+1}
+
\gamma\hat q(S_{t+1},A_{t+1};\mathbf{w}_t)
-
\hat q(S_t,A_t;\mathbf{w}_t),
$$

and the update is

$$
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha\delta_t
\nabla_{\mathbf{w}}
\hat q(S_t,A_t;\mathbf{w}_t).
$$

To turn this prediction rule into a control method, Sarsa repeatedly:

1. selects actions from a policy derived from the current action-value estimate;
2. evaluates the consequences of those selected actions;
3. updates the estimate;
4. uses the updated estimate to improve subsequent decisions.

An \(\varepsilon\)-greedy policy is the simplest choice. With probability \(1-\varepsilon\), it selects a greedy action; with probability \(\varepsilon\), it explores.

### Pseudocode

```text
initialize parameter vector w

for each episode:
    observe initial state S
    choose A from an ε-greedy policy based on q̂(S, ·; w)

    repeat:
        take A, observe R and S'

        if S' is terminal:
            δ = R - q̂(S, A; w)
            w = w + α δ ∇q̂(S, A; w)
            break

        choose A' from the same ε-greedy policy
        δ = R + γ q̂(S', A'; w) - q̂(S, A; w)
        w = w + α δ ∇q̂(S, A; w)
        S = S'
        A = A'
```

Because \(A_{t+1}\) is actually sampled from the current policy, the update evaluates the policy including its exploratory actions.

Function approximation provides generalization, but it also introduces instability and approximation error. Semi-gradient Sarsa is therefore not guaranteed to find an optimal policy for arbitrary nonlinear models.

## Semi-gradient \(n\)-step Sarsa

One-step Sarsa bootstraps immediately. The \(n\)-step method waits for \(n\) rewards before bootstrapping:

$$
G_{t:t+n}
=
\sum_{i=1}^{n}\gamma^{i-1}R_{t+i}
+
\gamma^n
\hat q(S_{t+n},A_{t+n};\mathbf{w}_{t+n-1}).
$$

If termination occurs before \(t+n\), the return contains rewards only up to the terminal time \(T\):

$$
G_{t:T}
=
\sum_{i=1}^{T-t}\gamma^{i-1}R_{t+i}.
$$

The semi-gradient update is

$$
\mathbf{w}_{t+n}
=
\mathbf{w}_{t+n-1}
+
\alpha
\left[
G_{t:t+n}
-
\hat q(S_t,A_t;\mathbf{w}_{t+n-1})
\right]
\nabla_{\mathbf{w}}
\hat q(S_t,A_t;\mathbf{w}_{t+n-1}).
$$

Indexing conventions vary across presentations, but the idea is stable: use \(n\) observed rewards, then bootstrap if the episode is still active.

### The trade-off

- A small \(n\) gives fast, highly bootstrapped updates.
- A large \(n\) uses more actual experience but delays the update and often increases variance.

In chess terms, one-step Sarsa judges a move after looking only at the immediate transition. An \(n\)-step method evaluates several subsequent moves before estimating what remains.

Eligibility traces and Sarsa(\(\lambda\)) generalize this idea by averaging many step lengths rather than selecting a single \(n\).

## Why average reward?

Discounted return works naturally for episodic problems and is also often used in continuing problems:

$$
G_t
=
\sum_{k=0}^{\infty}
\gamma^k R_{t+k+1}.
$$

But discounting changes the objective by making distant rewards count less. For a continuing server-control system, traffic signal, or production process, a more direct objective may be the long-run reward per time step.

The **average reward** under policy \(\pi\) is

$$
r(\pi)
=
\lim_{h\rightarrow\infty}
\frac{1}{h}
\mathbb{E}_\pi
\left[
\sum_{t=1}^{h}R_t
\right].
$$

Under suitable ergodicity or unichain assumptions, the policy induces a stationary state distribution \(\mu_\pi\), giving

$$
r(\pi)
=
\sum_s \mu_\pi(s)
\sum_a \pi(a\mid s)
\sum_{s',r}p(s',r\mid s,a)r.
$$

The objective is to find a policy with the greatest long-run reward rate.

## Stationarity and ergodicity

A stationary distribution satisfies

$$
\mu_\pi(s')
=
\sum_s \mu_\pi(s)
\sum_a \pi(a\mid s)p(s'\mid s,a).
$$

Intuitively, the long-run probability flowing into each state equals its stationary probability mass.

An ergodic Markov chain forgets its starting point: after enough time, its state distribution converges to a unique stationary distribution. A connected transit network provides an analogy. If movement follows a fixed stochastic rule, the probability of finding the traveler at each station eventually becomes independent of the initial station.

This assumption is important. If a policy can enter separate recurrent regions with different reward rates, the long-run result may still depend on where the process starts.

## Differential return and value

An undiscounted sum of rewards in a continuing task may diverge. Average-reward methods instead center every reward by the policy’s average:

$$
R_{t+1}-r(\pi).
$$

The **differential return** is formally

$$
G_t
=
\sum_{k=0}^{\infty}
\left[
R_{t+k+1}-r(\pi)
\right],
$$

interpreted under the assumptions that make the corresponding differential values well defined.

Differential value measures whether a state or action leads to rewards above or below the long-run baseline before the process settles back into its typical behavior.

If the average reward is \(10\), a reward of \(12\) contributes \(+2\); a reward of \(8\) contributes \(-2\). The value function represents expected cumulative advantage relative to that baseline.

Differential values are only identifiable up to an additive constant. Adding the same constant to every state value does not change policy comparisons or Bellman differences.

## Differential Bellman equations

The differential state-value equation is

$$
v_\pi(s)
=
\sum_a \pi(a\mid s)
\sum_{s',r}p(s',r\mid s,a)
\left[
r-r(\pi)+v_\pi(s')
\right].
$$

For action values,

$$
q_\pi(s,a)
=
\sum_{s',r}p(s',r\mid s,a)
\left[
r-r(\pi)
+
\sum_{a'}\pi(a'\mid s')q_\pi(s',a')
\right].
$$

The corresponding optimality relationship is

$$
q_*(s,a)
=
\sum_{s',r}p(s',r\mid s,a)
\left[
r-r_*
+
\max_{a'}q_*(s',a')
\right],
$$

where \(r_*\) is the optimal average reward.

Unlike discounted equations, these expressions contain no \(\gamma\). The average-reward baseline prevents the values from growing without bound.

## Differential semi-gradient Sarsa

The average reward is unknown and must be learned along with the action-value parameters. Let \(\bar R_t\) estimate the current policy’s reward rate.

The differential Sarsa TD error is

$$
\delta_t
=
R_{t+1}
-
\bar R_t
+
\hat q(S_{t+1},A_{t+1};\mathbf{w}_t)
-
\hat q(S_t,A_t;\mathbf{w}_t).
$$

The action-value parameters are updated by

$$
\mathbf{w}_{t+1}
=
\mathbf{w}_t
+
\alpha\delta_t
\nabla_{\mathbf{w}}
\hat q(S_t,A_t;\mathbf{w}_t).
$$

A common control algorithm updates the average-reward estimate using the same TD error:

$$
\bar R_{t+1}
=
\bar R_t+\beta\delta_t,
$$

where \(\beta>0\) is a second step size.

This differs from merely computing an exponential moving average of observed rewards. Updating with \(\delta_t\) couples reward-rate learning to the differential value estimate used by the control algorithm.

### Pseudocode

```text
initialize w and average-reward estimate R̄
observe S
choose A from an ε-greedy policy based on q̂(S, ·; w)

repeat forever:
    take A, observe R and S'
    choose A' from the same policy

    δ = R - R̄ + q̂(S', A'; w) - q̂(S, A; w)
    R̄ = R̄ + β δ
    w = w + α δ ∇q̂(S, A; w)

    S = S'
    A = A'
```

There is no terminal-state branch because the problem is continuing.

## Differential \(n\)-step Sarsa

The differential one-step target extends naturally to \(n\) steps:

$$
G_{t:t+n}
=
\sum_{i=1}^{n}
\left(R_{t+i}-\bar R_{t+i-1}\right)
+
\hat q(S_{t+n},A_{t+n};\mathbf{w}).
$$

The method accumulates \(n\) rewards measured relative to the current average-reward estimates and then bootstraps from the action value at step \(t+n\).

The update is

$$
\mathbf{w}
\leftarrow
\mathbf{w}
+
\alpha
\left[
G_{t:t+n}
-
\hat q(S_t,A_t;\mathbf{w})
\right]
\nabla_{\mathbf{w}}\hat q(S_t,A_t;\mathbf{w}).
$$

As in the discounted case, increasing \(n\) decreases immediate reliance on bootstrapping but introduces delay and potentially greater variance.

## Linear action-value approximation

For a linear model,

$$
\hat q(s,a;\mathbf{w})
=
\mathbf{w}^{\top}\mathbf{x}(s,a),
$$

and therefore

$$
\nabla_{\mathbf{w}}\hat q(s,a;\mathbf{w})
=
\mathbf{x}(s,a).
$$

The update simplifies to

$$
\mathbf{w}_{t+1}
=
\mathbf{w}_t+\alpha\delta_t\mathbf{x}(S_t,A_t).
$$

Feature design determines how experience generalizes. State-only features cannot normally distinguish actions; action-value approximation needs features of the state–action pair, often constructed by allocating a separate feature block to each action.

## Practical considerations

### Exploration changes the learned value

In on-policy control, an \(\varepsilon\)-greedy agent learns the value of its exploratory policy, not the purely greedy policy. Reducing \(\varepsilon\) changes the target policy and can make the learning problem nonstationary.

### Average reward needs structural assumptions

Average-reward methods are most straightforward when every policy of interest induces a well-behaved continuing chain. Multiple recurrent classes can make the objective depend on the initial state.

### Two step sizes interact

Differential Sarsa learns \(\mathbf{w}\) with \(\alpha\) and \(\bar R\) with \(\beta\). If the reward baseline changes too quickly, values may become noisy; if it changes too slowly, the TD error may remain biased during policy improvement.

### Feature scaling affects stability

Large or poorly conditioned feature vectors produce large gradients. Normalization, careful step sizes, and diagnostics for divergence are important.

### Nonlinear approximation changes the theory

Linear semi-gradient methods have clearer convergence results under restricted prediction settings. Deep neural networks introduce moving targets, correlated samples, and nonlinear optimization. Practical deep RL often adds replay buffers, target networks, normalization, and other stabilization mechanisms, but these additions can also change the on-policy nature of the algorithm.

## Final perspective

Function approximation changes reinforcement learning from memorizing isolated values to learning a representation that generalizes. Semi-gradient Sarsa provides the most direct on-policy extension:

$$
\text{sample action}
\rightarrow
\text{observe TD error}
\rightarrow
\text{update shared parameters}
\rightarrow
\text{improve the same policy}.
$$

For episodic problems, discounted one-step or \(n\)-step returns provide the targets. For continuing problems, average-reward methods replace discounted accumulation with performance relative to a learned long-run baseline.

The conceptual shift is small but important:

- discounted control asks how much future reward an action predicts;
- differential control asks how much better or worse the action is than the system’s long-run operating level.

Both approaches use the same core idea—bootstrapping an action-value estimate—but they optimize different notions of long-term performance.
