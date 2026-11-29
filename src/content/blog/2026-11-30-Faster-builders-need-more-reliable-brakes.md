---
title: "Faster builders need more reliable brakes."
description: "If agents are going to do more of the work, the rules around them matter more than the agents themselves. Here's what I've learned trying to build those rules."
date: 2026-11-30
category: engineering
tags: [ai, agents, engineering-leadership, governance, flow]
---

In my last post, I ended on the question I keep coming back to: *what is the work waiting for after this step?*

Since then, I've been asked the obvious follow-up a few times. "OK, so if waiting is the problem, can't we just get agents to do the waiting bits too?"

It's a fair question, and honestly, it's the one I've been spending most of my brain-space on.

## More agents, more queue

Here's the trap. Agents are the most powerful step-accelerator we've ever had. If a faster step just gives the queue a head start, then lots of agents producing lots of work, quickly, gives the queue a *very* big head start.

More pull requests. More changes waiting for review. More things that someone, somewhere, has to approve before they go anywhere. More requirements required!

So I don't think the interesting question is "what can an agent do?". If LinkedIn influencers and pithy internet blogposts (like this one) have shown us anything, it's that "agents" can do a lot. The interesting question is: *what would have to be true **for me**, to trust an agent to do it without someone watching?*

## The agent changes. The rules don't

Here's the thing that doesn't get much airtime: the agent is the part that changes fastest. The model you pick today will be replaced. The framework will have a new major version. The prompt you spent days tuning will behave a bit differently on the next release, or next week, or even on the next turn - for no (visible) reason.

What doesn't change much is everything around it:

- Who's allowed to approve what?  
- Which changes are actually risky?  
- Where data is allowed to live?  
- What "done" actually means!  

That's where I've ended up putting most of my effort. Not into a cleverer agent, but into a *harness* around it - a layer of plain, boring, predictable code that decides what an agent's work has to prove before it goes anywhere.

The way I've been describing it to colleagues: a governance layer around builders. The builders might be agents, people or (most likely/potentially/hopefully) both. The harness doesn't really care which. It cares whether the work passed the checks, and whether the right people signed it off.

## Rules belong in code, not prompts

If there's one idea I want people to take from this, it's this one:

> Use models for judgement calls.
> Use deterministic code for rules.

If a decision has a right answer, it shouldn't live in a prompt. "Does this change need a security review?" "Has every step got an owner?" "Is this data staying in the right region?" Those have "right" answers. Write them down as code, test them, and let them give the same answer every time. Deterministic outputs beat probabilistic guesses every time.

The gate that decides whether something can merge never asks a model. Same inputs, same answer. You can test it, you can explain it to an auditor, and it never has a bad day.

I've passed that tip on to a few people building their own agents and skills this year, and the feedback has been consistent: when the "has a right answer" steps call a script instead of asking the model, things get noticeably more reliable. Not cleverer. Just more predictable. And predictable is *exactly* what you want here.

## This is where the waiting comes back in

Remember the approvals and hand-offs that were eating so much of the elapsed time? A lot of that waiting exists because every change gets roughly the same treatment, regardless of risk.

Once the rules are code, that can change. A harness can look at *what* changed and work out how much ceremony it deserves. A documentation fix or a new test can move with a light touch. A change to the environment an agent runs in, or to the harness itself, goes straight to the people who need to see it - multiple teams, if that's what the risk profile or organisation calls for.

Anything genuinely new (a new model, a new external service, a new place data is stored) adds the right reviewer automatically. Importantly, those checks only ever *add* people. They never approve anything on their own, and they don't quietly block things either. Their job is to make sure the right human sees the change, not to replace them.

And one rule I won't bend on: whatever built the change doesn't get to review it. That's obvious for people - remember the "four eyes" principle? It's weirdly easy to forget when it's two agents, or just the same model with a different prompt. That's not a review, that's just an overly complimentary mirror.

## The harness has to earn trust too

If the harness is making these decisions, it needs to be tested like anything else. So every change to a prompt, a model, a skill or a rule goes through a set of evaluations before it's merged. Did it pick the right level of risk? The right reviewers? The right outcome?

If someone "improves" a prompt and suddenly risky changes start looking low-risk, a test should go red in pipelines, not Production.

And when something's unclear, the answer is "no, ask a human". No silent fallbacks. No best effort.

## The honest bit

Everything above started from theory, documentation and my own scars. It hadn't been tested against real work. So I put it in front of a client team who'd actually have to live with it, and told them exactly that.

Their feedback reshaped it within a day. The biggest lesson: I'd blurred the *harness* (the checks, gates and approvals) together with the *delivery process* (how an idea gets to production, involving product managers, designers and security people who'll never open a terminal). Those are different things.

Some waiting is legitimate - a proper security review might genuinely take days. A harness is the wrong place to hold that open. A workflow tool that people can actually see and use is much better at that. The harness should just answer the hard questions, quickly and consistently: *does this pass?* and *who needs to approve it?*

The one thing that must not happen: an approval somewhere else quietly replacing the merge gate. Otherwise you've just built a very elegant way around your own controls.

It works end-to-end as a demo. It isn't running real work yet. And my favourite blocker so far has nothing to do with AI at all: it's authentication. Some problems never change!

## So, where to from here?

I've come to think that putting agents into the flow is less of an AI problem and more of a governance one. The agents are the easy bit to demo. The rules around them decide whether the work gets anywhere sooner, or just piles up faster.

So my question has shifted again. It's not "what can this agent do?" It's:

> **What would have to be true for me to trust this without watching it?**

If nobody can answer that one, more agents will give the queue a bigger head start and a huge backlog of reviews waiting for your attention.
