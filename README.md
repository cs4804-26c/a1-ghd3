# Interactive Face Visualization - Assignment 1: Hello World with d3

## Project Description

This project creates an interactive stylized face using d3.js and SVG graphics. The visualization demonstrates fundamental data visualization principles and features various geometric primitives rendered with d3, including a randomized histogram visualization of hair.

## Graphics Primitives

This project successfully implements **five graphics primitive types** (exceeding the requirement of four):

1. **Polygons** - Head shape (hexagon), ears (triangles), nose (triangle)
2. **Rectangles** - Eye whites with rounded corners
3. **Circles** - Pupils 
4. **Lines** - Antennae (stroke-based line elements)
5. **Paths** - Mouth (quadratic curve using path element)
6. **Text** - "Pablo" name label with gradient fill

## Colors

The visualization employs a standardized palette of distinct colors:

- **lightgrey** - Primary fill for head and ears
- **maroon** - Outlines for head, ears, eyes, and nose + start color of name gradient
- **grey** - Nose fill
- **white** - Eye whites
- **navy** - Pupils + end color of name gradient
- **orange** - Mouth
- **forestgreen** - Antennae
- **black** - Hair (histogram bars)
- **brown** - Hair hover state

**Gradient:** A linear gradient from maroon to navy is applied to the "Pablo" text label, creating a smooth color transition from top left to bottom right.

## Live Visualization
http://avstoyanov.github.io/a1-ghd3-avstoyanov/index.html

## Technical Achievement Description

**Interactive Event-Driven Animations (12 points)**

I demonstrate advanced functionality through three event handlers:

1. **Pupil Hover Animation** - The pupils respond to mouse events with smooth scale transitions. When the mouse hovers over them, the pupils expand from 14px to 20px radius. When it leaves, they contract back.

2. **Wink Click Animation** - Clicking the eyes triggers an eyelid animation that:
   - Smoothly closes the clicked eye by reducing rectangle height from 60px to 10px
   - Simultaneously updates the clip path rectangle to maintain proper pupil clipping during animation
   - Re-opens the eye through a second transition back to full size
   - Uses `.interrupt()` to allow rapid successive clicks that restart the animation
   
This demonstrates advanced SVG clip path animation and chained transitions.

3. **Interactive Histogram** - Hair bars change color from black to brown on hover using event handlers. This combines d3 data binding with interactivity.

**Data Visualization Implementation (contributes to technical achievement)**

- Uses `d3.bin()` to generate histogram bins from 1000 samples of random data
- Applies polygon clipping to adapt the histogram to the character design

## Design Achievement Description

**Cohesive Visual Aesthetic with Strategic Color Theory (12 points)**

The design creates a unified, approachable character through deliberate color choices and visual hierarchy:

- The maroon outlines provide strong definition against the light grey faces, establishing clear visual boundaries
- The color state change during interaction (brown on hover) provides immediate visual feedback, making the interface feel responsive and interactive
- The histogram hair creates an artistic data visualization element that rewards exploration and engagement
- The interactive eyes add do the expolable elements and keep the user engaged

**Symmetry Through SVG Transformations**

The design demonstrates efficient use of coordinate transformations:

- The right ear and right eye are created by mirroring the corresponding left element using `scale(-1,1)` with compensating translate operations, avoiding code duplication

**Engaging Character Design with Emotional Appeal**

The face is designed to be approachable and memorable:

- Large, expressive eyes dominate the composition and draw immediate attention
- Simplified geometric features create a friendly, non-threatening appearance
- Strategic element placement (ears on sides, antennae reaching upward) creates visual movement and personality
- The unexpected histogram hair adds artistic depth, transforming a standard data visualization into a character design element
- The "Pablo" name label positioned below the face serves as a nameplate, with bold typography and a maroon-to-navy gradient that echoes the character's color scheme while adding visual sophistication. Naming the character adds additional personality and connects with the viewer
- The design successfully bridges the gap between technical data visualization and artistic expression

## Code Style & Architecture

**Emphasis on Reusability and Modularity**

The code is structured to prioritize reuse and easy modification:

- **Centralized Configuration**: All visual parameters (colors, dimensions, animation timings) are defined in configuration objects at the top of the script (`colors`, `stroke`, `layout`, `animationDuration`). This allows for quick visual adjustments without hunting through the code.

- **Utility Functions**: The `drawPolygon()` helper function abstracts common polygon drawing logic and accepts optional transform parameters, enabling DRY (Don't Repeat Yourself) principles. Both ears and the nose use this function rather than duplicating SVG append code.

- **Layout Object Pattern**: The `layout` object serves as a single source of truth for most geometric positioning.

- **Helper Pattern for Repetitive Elements**: The `createEyeGroup()` and `createClipPath()` functions encapsulate the eye creation logic, making it trivial to add more eyes or adjust eye styling globally.

**Ease of Modification**

The architecture makes common modifications straightforward:

- Change all face colors: Edit the `colors` object
- Adjust animation speeds: Modify `animationDuration`
- Reposition features: Update values in the `layout` object
- Change hair histogram appearance: Adjust the `hair` configuration object
- Add more interactive features: Leverage existing pattern of binding event handlers

This design enables rapid iteration and experimentation while maintaining code clarity.


## Code Attribution

This project was developed entirely from scratch to demonstrate d3.js fundamentals. No external code examples were adapted; References to the D3 documentation and graph examples were used to learn how to use the API. all visualization logic was written to develop an understanding of:

- d3 selections
- SVG primitive creation
- styling
- Event binding and interaction handling
- Data transformation and scaling
- Transition animations and timing
- Clip paths and advanced SVG techniques

The project draws on official d3.js documentation and examples from d3js.org but represents original implementation.

## References

- [d3.js Documentation](https://d3js.org)
- [SVG Specification](https://developer.mozilla.org/en-US/docs/Web/SVG)
- [d3 Transitions API](https://github.com/d3/d3-transition)