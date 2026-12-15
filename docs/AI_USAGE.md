# AI usage

> **Write this file yourself, in your own words.** No AI drafting, rewriting or polishing; a spellchecker is fine. See the AI policy in `BRIEF.md`.

This is a key part of the submission that we read closely. Remember ...

> **We are not testing whether you used AI. We are testing how you directed it.**

Keep each bullet specific. "I used Cursor for 40% of the code" is not useful. "I asked Cursor to migrate the emails panel; it matched the colours but hard-coded the spacing; I swapped in the spacing tokens and measured the result against the reference in DevTools" is.

AI tools can't see what you see. Tell us how you checked their visual claims: DevTools measurements, screenshots side by side with the reference, the Performance panel.

## Delegated

What I delegated and gave to AI to implement wholesale, and how I checked the result. 1–2 sentences each.

- I delegated /trades/[id] page migration to Gemini Neon. It did the migration to a solid level right away by refining the use of styles, updating the notes panel, and adding empty states. Updating the email cards took another iteration, which included adding toggle behaviour. Gemini Neon also helped with fast fixes for /trades page.
- I used Gemini Neon to check AUDIT findings, and it found more things, which I described separately in "AI findings" sections. 

## Overrode (this is important to us)

Where I rejected or reworked AI output. For each: include what it suggested, what I did instead, and why. Be specific: values beat adjectives. Include any time it said something matched the reference and it didn't.

- Initially I used GPT-6 Luna for checking my findinds. I did not agree with some of the observations regarding these findings, because it seemed that the model lacked a more comprehensive understanding of the overall picture.
- From a code perspective, a solid job was done. I hardly had to change anything.

## Misled

Where AI led me down a wrong path before I caught it, for example a token that doesn't exist in `tokens.css`, a match it claimed without rendering anything, or a library the brief rules out. How I noticed. Roughly what it cost me in terms of time.

- I would say that I was given the wrong direction during the audit planning stage, which took up more of my time than if I had followed the specific components outlined in the assignment from the start.

## Next time

Things I'd do differently on my next AI-assisted task, based on what I've learned from working on this test.

- Most likely, I’ll choose a high-quality model to work with right from the start. My previous experiences with GPT have been similarly frustrating. A considerable amount of effort goes into clearing up misunderstandings and setting strict boundaries to achieve certain results. 
