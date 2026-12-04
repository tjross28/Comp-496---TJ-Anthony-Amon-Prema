# ClearPolicy project review script / Shopify demo

**Estimated time:** about 5 minutes, including the live demo.

This version assumes the professor already knows the project goal. Keep the opening and scope reminder brief, then focus on progress, current evidence, the live workflow, and the evaluation plan.

## Before presenting

1. In one PowerShell terminal, set `OPENAI_API_KEY` in the backend environment and start Flask with `python backend\app.py`. Keep the key on the server side.
2. In a second terminal, start the interface with `pnpm dev`.
3. Open the [Shopify Overall Privacy Policy](https://www.shopify.com/legal/privacy). Check its updated date and copy the main policy text. The excerpt on slide 5 comes from the version updated July 7, 2026. If the page has changed, update the excerpt and date on the slide before presenting.
4. Open the local Vite URL and paste the same Shopify policy text you copied. Do not select Try sample policy for this demo.
5. Confirm the analysis completes before presenting. Only submit policy text approved for this demonstration because ClearPolicy sends it to OpenAI.

## Slide-by-slide script

### Slide 1: Opening — Amon (0:15)

**Cue:** Acknowledge that the project goal is familiar and move directly to the review.

**Amon:** “Since you already know the project goal, I’ll keep the introduction brief. We’ll focus on implementation progress, what our current checks can establish, the live workflow, and the next evaluation step. TJ will run the demo.”

### Slide 2: Scope and review focus — Amon (0:25)

**Cue:** Give one-sentence context, then name what this review will cover.

**Amon:** “In one sentence, ClearPolicy is a React and Flask app that uses OpenAI to turn submitted privacy-policy text into a structured summary with quoted evidence and review questions. Today we’ll stay with what is implemented, how we check source support, and what we still need to measure.”

### Slide 3: Implementation status — Anthony (0:45)

**Cue:** Summarize the implemented workflow, backend safeguards, and the scope of existing tests.

**Anthony:** “The browser supports pasted text and plain-text upload. The Flask endpoint validates requests and applies size, rate, and optional token controls. It calls OpenAI with a structured response format, then filters evidence items whose excerpts are missing from the source. Our current tests use a stub analyzer. They cover the response contract and API behavior, but they do not call the live model or measure summary quality. That is the main gap between a working prototype and evidence about reliability.”

### Slide 4: Accuracy evidence and limits — TJ (0:40)

**Cue:** Separate the deterministic quote filter from the spot-check you will perform in the demo.

**TJ:** “The code has a narrow deterministic check. For every highlighted detail, it normalizes case and whitespace and checks whether the excerpt appears in the submitted policy. It drops an item when the excerpt is missing. During the demo I’ll compare one result with the full Shopify policy text. That is a spot-check of this example, not a measure of accuracy across policies. We have not completed a held-out evaluation with human reviewers, and the quote filter does not validate the meaning or completeness of the generated explanation.”

### Slide 5: Live app review — TJ (1:30)

**Cue:** Paste Shopify’s overall privacy policy, generate a result, and trace one returned detail to the cited source.

**Browser actions:**

- **Paste:** Paste the main text of Shopify’s overall Privacy Policy from the official page.
- **Generate:** Select Create summary and wait for the live result.
- **Trace:** Compare one returned explanation and excerpt with the same policy copy. Then show review wording, reader questions, and the disclaimer.

**TJ:** “I’ll use the main text of Shopify’s overall privacy policy from the official page linked on this slide. I’ll paste it into the app and generate a result. Then I’ll show the summary, select one detail the model actually returned, and compare its explanation and quoted excerpt with the original policy. I’ll finish with the review wording, reader questions, and disclaimer. If the retention excerpt on this slide does not appear in the result, I’ll trace a different returned item instead.”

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

The speaking parts total about 4 minutes 55 seconds. Allow a few seconds for handoffs and for the live result to load.
