# ClearPolicy project review script / Shopify demo

**Estimated time:** about 5 minutes 30 seconds, including the live demo.

This script gives a short explanation for listeners who have not seen the project presentation before, then moves quickly to implementation progress, validation limits, the live Shopify workflow, and next steps.

## Before presenting

1. In one PowerShell terminal, set `OPENAI_API_KEY` in the backend environment and start Flask with `python backend\app.py`. Keep the key on the server side.
2. In a second terminal, start the interface with `pnpm dev`.
3. Open the [Shopify Overall Privacy Policy](https://www.shopify.com/legal/privacy). Check its updated date and copy the main policy text. The excerpt on slide 5 comes from the version updated July 7, 2026. If the page has changed, update the excerpt and date on the slide before presenting.
4. Open the local Vite URL and paste the same Shopify policy text you copied. Do not select Try sample policy for this demo.
5. Confirm the analysis completes before presenting. Only submit policy text approved for this demonstration because ClearPolicy sends it to OpenAI.

## Slide-by-slide script

### Slide 1: Opening — Amon (0:15)

**Cue:** Briefly state the problem and project aim, then move into the review.

**Amon:** “Hi, we’re Amon, Anthony, and TJ. Privacy policies can be long and hard to scan. We built ClearPolicy to turn them into plain-language summaries with source quotations. Today we’ll cover what works, how we check the generated evidence, and what remains to evaluate. TJ will demo Shopify’s policy.”

### Slide 2: ClearPolicy in brief — Amon (0:30)

**Cue:** Name the system and its model once, then hand off to implementation status.

**Amon:** “ClearPolicy is a React and Flask app that sends policy text to GPT-6 Luna through OpenAI’s Responses API. It returns a plain-language summary, quoted details, wording to review, and reader questions. That is the context for today’s project update. Anthony will cover the implementation status.”

### Slide 3: Implementation status — Anthony (0:45)

**Cue:** Summarize the implemented workflow, backend safeguards, and the scope of existing tests.

**Anthony:** “The browser supports pasted text and plain-text upload, then displays the summary, quotations, review wording, and questions. The Flask endpoint validates requests and applies size, rate, and optional token controls. It calls GPT-6 Luna through OpenAI’s Responses API, requests a structured response, and filters evidence items whose excerpts are missing from the source. Our current tests use a stub analyzer. They cover the response contract and API behavior, but they do not call the live model or measure summary quality. That is the main gap between a working prototype and evidence about reliability.”

### Slide 4: Accuracy evidence and limits — TJ (0:40)

**Cue:** Separate the deterministic quote filter from the spot-check you will perform in the demo.

**TJ:** “The code has a narrow deterministic check. For every highlighted detail, it normalizes case and whitespace and checks whether the excerpt appears in the submitted policy. It drops an item when the excerpt is missing. During the demo I’ll compare one result with the full Shopify policy text. That is a spot-check of this example, not a measure of accuracy across policies. We have not completed a held-out evaluation with human reviewers, and the quote filter does not validate the meaning or completeness of the generated explanation.”

### Slide 5: Live app review — TJ (1:45)

**Cue:** Paste Shopify’s overall privacy policy, generate a result, and trace one returned detail to the cited source.

**Browser actions:**

- **Paste:** Paste the main text of Shopify’s overall Privacy Policy from the official page.
- **Generate:** Select Create summary and wait for the live result.
- **Trace:** Compare one returned explanation and excerpt with the same policy copy. Then show review wording, reader questions, and the disclaimer.

**TJ:** “I’ll use the main text of Shopify’s overall privacy policy from the official page linked on this slide. I’ll paste it into the app and generate a result. GPT-6 Luna chooses details using our prompt: it looks for useful points about data collection, use or sharing, retention, and reader choices. It can also flag broad, unclear, or consequential wording. Each highlighted item includes a quote, and the backend removes it if that quote does not appear in the policy. This confirms quote presence, not whether the explanation is right or complete. I’ll show one returned detail and compare it with the original policy, then finish with the reader questions and disclaimer. If the retention excerpt on this slide does not appear in the result, I’ll trace a different returned item instead.”

### Slide 6: ClearPolicy vs. ChatGPT — TJ (0:40)

**Cue:** Frame the difference as application behavior around the model, not a claim of superior model accuracy.

**TJ:** “A person can ask ChatGPT for a similar summary, and a careful prompt can request the same sections. ClearPolicy packages the task into a repeatable interface and response format. Its backend also filters out evidence excerpts that do not appear in the submitted policy. ClearPolicy still uses OpenAI. The app adds workflow and source filtering, while a human still needs to review meaning and completeness.”

### Slide 7: Next: quality evaluation — Anthony (0:40)

**Cue:** End with a concrete evaluation plan and the deployment review still required.

**Anthony:** “The next milestone is a held-out set of policies with expert-reviewed reference summaries. We should score whether claims are supported, whether important details are omitted, whether quotations are accurate, how readable the result is, and whether it adds unsupported claims. We should also review privacy and access controls before any broader deployment. That evaluation would tell us much more than quote matching alone. Thank you.”

## Speaker split

- **Amon:** Slides 1–2, project opening and product flow.
- **Anthony:** Slides 3 and 7, project status and next steps.
- **TJ:** Slides 4–6, accuracy checks, live demo, and the ChatGPT comparison.

## Timing

The speaking parts total about 5 minutes 15 seconds. Allow a few seconds for handoffs and for the live result to load.
