# Content guide

How this portfolio is structured, and how to fill in the rest.

## Who reads this

Senior UI/UX designers and product design leads. They are usually busy and skeptical, and they read in two passes:

1. **Skim (30 seconds):** headline, summary cards, numbers, images. They decide here whether to keep reading.
2. **Read (5 minutes):** only if the skim made them curious. Now they look for *how you think*: your role, your decisions and why, the trade-offs, and what you learned.

So every page is built to work for both passes.

## The homepage story

| Section | Job it does |
| --- | --- |
| Hero | Who you are, in one sentence: your positioning. |
| What I bring | Three claims, each linked to the case studies that prove them. |
| Work, in 3 chapters | Turns six projects into one story: understanding people → research at scale → designing how teams use AI. |
| About | Your path as a story: psychology → research → design → systems → AI. |
| How I work | Your process, shown with real examples instead of only described. |

## The case study structure

Every case study follows the same order, so a reader always knows where they are:

1. **Headline:** the story in one line, ideally with tension (“35 skills and no map…”), not just the project name.
2. **Facts:** role, team, company, year, tools. *Role and team matter most to senior readers.*
3. **In 30 seconds:** problem → what I did → outcome. Someone who reads only this should still get the point.
4. **Context:** where this happened and why it mattered.
5. **The problem:** the real problem, often different from the first request.
6. **Moments:** 3–5 key steps. Each has a clear heading and, where it fits, a **Decision** box: what you chose, why, and the trade-off.
7. **Outcome:** numbers first, then what changed for people.
8. **Reflection:** what you learned, and what you would do differently.

## The yellow notes

- **✎ To write:** missing content that would make the story stronger. Most ask for things only you know: your role, a real moment, a trade-off, what happened after launch.
- **⚠ Check:** something in the original Framer content that looks inconsistent (for example, numbers that don’t add up). Please verify these before you present.

Use the **Notes on / Notes off** button in the top bar to show or hide them. To present, open any page with `?present` at the end of the address, for example `index.html?present`, and the notes are hidden.

## Writing tips (with the why)

- **Lead with the point.** Say the conclusion first, then explain. *Busy readers may stop after one sentence.*
  - Before: “Through a series of workshops and analysis, we found that naming mattered.”
  - After: “Naming mattered as much as the skills themselves.”
- **One idea per sentence.** If a sentence has more than one “and” or “which”, split it. *Shorter sentences are easier to read, and easier to say out loud when presenting.*
- **Say “I” for what you did and “we” for the team.** *Leads want to know exactly what you owned. Mixing them makes your role unclear.*
- **Use active verbs.** “I ran a survey”, not “a survey was conducted”. *Active voice shows who acted, and it is shorter.*
- **Make numbers concrete.** “35 skills became 24” is stronger than “31% fewer”. Use both when you can.
- **Name the trade-off.** “It wasn’t the most complete method, but it was practical.” *Admitting a limit shows judgement, and senior readers trust it more than claims of perfection.*
- **Don’t claim what you can’t show.** If you don’t have a number, use one real quote or one real moment instead.

## Editing the site

- Homepage: `index.html`
- Case studies: `work/*.html`. Text sits between the tags, for example `<p>your text</p>`.
- Look and feel: `css/site.css`
- Images: `assets/<case-study>/`
