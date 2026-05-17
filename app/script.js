const form = document.querySelector("#brand-form");
const output = document.querySelector("#prompt-output");
const copyButton = document.querySelector("#copy-button");

const taskInstructions = {
  strategy: [
    "Generate 3 distinct brand strategy directions.",
    "For each direction, include positioning, audience insight, emotional benefit, functional benefit, personality, tone of voice, and tagline ideas."
  ],
  palette: [
    "Generate 4 color palette concepts.",
    "For each palette, include a palette name, primary color, secondary colors, accent color, neutral colors, usage notes, and emotional impression."
  ],
  typography: [
    "Generate 5 typography pairing concepts.",
    "For each pairing, include heading style, body style, optional accent style, personality, best use cases, and accessibility considerations."
  ],
  logo: [
    "Generate 6 logo direction ideas.",
    "For each idea, include concept name, symbol or wordmark direction, shape language, typography direction, practical use cases, and what to avoid."
  ],
  banner: [
    "Generate 5 ecommerce banner concepts.",
    "For each concept, include campaign angle, headline, supporting copy, visual composition, product placement, CTA, and an AI image prompt."
  ],
  social: [
    "Generate 10 social media content ideas.",
    "For each idea, include format, hook, visual concept, caption angle, CTA, and suggested AI image or video prompt."
  ],
  image: [
    "Write 5 AI image prompts for this brand.",
    "Each prompt should include subject, environment, composition, lighting, color mood, styling details, camera framing, and negative prompt suggestions."
  ],
  video: [
    "Write 5 AI video prompt concepts for this brand.",
    "Each concept should include hook, scene sequence, camera movement, lighting, motion direction, on-screen text, and CTA."
  ]
};

function fallback(value, placeholder) {
  return value.trim() || placeholder;
}

function buildPrompt(formData) {
  const brand = fallback(formData.get("brand"), "[Describe the brand or product]");
  const audience = fallback(formData.get("audience"), "[Describe the target audience]");
  const tone = fallback(formData.get("tone"), "[Describe the desired tone]");
  const goal = fallback(formData.get("goal"), "[Describe the creative goal]");
  const task = formData.get("task");
  const instructions = taskInstructions[task] || taskInstructions.strategy;

  return `Act as a senior brand strategist, creative director, and visual identity designer.

Brand or product:
${brand}

Target audience:
${audience}

Desired tone:
${tone}

Creative goal:
${goal}

Task:
${instructions[0]}

Output requirements:
${instructions[1]}

Please keep the ideas practical, original, and suitable for a designer or ecommerce creative to refine. Avoid claiming the concepts are final brand decisions.`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.textContent = buildPrompt(new FormData(form));
});

copyButton.addEventListener("click", async () => {
  const text = output.textContent;

  if (!text || text.startsWith("Fill in")) {
    return;
  }

  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
  } else {
    const temporaryField = document.createElement("textarea");
    temporaryField.value = text;
    temporaryField.setAttribute("readonly", "");
    temporaryField.style.position = "absolute";
    temporaryField.style.left = "-9999px";
    document.body.appendChild(temporaryField);
    temporaryField.select();
    document.execCommand("copy");
    document.body.removeChild(temporaryField);
  }

  copyButton.textContent = "Copied";

  window.setTimeout(() => {
    copyButton.textContent = "Copy";
  }, 1600);
});
