---
layout: post
title: "Social Cognition, Learning, and the Digital Media Brain"
date: 2026-07-25 10:00:00 +0800
description: "A systems-oriented introduction to levels of behavioral analysis, social learning, the neuroscience of social interaction, and theories of social media."
tags: [social-cognition, neuroscience, social-media, learning, artificial-intelligence]
categories: [research-notes]
giscus_comments: true
related_posts: true
toc:
  sidebar: left
---

How do biological mechanisms, individual cognition, social interaction, and culture jointly shape human behavior? This article develops a systems-oriented answer. It connects social cognition and learning with the neuroscience of interaction, then uses these ideas to examine social media and human–AI interaction.

> **Editorial note.** This article is an English adaptation of my study notes. It is intended as a conceptual overview rather than a systematic review. Several studies and numerical claims discussed near the end require verification against their original publications before being used as research evidence.

## Four levels of analysis

Human belief and behavior can be studied at four complementary levels:

1. **Biological:** how the physical body shapes the mind and behavior—for example, brain systems and genetics.
2. **Individual:** how psychological processes and personality affect perception, cognition, and action.
3. **Social:** how groups and social environments shape interpersonal behavior and influence.
4. **Cultural:** how norms and shared beliefs organize thought, emotion, and behavior across societies.

A useful analogy is a computer system. Biology is the hardware; the individual level is the operating system; the social level resembles network protocols; and culture is the broader internet ecosystem. Studying a social network therefore requires more than examining its graph structure. We must also understand how each node perceives, learns, decides, and adapts.

Human behavior rarely has a single cause. A satisfactory explanation should consider interactions across all four levels. The central question of this article is therefore: **How is individual cognition shaped by social environments, particularly digital ones?**

## A compact map of the brain

The cerebral cortex is commonly divided into four major lobes. Although real cognitive functions depend on distributed networks rather than isolated modules, this division provides a useful first map.

### Frontal lobe: the executive office

The frontal lobe supports executive functions such as planning and problem solving, motor control, personality, emotional regulation, and impulse control. It also contains Broca’s area, which is strongly associated with speech production.

In an organizational metaphor, the frontal lobe is the chief executive: it sets goals, issues commands, and restrains impulsive actions.

### Parietal lobe: the sensor and navigation unit

The parietal lobe integrates somatosensory information, including touch, pressure, temperature, and pain. It also contributes to spatial awareness and numerical reasoning.

It functions like a combined sensor and GPS department, representing bodily contact with the environment and our position within space.

### Temporal lobe: meaning and memory

The temporal lobe supports auditory processing, language comprehension, memory, and object and face recognition. It includes Wernicke’s area and medial temporal structures such as the hippocampus, which is critical to forming long-term memories.

In the same metaphor, it combines a database with a language-understanding team.

### Occipital lobe: the visual processing room

The occipital lobe is highly specialized for vision. It transforms retinal signals into representations of form, color, and motion, helping us interpret what we see.

Broca’s and Wernicke’s areas illustrate an important distinction. Damage to Broca’s area can severely disrupt fluent speech production while leaving much comprehension intact. Damage to Wernicke’s area can impair comprehension while preserving fluent but often semantically disorganized speech.

Consider a person who sees an angry post but chooses not to respond aggressively. Visual information is initially processed in occipital regions; temporal systems contribute to semantic interpretation; and frontal systems help regulate the final response. Even this simple example already spans multiple neural systems.

## Brain waves and EEG

Electroencephalography (EEG) measures small voltage fluctuations produced by neural activity at the scalp, often on the order of tens of microvolts. Five frequency bands are frequently discussed:

| Band | Approximate association |
| --- | --- |
| Delta | Deep sleep and low-frequency activity |
| Theta | Drowsiness, memory-related processing, and some forms of internal attention |
| Alpha | Relaxed wakefulness and attentional regulation |
| Beta | Active thought, alertness, and motor or cognitive engagement |
| Gamma | High-frequency activity sometimes associated with integration and focused processing |

These bands are useful descriptive categories, but they should not be treated as one-to-one labels for mental states. A frequency band can have different functional meanings depending on its location, timing, task, and relationship with other signals. In particular, “higher frequency” does not automatically mean “more intelligent,” “more focused,” or simply “more cognitive load.”

## What is social cognition?

**Social cognition** concerns the cognitive processes and representations used in social settings. It combines two perspectives:

- At the cognitive level, an individual perceives and processes information.
- At the social level, that information is encoded within a context containing other people, roles, relationships, and norms.

The relationship is bidirectional. Cognitive processing shapes how we understand the social world, while the social environment changes what we attend to, learn, remember, and do.

In everyday terms, social cognition is the brain’s ability to “read the room.” A furrowed brow is physical information; recognizing that it belongs to a supervisor who is evaluating our proposal turns it into socially meaningful information.

### Conformity and the Asch paradigm

Solomon Asch’s classic conformity experiments demonstrated how group judgments can influence an individual’s response to an otherwise straightforward perceptual task. When several confederates confidently gave the same incorrect answer about line length, some participants conformed to the group.

The experiment provides a useful model for understanding online pile-ons, opinion cascades, and the apparent consensus created by highly visible reactions. The surrounding social signal can alter not only public behavior but also attention, confidence, and judgment.

### Reciprocal causation

Albert Bandura’s social cognitive theory describes **reciprocal causation** among three elements:

- **Person:** beliefs, expectations, and self-perception;
- **Environment:** social conditions, feedback, and opportunities;
- **Behavior:** the person’s observable actions.

Suppose a student writes good code, receives encouraging feedback, and consequently becomes more confident in computer science. That confidence affects the next coding attempt, which changes the future environment and feedback. Person, environment, and behavior form a dynamic feedback system rather than a one-way causal chain.

### Mental-state representation

Functional neuroimaging has repeatedly implicated cortical regions including the **medial prefrontal cortex (mPFC)** and **temporoparietal junction (TPJ)** when people reason about others’ beliefs, intentions, and experiences. These regions participate in a broader, distributed “mentalizing” network; they are not literal empathy modules.

For computational research, the analogy is compelling. A model that detects psychological risk from fragmented online text must move beyond surface features and infer uncertain latent states. In a limited sense, it attempts a digital form of the inference humans perform when reasoning about another person’s mind.

## Four mechanisms of social learning

Humans learn socially even when direct trial and error is costly. Some animals provide useful comparisons: red-footed tortoises, although largely solitary, can learn detour tasks by observing others; honeybees use rule-governed social behavior to share information and support collective decisions.

From a computational perspective, the brain continuously updates internal models through environmental input, neural processing, and feedback. Several mechanisms have clear parallels in machine learning.

### 1. Associative learning

Associative learning occurs when representations of two events become linked. **Classical conditioning** is the canonical example: after a neutral stimulus is repeatedly paired with a biologically meaningful event, the neutral stimulus can elicit a learned response.

Pavlov’s dog experiment is often explained through the association between a bell and food. In software terms, it resembles an event listener whose previously meaningless input becomes reliably connected to a downstream response.

Fear can also be learned by observation. A person need not directly experience every threat; seeing another person react fearfully can create or strengthen an association between a stimulus and danger.

### 2. Reward learning

**Operant conditioning** links an action to its consequences. In the Skinner-box paradigm, an animal learns that an action such as pressing a lever produces food. Unlike the comparatively passive association in classical conditioning, the learner actively explores actions and receives reinforcing or punishing outcomes.

This pattern is central to reinforcement learning:

1. an agent observes a state;
2. it chooses an action;
3. the environment changes;
4. the agent receives a reward signal;
5. its policy is updated to improve expected future return.

The value assigned to places and objects is also socially dynamic. When others approach something, its apparent value may rise; when they avoid it, its value may fall. The probability that an observer adopts a behavior can increase as more visible models perform it.

### 3. Gaze following

Gaze following contains at least three components:

1. detecting another agent and orienting toward the face and eyes;
2. transforming the other person’s gaze direction into an estimate of a target in shared space;
3. assigning value to the expected result of following that gaze.

The second step is not simple motor imitation. Because observer and observed person occupy different viewpoints, the observer must perform a spatial transformation. Research has associated parietal regions, including the lateral intraparietal area (LIP), with attention, spatial choice, and value-related signals.

For embodied AI, gaze following is an important challenge. A robot that can detect a face but cannot infer what a person is looking at will struggle to coordinate naturally in a shared environment.

### 4. Mirroring and copying

Learning from observed action can take several forms:

- **Imitation:** reproducing an observed action or technique with high fidelity;
- **Mimicry:** automatically copying surface features such as posture or facial expression;
- **Emulation:** pursuing the same outcome through a different action.

For example, a learner may reproduce the exact way another person opens a nut, unconsciously match that person’s posture, or use a different tool to obtain the same result.

Mirror neurons respond both when an individual performs an action and when that individual observes a related action. They are an important part of research on action understanding, but complex imitation and empathy should not be reduced to a single neuron class.

**Emotional contagion** describes the tendency to perceive another person’s emotional response and experience a related state oneself. It may support empathy and offers a basic mechanism through which emotional expressions become socially informative.

## What we learn from other people

Observational learning can be organized around four targets:

1. places;
2. objects;
3. actions;
4. agents.

This is an efficient strategy for an agent in an open world. Rather than personally sampling every danger and opportunity, the learner treats other people’s behavior as information.

### Places and objects

Social cues influence human foraging and attention. By around one year of age, infants can use another person’s gaze to guide attention; in adults, gaze cueing can be fast and difficult to suppress.

Objects also acquire value through observation. Monkeys can acquire fear of snakes after observing fear responses in other monkeys, and observational fear learning has also been demonstrated in humans. Conversely, objects receiving attention from others may become more attractive.

In machine-learning language, another person’s gaze acts like an **attention weight**, and another person’s emotional reaction supplies a form of indirect reward. Observing someone recoil from fire can support rapid threat learning without direct injury—an efficient form of learning from very few examples, though not literally identical to machine-learning zero-shot inference.

### Actions and agents

Many animals learn actions by watching others. Human infants imitate both instrumental actions and seemingly arbitrary actions involving novel objects.

Agents also differ from physical objects because their motion reflects goals and intentions. Humans are highly sensitive to **biological motion**. The posterior superior temporal sulcus (**pSTS**) contributes to processing dynamic social cues such as gaze, expression, and biological movement, while the **fusiform gyrus** is strongly involved in face perception.

A computer-vision analogy is helpful:

- the fusiform system resembles identity-oriented processing of relatively stable facial structure;
- pSTS-related processing resembles temporal analysis of actions, gaze, and changing expression.

Even before language develops, infants show preferences based on observed social interaction. In influential “helper versus hinderer” experiments, infants tended to prefer an agent that helped another agent over one that obstructed it. These findings suggest early sensitivity to social valence, although their interpretation and replicability should be considered carefully rather than treated as proof of a fully innate moral algorithm.

## Social cognition on social media

Social platforms expand a small set of basic social actions. Users can:

1. broadcast information;
2. receive feedback;
3. observe other people’s broadcasts;
4. respond to those broadcasts;
5. compare themselves with others.

Three broad neural and cognitive systems are especially relevant: mentalizing about others, self-referential cognition, and social reward processing.

### Mentalizing online

**Mentalizing** means reasoning about another person’s mental state and motivation. Online, it occurs when we predict an audience’s response before posting, imagine how a comment will affect its recipient, or infer why someone shared a particular message.

Neuroimaging research connects such reasoning with a network including the dorsomedial prefrontal cortex (**dmPFC**) and bilateral TPJ. Activity in this network has also been studied during information sharing and reception.

One can think of mentalizing as an internal user simulator. Before publishing a photograph, a person may predict how different members of the network will interpret it. This resembles a multi-agent model in which one node estimates the likely actions of other nodes before selecting its own action.

### Self-referential thought

Posting personal information requires thinking about the self. Feedback then prompts **reflected self-appraisal** and **social comparison**: users evaluate themselves partly through their model of how others see them.

Midline cortical regions, particularly the mPFC and posterior cingulate cortex/precuneus (**PCC**), are consistently associated with self-referential processing. Research has also linked mPFC activity with components of self-disclosure.

This helps explain why public reactions matter. Sparse feedback may lower confidence through unfavorable comparison, while abundant positive feedback may inflate self-evaluation. These effects are shaped by personality, context, and platform design; they are not automatic or uniform.

### Reward prediction, dopamine, and variable reinforcement

Social platforms offer frequent, simplified signs of social success: likes, replies, follows, and invitations. Reward-related processing involves regions including the ventromedial prefrontal cortex (**vmPFC**) and ventral striatum.

Dopamine is often described too loosely as a “pleasure chemical.” A better simplified account emphasizes learning, motivation, and reward prediction. Anticipation matters: repeatedly checking a newly published post can be driven by uncertainty about whether a reward has arrived, not only by enjoyment after receiving it.

Variable or **intermittent reinforcement** is particularly persistent. When refreshing sometimes produces something rewarding and sometimes does not, uncertainty can sustain checking behavior—much as probabilistic reward maintains lever pressing in an operant-conditioning task. Infinite scrolling and pull-to-refresh interfaces can exploit this behavioral dynamic.

Claims that a particular platform produces a precise percentage change in a brain wave or impulse-control capacity should be treated skeptically unless the measurement, sample, comparison group, and original source are clearly specified.

## Four theories for understanding social media

Social media combines properties of the medium—such as social presence and richness—with social processes such as self-presentation and self-disclosure.

### Uses and gratifications

**Uses and Gratifications Theory** (Katz, Haas, and Gurevitch, 1973) treats audiences as active media users who select media to meet needs:

- **Cognitive needs:** obtaining information and monitoring the environment;
- **Affective needs:** aesthetic and emotional experiences;
- **Personal integrative needs:** building confidence, status, or credibility;
- **Social integrative needs:** maintaining relationships;
- **Tension release:** entertainment, diversion, and escape.

Studies of Facebook use, for example, have examined diversion, impression management, information seeking and sharing, social investigation, and passive monitoring. The central shift is from asking only “What does media do to people?” to also asking “What do people use media to do?”

### Social presence

**Social Presence Theory** (Short, Williams, and Christie, 1976) concerns the degree to which a medium makes another communicator feel psychologically present. Acoustic, visual, and bodily cues can increase presence, as can:

- **intimacy:** the perceived interpersonal closeness of communication;
- **immediacy:** the speed and synchronicity of exchange.

Face-to-face discussion generally supplies more social presence than a telephone call, and synchronous video or chat often supplies more than asynchronous email. A live streamer using video, voice, and real-time comments can create a strong sense that the audience and creator occupy a shared moment.

### Media richness

**Media Richness Theory** (Daft and Lengel, 1986) compares media by their capacity to carry information and reduce ambiguity. A common ordering from richer to leaner is:

> face-to-face interaction → video conference → telephone → instant messaging → personalized email → impersonal broadcast email

Rich media provide rapid feedback and multiple cues. When a supervisor explains a complex derivation, a shared whiteboard or face-to-face discussion may resolve ambiguity more efficiently than plain text.

Social presence concerns the felt presence and interpersonal influence of others; media richness concerns how effectively a channel conveys nuanced information. The ideas overlap, but they are not identical.

### Self-presentation and self-disclosure

Erving Goffman’s work on **self-presentation** (1959) describes how people attempt to manage the impressions others form of them. **Self-disclosure**—the intentional or unintentional revelation of personal information—is one mechanism through which a desired identity is presented.

Goffman’s theatrical metaphor distinguishes a curated **front stage** from a more private **back stage**. A portfolio, LinkedIn profile, or edited vlog belongs to the front stage. The exhausted person debugging code late at night usually remains backstage.

Online identity is therefore not simply false or authentic. It is selectively constructed through decisions about what to reveal, to whom, and in what medium.

## Classifying social platforms

Kaplan and Haenlein (2010) classify social media along two dimensions:

- **social presence/media richness**, from low to high;
- **self-presentation/self-disclosure**, from low to high.

|  | Low richness / presence | Medium richness / presence | High richness / presence |
| --- | --- | --- | --- |
| **High self-disclosure** | Blogs, microblogs, X | Social networking sites such as Facebook and Instagram | Virtual social worlds |
| **Low self-disclosure** | Collaborative projects such as Wikipedia | Content communities such as Flickr or TikTok | Virtual game worlds |

A virtual game world may offer rich audiovisual and real-time interaction while revealing little about a player’s offline identity. A personal technical blog may be text-heavy and comparatively lean while disclosing substantial intellectual interests and personal judgments.

The matrix combines a technological property—channel richness—with a psychological one—the extent of self-disclosure.

## Emerging case studies and open questions

The following examples are best treated as prompts for source checking and further investigation, not settled conclusions.

### EEG during social-media use

One reported experimental design exposed 100 participants to 30 minutes of mixed social-media content while recording EEG. The notes associated emotional content with decreased alpha activity, active interaction with increased beta and gamma activity, passive scrolling with changes in theta, and extended use with increased delta activity.

These interpretations require caution. EEG frequency bands are not direct readouts of “cognitive overload,” and post-task changes can reflect many processes. Any strong conclusion would require access to the original methods, preprocessing pipeline, statistical analysis, electrode-level results, and replication.

### Digital media and cerebellar development

Another set of notes describes a four-year longitudinal MRI cohort of 6,469 children with a mean baseline age of 9.9 years. It reports a small negative association between social-media use and cerebellar-volume development, a small positive association for video gaming, and no significant interaction for television or video viewing.

One possible hypothesis is that interactive games exercise sensorimotor prediction loops, whereas passive scrolling provides visual stimulation with less coordinated physical feedback. This explanation is plausible as a research question, but an observational association does not establish that media use caused the brain differences. Confounding, measurement quality, effect size, and developmental variability all matter.

### AI and “cognitive debt”

A further study described in the notes followed 54 participants over four months while they completed educational writing tasks using an LLM, a search engine, or no external tool. The notes report lower EEG connectivity in the LLM condition, weaker alpha- and beta-band engagement, reduced recall of produced text, and a lower sense of authorship.

The phrase **cognitive debt** captures a useful design concern. Technical debt appears when a shortcut improves short-term delivery while creating future maintenance costs. Cognitive debt may arise when a tool completes a reasoning task so fully that the user no longer performs the encoding, retrieval, and error correction needed for durable learning.

The analogy should not become a blanket rejection of AI. The important variable is how the tool is used. An LLM can replace thinking, but it can also elicit explanations, generate counterarguments, create practice questions, and provide feedback. Good human–AI systems should optimize not only immediate task performance but also long-term learning, ownership, and independent capability.

## Implications for AI research

Several broader lessons emerge:

1. **Model behavior across levels.** Neural mechanisms, individual cognition, social networks, and cultural norms constrain one another.
2. **Treat attention as social information.** Gaze, popularity, and emotional reactions influence what learners sample and value.
3. **Represent other agents’ latent states.** Effective social agents need uncertainty-aware models of goals, beliefs, and intentions.
4. **Distinguish copying an action from reproducing an outcome.** Imitation and emulation call for different learning objectives.
5. **Design feedback loops responsibly.** Variable rewards can sustain engagement while also encouraging compulsive behavior.
6. **Measure learning, not only output.** A system that improves an answer today may weaken recall, understanding, or agency tomorrow.

The most interesting connection between neuroscience and artificial intelligence is not that the brain is “just another neural network.” It is that both biological and artificial agents learn within feedback systems. Their attention, reward, memory, and behavior are shaped by other agents and by the environments that mediate interaction.

Understanding those feedback systems is essential if we want to build AI that participates in human social worlds without merely optimizing the most visible signal.
