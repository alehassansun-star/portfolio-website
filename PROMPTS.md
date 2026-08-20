## Prompt 1 (initial build — single comprehensive prompt)

Create a modern, premium, highly animated personal portfolio website for a
Software Engineer and Web Developer. The website should feel futuristic,
interactive, and visually unique, not like a normal simple portfolio.

[Dark theme with neon highlights, glassmorphism, animated backgrounds,
mouse-following spotlight effect, 3-section structure: Hero / About+Skills /
Projects+Contact, React + Tailwind CSS + Framer Motion, fully responsive,
at least 3 "extra unique features" like floating code snippets and animated
text reveal]

(Full prompt used verbatim — see PROMPTS.md in the repo for the complete
~120-line spec covering color palette, animation requirements, section-by-
section content, and technical requirements.)

## AI Assistance Summary

I used Gemini's web chat to generate the entire portfolio from a single,
detailed prompt rather than iterating turn-by-turn. The prompt specified the
tech stack (React, Tailwind CSS, Framer Motion), a 3-section structure (Hero,
About/Skills, Projects/Contact), a specific dark/neon color palette, and a
list of required animation and interaction patterns (spotlight cursor
effect, floating code snippets, glassmorphism cards, scroll animations).

Gemini returned a complete, working component breakdown in one response:
App.jsx (with the cursor-spotlight logic), Navbar.jsx, Hero.jsx, Skills.jsx,
and ProjectsContact.jsx — along with the Tailwind config needed for the
custom color palette (darkBg, neonBlue, neonPurple) and font family.

AI's role was almost the entire initial implementation: component structure,
animation logic (Framer Motion variants), Tailwind class composition for
the glassmorphism/neon aesthetic, and the responsive grid layouts. My role
was providing a precise enough spec that the output was usable near-
immediately, then reviewing, wiring the pieces together into a working
local build, and making manual adjustments (below).

## Manual Changes After Reviewing AI Output

1. **Profile image**: Replaced the placeholder avatar element in the Hero
   section with my own photo.

2. **Layout adjustment**: Rearranged the placement of elements in the
   generated layout (button/nav positioning) — the AI's default arrangement
   didn't match how I wanted the Hero section to read, so I repositioned
   them manually after reviewing the rendered output.
