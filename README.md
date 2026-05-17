# AI Brand Assistant

An early-stage open-source creative AI assistant for designers, brand builders, and ecommerce creatives.

AI Brand Assistant is intended to help creative professionals use AI more effectively during the early stages of brand and campaign development. The project focuses on practical idea generation for brand strategy, visual identity exploration, ecommerce campaigns, social content, and image or video prompt writing.

> This project is in an early public stage. The current repository provides documentation, prompt examples, and a simple starter interface. It is not a finished product or a production-ready design platform.

## Purpose

Designers and ecommerce teams often need to explore many creative directions quickly while still keeping brand thinking clear and intentional. AI Brand Assistant is being built as a structured creative companion that can help users move from a vague idea to useful creative starting points.

The project aims to support:

- Brand strategy exploration
- Color palette generation
- Typography pairing ideas
- Logo direction brainstorming
- Visual identity concepts
- Ecommerce banner concepts
- Social media content ideas
- AI image and video prompt generation

## Who It Is For

- Brand designers exploring early identity directions
- Ecommerce creatives planning product campaigns
- Social media designers developing campaign concepts
- Freelancers preparing client moodboards or creative options
- Founders who need clearer creative direction before hiring a team
- AI-curious designers who want more structured prompting workflows

## Current Status

This repository is an early-stage foundation. It includes:

- Project documentation
- Contribution guidelines
- A roadmap for future development
- An example prompt library
- A simple starter app structure

The product concept is still evolving, and many planned features are not implemented yet.

## Planned Features

- Guided brand strategy generator
- Brand personality and tone-of-voice helper
- Color palette suggestions with usage notes
- Typography pairing recommendations
- Logo direction and visual identity idea generation
- Ecommerce banner concept generator
- Social media campaign idea generator
- Image prompt and video prompt builder
- Saved brand profiles
- Exportable creative briefs
- Designer-friendly prompt templates

See [ROADMAP.md](ROADMAP.md) for more detail.

## Starter App

The repository includes a small static prototype in the `app/` folder. It demonstrates how a future interface could organize brand inputs, creative request types, and generated prompt drafts.

To try it locally:

1. Open `app/index.html` in a browser.
2. Fill in the brand fields.
3. Choose a creative task.
4. Generate a structured starter prompt.

This prototype does not call an AI model yet. It creates editable prompt drafts in the browser so contributors can understand the intended product flow.

## Repository Structure

```text
.
├── app/
│   ├── index.html
│   ├── script.js
│   └── styles.css
├── docs/
│   ├── PROMPT_LIBRARY.md
│   ├── PROJECT_OVERVIEW.md
│   └── USE_CASES.md
├── .github/
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.md
│       └── feature_request.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
└── ROADMAP.md
```

## Use Cases

### Brand Strategy

Generate early positioning ideas, audience descriptions, value propositions, tone-of-voice directions, and messaging themes.

### Visual Identity Exploration

Explore color palette directions, typography pairings, graphic styles, logo concepts, and moodboard language.

### Ecommerce Creative

Create campaign angles, product banner concepts, seasonal promotion ideas, and marketplace listing creative directions.

### Social Media Content

Brainstorm post concepts, carousel themes, short-form video ideas, launch content, and brand storytelling prompts.

### AI Image and Video Prompting

Draft structured prompts for image and video tools with details for subject, composition, lighting, style, mood, and brand context.

See [docs/USE_CASES.md](docs/USE_CASES.md) for more detailed workflow examples.

## Example Prompt

```text
Act as a senior brand strategist and visual identity designer.

Brand: A sustainable skincare brand for busy professionals.
Audience: Women aged 25-40 who want simple, effective, low-waste routines.
Goal: Generate three distinct visual identity directions.

For each direction, include:
- Brand personality
- Color palette
- Typography style
- Logo direction
- Photography style
- Ecommerce banner concept
- AI image prompt
```

More examples are available in [docs/PROMPT_LIBRARY.md](docs/PROMPT_LIBRARY.md).

## Contributing

Contributions are welcome. This project is especially open to:

- Prompt examples
- Documentation improvements
- UX ideas
- Starter interface improvements
- Brand strategy workflows
- Design system suggestions
- Responsible AI guidance for creative work

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Project Principles

- Be useful to real creative workflows
- Keep prompts structured and editable
- Avoid replacing designers; support their thinking
- Be transparent about project maturity
- Favor practical examples over vague AI hype
- Make the project approachable for beginners

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
