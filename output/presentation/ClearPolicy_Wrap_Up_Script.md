# ClearPolicy wrap-up presentation script

**Estimated time:** about 5 minutes 30 seconds, including the live demo.

## Before presenting

1. In one PowerShell terminal, set `OPENAI_API_KEY` in the backend environment and start Flask with `python backend\app.py`. Keep the key on the server side.
2. In a second terminal, start the interface with `pnpm dev`.
3. Open the local Vite URL and confirm that the sample policy can be analyzed before presenting.
4. Use the fictional sample policy. Do not paste text that should not be sent to OpenAI.

## Slide-by-slide script

### Slide 1: Opening — Amon (0:20)

**Cue:** Introduce the project and preview the wrap-up.

**Amon:** “Hi, we’re Amon, Anthony, and TJ. Our project is ClearPolicy, a classroom prototype that helps people read privacy policies in plain language. We’ll show what the app does today, how we check its generated text, and where it needs more evaluation. TJ will run the demo.”

### Slide 2: What ClearPolicy delivers — Amon (0:40)

**Cue:** Point across the three steps from policy text to results.

**Amon:** “A reader can paste a policy, upload a plain-text file, or load our fictional sample. The React interface sends the text to a Flask endpoint, which calls OpenAI’s Responses API with a fixed response schema. ClearPolicy returns a plain-language overview, details with source quotations, wording to review, and questions a reader may want to ask. Policy text goes to OpenAI with response storage disabled. The prototype does not save raw text in its own database or application logs.”

### Slide 3: Where the project stands — Anthony (0:45)

**Cue:** Explain what works now and separate API tests from model-quality evidence.

**Anthony:** “We have a working classroom prototype with a browser flow, a backend analysis path, and structured results. Our current tests use a stub analyzer to check the API contract and common request, access, and error behavior. They do not call the live model, so they do not measure summary accuracy. The next step is an evaluation set of policies that reviewers can check for factual support, omissions, quote accuracy, and readability.”

### Slide 4: How we check the generated text — TJ (0:40)

**Cue:** Describe the quote filter, then explain the human spot-check planned for the demo.

**TJ:** “Our automatic check is narrow. For each highlighted detail, the backend normalizes case and whitespace and checks that the quoted excerpt appears in the submitted policy. If it cannot find the excerpt, it drops that item. During the demo I’ll compare one generated statement with the full fictional sample and its source quote. That shows whether this example is traceable. It does not prove the explanation is correct or complete across policies. We have not run a held-out evaluation with human reviewers.”

### Slide 5: Live demo — TJ (1:30)

**Cue:** Load the fictional sample, generate results, and trace one displayed detail back to the source.

**Browser actions:**

- **Load:** Select Try sample policy and identify the text as fictional.
- **Generate:** Select Create summary and wait for the live result.
- **Trace:** Compare one returned explanation and excerpt with the original policy. Then show review wording, reader questions, and the disclaimer.

**TJ:** “This sample was written for the classroom demonstration and does not describe a real company. I’ll select Try sample policy and create a summary. First I’ll read one sentence from the overview. Then I’ll find a related item under Important details or Wording to review and compare its quotation with the original policy text. I’ll also point out the questions and the disclaimer. If the result does not mention the sharing example shown on this slide, I’ll use a different item that the app actually returned. This is a reading aid, so important details still need to be checked against the complete policy.”

### Slide 6: ClearPolicy vs. ChatGPT — TJ (0:45)

**Cue:** Describe the product difference without claiming ClearPolicy is inherently more accurate.

**TJ:** “Copying a policy into ChatGPT can also produce a summary, and a careful prompt can request similar sections. ClearPolicy packages this task into a repeatable input flow and returns the same sections each time. Its backend also checks that each displayed evidence excerpt appears in the submitted text. ClearPolicy still uses OpenAI, and the quote check does not verify whether an explanation is right or complete. The practical difference is the dedicated workflow and source-excerpt filter, not a guarantee of better answers.”

### Slide 7: What comes next — Anthony (0:35)

**Cue:** Close with the quality work needed before anyone relies on the prototype more broadly.

**Anthony:** “Our current result is a working classroom prototype. Before broader use, we need reviewers to compare its summaries with policies the team has not used to shape the prompt. They should check supported facts, missed details, quote accuracy, readability, and unsupported statements. We should also review data handling and access controls before any wider deployment. ClearPolicy helps readers get oriented. It is not legal advice or a compliance determination. Thank you.”

## Speaker split

- **Amon:** Slides 1–2, project opening and product flow.
- **Anthony:** Slides 3 and 7, project status and next steps.
- **TJ:** Slides 4–6, accuracy checks, live demo, and the ChatGPT comparison.

## Timing

The speaking parts total about 5 minutes 15 seconds. Allow a few seconds for handoffs and for the live result to load.
