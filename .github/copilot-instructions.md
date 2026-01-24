The repository is a minimal static web assignment using d3.js to draw simple primitives.

Keep guidance short, concrete, and tied to the files in this repo so an AI coding agent can be productive immediately.

1. Big picture
- Single-page static visualization: edit `index.html`. There is no build system or server-side code.
- Visualization library: d3 v7 is pulled from CDN in `index.html` (script tag: `https://cdn.jsdelivr.net/npm/d3@7`).
- Hosting: students are expected to publish via GitHub Pages (gh-pages matching `main`) — README.md contains the gh-pages instructions and submission naming scheme.

2. Where to make changes
- Primary file: `index.html` — it contains a `div#container` and an in-page script placeholder. Add an `<svg>` inside `#container` and append primitives with d3.
- README.md documents requirements (four primitive types, attribution for borrowed/AI code, testing in Chrome). Respect the attribution policy when using external or AI-generated snippets.

3. Repo-specific conventions and constraints
- This is an assignment scaffold. Keep edits to `index.html` and `README.md` only unless you add assets (images, CSS) — then update README with links and attributions.
- Attribution rule: if code originates from external sources or AI generation, add a clear comment and a short note in `README.md` describing the source and non-trivial changes.
- Grading note (from README): ensure visuals include circles, rectangles, lines, and paths/polygons and test in Google Chrome.

4. Quick start (what to run)
- There is no build step. To iterate locally either:
  - Open `index.html` directly in Chrome (may block module/CORS behaviors); or
  - Start a simple local server (recommended) from the repo root:

    python3 -m http.server 8000

  then open `http://localhost:8000/index.html` in Chrome.

5. Common patterns & examples (copy into `index.html` script)
- Minimal SVG setup with d3 v7:

```js
const svg = d3.select('#container')
  .append('svg')
  .attr('width', 800)
  .attr('height', 600);

// rectangle
svg.append('rect').attr('x',20).attr('y',20).attr('width',100).attr('height',50).attr('fill','steelblue');

// circle
svg.append('circle').attr('cx',200).attr('cy',50).attr('r',25).attr('fill','tomato');
```

6. Issues observed (so the agent knows what to fix)
- `index.html` currently contains nested/malformed `<script>` tags and an empty module tag; fix the script block before adding code. Example: use a single `<script>` that either imports d3 via CDN (non-module) or uses `type="module"` correctly and avoid nested `<script>` tags.

7. Safety and attribution for AI changes
- README explicitly requires identifying AI-generated code. When the agent inserts or suggests code that came from external examples or auto-generated sources, add a comment at the top of `index.html` and add a short section in `README.md` describing the origin and changes.

8. What to avoid
- Do not change grading/instruction text in README.md unless explicitly requested by the student or instructor.
- Avoid introducing build tools (webpack, bundlers) — this assignment expects plain static HTML/CSS/JS.

If any of these sections are unclear or you want the instructions to emphasize other parts (tests, CSS, accessibility), tell me which area to expand and I will iterate.
