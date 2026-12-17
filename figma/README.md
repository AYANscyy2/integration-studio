# Integration Studio — editable Figma design

This folder builds the concept design as **native, editable Figma layers** (auto layout, components, colour styles and text styles). Nothing is a flat image.

## Build it in Figma (about 2 minutes)

1. Open the **Figma desktop app**. Development plugins only run in the desktop app.
2. Open a new or empty design file.
3. Main menu → **Plugins → Development → Import plugin from manifest…** and pick `figma/plugin/manifest.json`.
4. Main menu → **Plugins → Development → Integration Studio — design builder**.
5. A new page called **Integration Studio · Concept design** appears. It contains:
   - `00 · Cover`, with principles, users and the legend
   - `01`–`08`, eight 1440 × 900 screens: Describe, Documentation discovery, Clarification, Visual workflow, Sandbox, Failure recovery, Approval, Results
   - A yellow notes card beside each screen. Each card says what is **Implemented**, **Simulated** or **Proposed**, plus the PM decision behind the screen
   - A `Components` sheet (buttons, status pills, labels), with `Studio/…` colour and text styles
6. Share it: **Share → Anyone with the link → can view**. Put that link in the submission.

The plugin has no network access. It only creates layers in the open file. The design uses Space Grotesk, Inter and JetBrains Mono (all free on Google Fonts). If one is missing, Inter is used instead.

## Fallbacks

- **html.to.design**: host or open `preview.html` and import it with the free html.to.design plugin. You also get editable layers this way.
- `png/` contains a PNG preview of every frame for the deck or email.

## How it is made

`spec.js` is the single source of the design. `render-html.js` turns it into `preview.html`, and the plugin (`plugin/code.js` = spec + `builder.js`) turns it into Figma nodes. `mock-test.js` runs the plugin against a strict mock of the Figma API. It hasn't been run inside Figma yet, so check the result once after the build.
