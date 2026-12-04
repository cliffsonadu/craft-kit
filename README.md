# craft-kit

Unstyled, accessible React components on [Base UI](https://base-ui.com), published as a [shadcn](https://ui.shadcn.com) registry.

Every colour, font, radius, shadow and timing is a `--ck-*` CSS variable that each project sets for itself. The kit carries behaviour and craft (focus, keyboard, swipe, motion timing, layout stability), never a look. Each project brings its own design.

## Components

| Component | What it is |
|---|---|
| `button` | Primary, secondary, ghost and danger variants. Loading keeps the label. Press feedback at scale 0.97. |
| `dialog` | Centred dialog. Use inline UI or a popover first when the task is small. |
| `drawer` | Swipe to dismiss side panel or bottom sheet. |
| `menu` | Dropdown menu that scales from its trigger. |
| `popover` | Small edits and details next to the trigger. |
| `tooltip` | Grouped delay. A last resort after visible labels. |
| `tabs` | Sliding indicator. |
| `field` | Label, input, description and errors wired together. 16px minimum input text. |
| `switch` | Label and control share one hit target. |
| `skeleton` | Sized to the final content so nothing shifts. |
| `toast` | Stacked and swipeable. Prefer inline confirmation. |
| `command-menu` | Cmd or Ctrl + K, built on cmdk. Opens without animation because it is used constantly. |

## Install into a project

In a project set up with shadcn (`npx shadcn@latest init`, Base UI base):

```bash
npx shadcn@latest add https://raw.githubusercontent.com/cliffsonadu/craft-kit/main/public/r/button.json
```

This also installs `styles/craft-kit.css` and `styles/craft-kit-tokens.css`. Import both once, after your global styles, then fill in the tokens file with this project's values.

## Theming

`craft-kit-tokens.css` lists every variable. Set them from the project's brief. Do not paste values from another project. Anything left out falls back to a neutral, unbranded default.

Motion defaults follow Emil Kowalski's published standards: strong ease out for enter and exit, UI under 300ms, never animating from scale 0, opacity only under `prefers-reduced-motion`.

## Develop

```bash
npm install
npm run dev            # playground at demo/
npm run typecheck
npm run registry:build # rebuilds public/r from registry.json
```

## Figma

Matching components live in the "Craft Kit" section of the Components page in the Figma file "Cliffson Design System and Content Workspace" (https://www.figma.com/design/gIdpZT794wUKO8ZFEC5nK8). Each component's description names its source file here, and a "Craft Kit" variable collection mirrors the --ck-* tokens. Figma Code Connect needs an Organization or Enterprise plan, so the link between Figma and code is by name for now.

## Rules the kit follows

- Behaviour from Base UI. No hand rolled focus traps, menus or dialogs.
- Every interactive part has focus visible, active and disabled states. Hover effects only on fine pointers.
- No layout shift, no animated icons, no decorative motion.
- Animate transform and opacity only, with explicit transition properties.

MIT licence.
