import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

process.env.RUNTIME_NODE_MODULES = "C:\\Program Files\\WindowsApps\\OpenAI.CodexPrimaryRuntime.v26-1112-737-0_26.1112.737.0_x64__3k8sg7r9htsxt\\dependencies\\node\\node_modules";
process.env.RUNTIME_PYTHON = "C:\\Program Files\\WindowsApps\\OpenAI.CodexPrimaryRuntime.v26-1112-737-0_26.1112.737.0_x64__3k8sg7r9htsxt\\dependencies\\python\\python.exe";

const workspaceDir = "C:\\Users\\taylo\\Desktop\\Comp-496---TJ-Anthony-Amon-Prema";
const skillDir = "C:\\Users\\taylo\\.codex\\plugins\\cache\\openai-primary-runtime\\presentations\\26.1112.11217\\skills\\presentations";
const tmpDir = path.join(workspaceDir, "tmp", "presentation-build");
const outputDir = path.join(workspaceDir, "output", "presentation");
const draftPath = path.join(tmpDir, "clearpolicy-ta-review-v2-draft.pptx");
const finalPath = path.join(outputDir, "ClearPolicy_TA_Review_GPT6_Luna_v2.pptx");
const scriptPath = path.join(outputDir, "ClearPolicy_TA_Review_GPT6_Luna_v2_Script.md");

const { finalizePresentation, resolvePresentationFont } = await import(
  pathToFileURL(path.join(skillDir, "container_tools", "artifact_tool_utils.mjs")).href
);
const font = resolvePresentationFont();

const C = {
  ink: "#20262E",
  muted: "#69747A",
  paper: "#F8F9F6",
  white: "#FFFFFF",
  green: "#1B6B57",
  greenDark: "#145543",
  greenPale: "#EAF3EE",
  sand: "#F3F0E7",
  red: "#A8443C",
};

const presentation = Presentation.create({ slideSize: { width: 1280, height: 720 } });

function text(slide, name, x, y, w, h, value, options = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name,
    position: { left: x, top: y, width: w, height: h },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    typeface: font,
    fontSize: options.size ?? 24,
    color: options.color ?? C.ink,
    bold: options.bold ?? false,
    italic: options.italic ?? false,
    alignment: options.align ?? "left",
    verticalAlignment: options.valign ?? "top",
    wrap: "wrap",
    autoFit: "none",
    insets: 0,
  };
  return shape;
}

function addSlide(title, speaker, timing, background = C.paper) {
  const slide = presentation.slides.add();
  slide.background.fill = background;
  text(slide, "speaker-and-timing", 72, 34, 500, 26, `${speaker.toUpperCase()} / ${timing}`, {
    size: 17,
    bold: true,
    color: background === C.greenDark ? "#B9DCCF" : C.green,
  });
  if (title) text(slide, "slide-title", 72, 72, 1136, 72, title, { size: 56, bold: true });
  return slide;
}

const sections = [
  {
    title: "Opening",
    speaker: "Amon",
    time: "0:15",
    cue: "Briefly state the problem and project aim, then move into the review.",
    words: "Hi, we’re Amon, Anthony, and TJ. Privacy policies can be long and hard to scan. We built ClearPolicy to turn them into plain-language summaries with source quotations. Today we’ll cover what works, how we check the generated evidence, and what remains to evaluate. TJ will demo Shopify’s policy.",
  },
  {
    title: "ClearPolicy in brief",
    speaker: "Amon",
    time: "0:30",
    cue: "Name the system and its model once, then hand off to implementation status.",
    words: "ClearPolicy is a React and Flask app that sends policy text to GPT-6 Luna through OpenAI’s Responses API. It returns a plain-language summary, quoted details, wording to review, and reader questions. That is the context for today’s project update. Anthony will cover the implementation status.",
  },
  {
    title: "Implementation status",
    speaker: "Anthony",
    time: "0:45",
    cue: "Summarize the implemented workflow, backend safeguards, and the scope of existing tests.",
    words: "The browser supports pasted text and plain-text upload, then displays the summary, quotations, review wording, and questions. The Flask endpoint validates requests and applies size, rate, and optional token controls. It calls GPT-6 Luna through OpenAI’s Responses API, requests a structured response, and filters evidence items whose excerpts are missing from the source. Our current tests use a stub analyzer. They cover the response contract and API behavior, but they do not call the live model or measure summary quality. That is the main gap between a working prototype and evidence about reliability.",
  },
  {
    title: "Accuracy evidence and limits",
    speaker: "TJ",
    time: "0:40",
    cue: "Separate the deterministic quote filter from the spot-check you will perform in the demo.",
    words: "The code has a narrow deterministic check. For every highlighted detail, it normalizes case and whitespace and checks whether the excerpt appears in the submitted policy. It drops an item when the excerpt is missing. During the demo I’ll compare one result with the full Shopify policy text. That is a spot-check of this example, not a measure of accuracy across policies. We have not completed a held-out evaluation with human reviewers, and the quote filter does not validate the meaning or completeness of the generated explanation.",
  },
  {
    title: "Live app review",
    speaker: "TJ",
    time: "1:45",
    cue: "Paste Shopify’s overall privacy policy, generate a result, and trace one returned detail to the cited source.",
    words: "I’ll use the main text of Shopify’s overall privacy policy from the official page linked on this slide. I’ll paste it into the app and generate a result. GPT-6 Luna chooses details using our prompt: it looks for useful points about data collection, use or sharing, retention, and reader choices. It can also flag broad, unclear, or consequential wording. Each highlighted item includes a quote, and the backend removes it if that quote does not appear in the policy. This confirms quote presence, not whether the explanation is right or complete. I’ll show one returned detail and compare it with the original policy, then finish with the reader questions and disclaimer. If the retention excerpt on this slide does not appear in the result, I’ll trace a different returned item instead.",
    demo: [
      ["Paste", "Paste the main text of Shopify’s overall Privacy Policy from the official page."],
      ["Generate", "Select Create summary and wait for the live result."],
      ["Trace", "Compare one returned explanation and excerpt with the same policy copy. Then show review wording, reader questions, and the disclaimer."],
    ],
  },
  {
    title: "ClearPolicy vs. ChatGPT",
    speaker: "TJ",
    time: "0:40",
    cue: "Frame the difference as application behavior around the model, not a claim of superior model accuracy.",
    words: "A person can ask ChatGPT for a similar summary, and a careful prompt can request the same sections. ClearPolicy packages the task into a repeatable interface and response format. Its backend also filters out evidence excerpts that do not appear in the submitted policy. ClearPolicy still uses OpenAI. The app adds workflow and source filtering, while a human still needs to review meaning and completeness.",
  },
  {
    title: "Next: quality evaluation",
    speaker: "Anthony",
    time: "0:40",
    cue: "End with a concrete evaluation plan and the deployment review still required.",
    words: "The next milestone is a held-out set of policies with expert-reviewed reference summaries. We should score whether claims are supported, whether important details are omitted, whether quotations are accurate, how readable the result is, and whether it adds unsupported claims. We should also review privacy and access controls before any broader deployment. That evaluation would tell us much more than quote matching alone. Thank you.",
  },
];

// Slide 1: minimal cover.
{
  const slide = presentation.slides.add();
  slide.background.fill = C.greenDark;
  text(slide, "cover-course", 82, 74, 700, 34, "COMP 496 / PROJECT REVIEW", {
    size: 20,
    bold: true,
    color: "#B9DCCF",
  });
  text(slide, "cover-name", 82, 204, 1060, 112, "ClearPolicy", {
    size: 84,
    bold: true,
    color: C.white,
  });
  text(slide, "cover-subject", 86, 328, 940, 62, "Progress, evidence, next steps", {
    size: 36,
    color: "#D8EAE2",
  });
  text(slide, "cover-team", 86, 604, 960, 42, "TJ     Amon     Anthony", {
    size: 24,
    color: C.white,
  });
  slide.speakerNotes.text = `${sections[0].speaker} / ${sections[0].time}\n\nCUE: ${sections[0].cue}\n\n${sections[0].speaker}: “${sections[0].words}”`;
  slide.speakerNotes.setVisible(true);
}

// Slide 2: concise project reminder and review agenda.
{
  const slide = addSlide(sections[1].title, sections[1].speaker, sections[1].time);
  text(slide, "scope-reminder-label", 76, 206, 400, 36, "ONE-SENTENCE REMINDER", {
    size: 19,
    bold: true,
    color: C.green,
  });
  text(slide, "scope-reminder", 76, 260, 1060, 118,
    "ClearPolicy sends privacy-policy text to GPT-6 Luna through OpenAI’s Responses API, then returns a structured summary with quoted evidence and review questions.",
    { size: 34, bold: true, color: C.ink });
  text(slide, "review-agenda-label", 76, 444, 400, 36, "TODAY’S REVIEW", {
    size: 19,
    bold: true,
    color: C.green,
  });
  text(slide, "review-agenda", 76, 500, 1080, 110,
    "Implementation progress\nAccuracy evidence and its limits\nLive workflow and next evaluation",
    { size: 24, color: C.muted });
  slide.speakerNotes.text = `${sections[1].speaker} / ${sections[1].time}\n\nCUE: ${sections[1].cue}\n\n${sections[1].speaker}: “${sections[1].words}”`;
  slide.speakerNotes.setVisible(true);
}

// Slide 3: implementation progress and the boundary of current test coverage.
{
  const slide = addSlide(sections[2].title, sections[2].speaker, sections[2].time);
  const columns = [
    {
      x: 76,
      heading: "USER FLOW",
      color: C.green,
      body: "Paste text or upload a .txt file\n\nReact interface displays summary, quotations, review wording, and questions",
    },
    {
      x: 468,
      heading: "BACKEND",
      color: C.green,
      body: "GPT-6 Luna via OpenAI Responses API\n\nRequest, size, and rate controls\n\nStructured output plus source quote filter",
    },
    {
      x: 860,
      heading: "TEST COVERAGE",
      color: C.red,
      body: "Contract and API behavior tests use a stub analyzer\n\nThey do not call the live model\n\nNo quality benchmark yet",
    },
  ];
  columns.forEach((item, index) => {
    text(slide, `status-heading-${index}`, item.x, 202, 325, 42, item.heading, { size: 20, bold: true, color: item.color });
    text(slide, `status-body-${index}`, item.x, 266, 330, 302, item.body, { size: 23, color: C.ink });
  });
  text(slide, "prototype-status", 76, 614, 1120, 40, "Current stage: a functional classroom prototype. Model quality remains unmeasured.", {
    size: 22,
    bold: true,
    color: C.greenDark,
  });
  slide.speakerNotes.text = `${sections[2].speaker} / ${sections[2].time}\n\nCUE: ${sections[2].cue}\n\n${sections[2].speaker}: “${sections[2].words}”`;
  slide.speakerNotes.setVisible(true);
}

// Slide 4: explain exactly what the current accuracy check establishes.
{
  const slide = addSlide(sections[3].title, sections[3].speaker, sections[3].time);
  const columns = [
    {
      x: 76,
      heading: "DETERMINISTIC FILTER",
      body: "Each evidence excerpt must appear in the submitted policy after case and whitespace normalization. The backend drops items without a match.",
    },
    {
      x: 468,
      heading: "LIVE SPOT CHECK",
      body: "TJ compares one generated claim and its excerpt with the same Shopify policy copy used in the app.",
    },
    {
      x: 860,
      heading: "NOT MEASURED YET",
      body: "Semantic accuracy and completeness across policies. No held-out expert-reviewed set has been evaluated.",
    },
  ];
  columns.forEach((item, index) => {
    text(slide, `check-heading-${index}`, item.x, 216, 324, 62, item.heading, { size: 20, bold: true, color: index === 2 ? C.red : C.green });
    text(slide, `check-body-${index}`, item.x, 296, 330, 205, item.body, { size: 24, color: C.ink });
  });
  text(slide, "evaluation-gap", 76, 590, 1128, 48, "Quote presence establishes traceability, not correctness.", {
    size: 23,
    bold: true,
    color: C.red,
  });
  slide.speakerNotes.text = `${sections[3].speaker} / ${sections[3].time}\n\nCUE: ${sections[3].cue}\n\n${sections[3].speaker}: “${sections[3].words}”`;
  slide.speakerNotes.setVisible(true);
}

// Slide 5: live demo plan and exact source wording for an optional trace.
{
  const slide = addSlide(sections[4].title, sections[4].speaker, sections[4].time);
  const steps = [
    ["01", "Paste", "Paste Shopify’s overall policy text."],
    ["02", "Generate", "Select Create summary and wait for results."],
    ["03", "Trace", "Compare a returned explanation and quote with the original text."],
  ];
  steps.forEach(([number, title, body], index) => {
    const y = 202 + index * 116;
    text(slide, `demo-number-${index}`, 80, y, 72, 42, number, { size: 26, bold: true, color: C.green });
    text(slide, `demo-heading-${index}`, 166, y, 370, 42, title, { size: 27, bold: true });
    text(slide, `demo-body-${index}`, 166, y + 49, 370, 62, body, { size: 21, color: C.muted });
  });
  text(slide, "sample-source-label", 654, 215, 520, 34, "SHOPIFY PRIVACY POLICY / SOURCE TEXT", {
    size: 18,
    bold: true,
    color: C.green,
  });
  text(slide, "sample-source-quote", 654, 270, 526, 188,
    "“We will retain your Personal Data only for as long as necessary...”",
    { size: 32, bold: true, color: C.greenDark });
  text(slide, "sample-source-note", 654, 486, 520, 85,
    "shopify.com/legal/privacy\nUpdated July 7, 2026",
    { size: 19, color: C.muted });
  text(slide, "shopify-policy-context", 80, 614, 1110, 38,
    "Overall Shopify policy. Audience-specific supplemental policies may also apply.",
    { size: 20, color: C.muted });
  const demoActions = sections[4].demo.map(([label, instruction]) => `${label}: ${instruction}`).join("\n");
  slide.speakerNotes.text = `${sections[4].speaker} / ${sections[4].time}\n\nCUE: ${sections[4].cue}\n\nBROWSER ACTIONS\n${demoActions}\n\n${sections[4].speaker}: “${sections[4].words}”\n\nSOURCE: Shopify Overall Privacy Policy, updated July 7, 2026: https://www.shopify.com/legal/privacy. The overall policy directs some audiences to supplemental privacy policies.`;
  slide.speakerNotes.setVisible(true);
}

// Slide 6: direct, qualified comparison with a regular ChatGPT prompt.
{
  const slide = addSlide(sections[5].title, sections[5].speaker, sections[5].time);
  text(slide, "comparison-intro", 76, 162, 1118, 66,
    "The distinction is in the application layer around the language model.",
    { size: 25, color: C.muted });
  text(slide, "chatgpt-heading", 76, 270, 486, 43, "A PLAIN CHATGPT PROMPT", {
    size: 20,
    bold: true,
    color: C.muted,
  });
  text(slide, "chatgpt-copy", 76, 326, 490, 214,
    "Flexible conversation\n\nSections depend on the prompt\n\nSource checking depends on the prompt and reader",
    { size: 25, color: C.ink });
  text(slide, "app-heading", 666, 270, 520, 43, "CLEARPOLICY", {
    size: 20,
    bold: true,
    color: C.green,
  });
  text(slide, "app-copy", 666, 326, 530, 214,
    "Dedicated privacy-policy flow\n\nConsistent sections on every result\n\nBackend filters excerpts missing from the input",
    { size: 25, color: C.ink });
  text(slide, "comparison-limit", 76, 596, 1120, 62,
    "Both can misread or omit details. Meaning and completeness still need a human check.",
    { size: 22, bold: true, color: C.greenDark });
  slide.speakerNotes.text = `${sections[5].speaker} / ${sections[5].time}\n\nCUE: ${sections[5].cue}\n\n${sections[5].speaker}: “${sections[5].words}”`;
  slide.speakerNotes.setVisible(true);
}

// Slide 7: proposed quality evaluation and close.
{
  const slide = addSlide(sections[6].title, sections[6].speaker, sections[6].time);
  const steps = [
    ["01", "Hold out policy examples", "Use a diverse set not used to refine the prompt."],
    ["02", "Compare against reviewers", "Check supported facts, omissions, quote accuracy, readability, and unsupported claims."],
    ["03", "Review deployment readiness", "Assess privacy, security, and access controls before wider use."],
  ];
  steps.forEach(([number, heading, body], index) => {
    const y = 198 + index * 121;
    text(slide, `next-number-${index}`, 80, y, 72, 42, number, { size: 24, bold: true, color: C.green });
    text(slide, `next-heading-${index}`, 166, y, 402, 42, heading, { size: 26, bold: true });
    text(slide, `next-body-${index}`, 598, y, 585, 72, body, { size: 22, color: C.muted });
  });
  text(slide, "closing-line", 80, 600, 1100, 52,
    "ClearPolicy is an educational reading aid, not legal advice or a compliance decision.",
    { size: 22, bold: true, color: C.greenDark });
  slide.speakerNotes.text = `${sections[6].speaker} / ${sections[6].time}\n\nCUE: ${sections[6].cue}\n\n${sections[6].speaker}: “${sections[6].words}”`;
  slide.speakerNotes.setVisible(true);
}

function scriptMarkdown() {
  const lines = [
    "# ClearPolicy project review script / Shopify demo",
    "",
    "**Estimated time:** about 5 minutes 30 seconds, including the live demo.",
    "",
    "This script gives a short explanation for listeners who have not seen the project presentation before, then moves quickly to implementation progress, validation limits, the live Shopify workflow, and next steps.",
    "",
    "## Before presenting",
    "",
    "1. In one PowerShell terminal, set `OPENAI_API_KEY` in the backend environment and start Flask with `python backend\\app.py`. Keep the key on the server side.",
    "2. In a second terminal, start the interface with `pnpm dev`.",
    "3. Open the [Shopify Overall Privacy Policy](https://www.shopify.com/legal/privacy). Check its updated date and copy the main policy text. The excerpt on slide 5 comes from the version updated July 7, 2026. If the page has changed, update the excerpt and date on the slide before presenting.",
    "4. Open the local Vite URL and paste the same Shopify policy text you copied. Do not select Try sample policy for this demo.",
    "5. Confirm the analysis completes before presenting. Only submit policy text approved for this demonstration because ClearPolicy sends it to OpenAI.",
    "",
    "## Slide-by-slide script",
    "",
  ];
  for (const [index, section] of sections.entries()) {
    lines.push(`### Slide ${index + 1}: ${section.title} — ${section.speaker} (${section.time})`, "");
    lines.push(`**Cue:** ${section.cue}`, "");
    if (section.demo) {
      lines.push("**Browser actions:**", "");
      for (const [label, instruction] of section.demo) lines.push(`- **${label}:** ${instruction}`);
      lines.push("");
    }
    lines.push(`**${section.speaker}:** “${section.words}”`, "");
  }
  lines.push(
    "## Speaker split",
    "",
    "- **Amon:** Slides 1–2, project opening and product flow.",
    "- **Anthony:** Slides 3 and 7, project status and next steps.",
    "- **TJ:** Slides 4–6, accuracy checks, live demo, and the ChatGPT comparison.",
    "",
    "## Timing",
    "",
    "The speaking parts total about 5 minutes 15 seconds. Allow a few seconds for handoffs and for the live result to load.",
    "",
  );
  return lines.join("\n");
}

await fs.mkdir(tmpDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });
await fs.writeFile(scriptPath, scriptMarkdown(), "utf8");

async function writeBlob(filePath, blob) {
  await fs.writeFile(filePath, new Uint8Array(await blob.arrayBuffer()));
}

for (const [index, slide] of presentation.slides.items.entries()) {
  const preview = await presentation.export({ slide, format: "png", scale: 1 });
  await writeBlob(path.join(tmpDir, `wrap-up-slide-${String(index + 1).padStart(2, "0")}.png`), preview);
}
const montage = await presentation.export({ format: "webp", montage: true });
await writeBlob(path.join(tmpDir, "wrap-up-montage.webp"), montage);

const draft = await PresentationFile.exportPptx(presentation);
await draft.save(draftPath);

const validation = await finalizePresentation({
  workspaceDir,
  candidatePath: draftPath,
  finalPath,
  pythonExecutable: "C:\\Program Files\\WindowsApps\\OpenAI.CodexPrimaryRuntime.v26-1112-737-0_26.1112.737.0_x64__3k8sg7r9htsxt\\dependencies\\python\\python.exe",
  integrityValidatorPath: path.join(skillDir, "container_tools", "inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(skillDir, "container_tools", "inspect_presentation_layout_geometry.py"),
  layoutArgs: ["--expected-slide-size-emu", "12192000,6858000", "--validate-bullet-geometry", "--validate-heading-fit"],
  explicitTotalSlideCount: 7,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  fontPolicy: { basis: "design", families: [font] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(tmpDir, "ta-review-gpt6-v2-validation-report.json"),
});

console.log(JSON.stringify({ font, finalPath, scriptPath, validation }, null, 2));
