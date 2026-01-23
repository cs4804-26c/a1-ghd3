# Assignment 1 (Rohit Tallapragada)

**Live Demo Link:** https://rohitt415.github.io/a1-RohitT/

## Description

For this assignment, I made a D3.js visualization using four types of SVG graphics primitives: circles, rectangles, lines, and paths. Each one uses different colors so the canvas has a more varied and visually-interesting aesthetic.

**Interactivity:**
- Hover over a shape to see it highlighted
- Click on a shape to change its color

## Shapes Used

- **Circles** : Steelblue, coral, and mediumseagreen
- **Rectangles** : Purple, orange, and teal  
- **Lines** : Red, darkblue, and green connecting shapes across the canvas
- **Polygons** : Gold triangle and dodgerblue diamond
- **Paths** : 
  - A curve (wave shape) in crimson
  - A star shape using line commands in hotpink
  - An arc in dark violet

I chose colors that I believed looked the most interesting and matched each other nicely.

## Technical Achievements

1. **SVG Experience**: Used multiple SVG path command types.
   
2. **Event Handling**: Put mouse event listeners using D3's `.on()` method for `mouseover`, `mouseout`, and `click` events.

3. **Dynamic Attribute Changes**: Used `d3.select(this)` to modify the element attributes in response to a user's interactions.

## Design Achievements

1. **Color Choices**: Used a color scheme that provide good contrast against the white background while maintaining still visual variety so it looks interesting and vibrant. I used named CSS colors for readability.

2. **Composition**: Organized shapes into groupings to keep things clean and simple; circles on the left, rectangles on the right, polygons at the bottom.

3. **Visual Variety**: Use three different path types (curve, closed shape, arc) to show off the different applications of the `<path>` element.

4. **Hovering**: Added visual feedback on hover (opacity change + black outline) so users can know if the hovering is functioning or not.

5. **Click Interaction**: Clicking any filled shape changes it to a random color, so users have the ability to somewhat customize the layout and aesthetic while also having some level of gamified interactivity (since it's random).

**AI Usage**: Chatgpt 4o (free) was used to give me instructions on how to format this README, specifically things like bolded lettering and headers.

## Screenshots

![Visualization Screenshot 1](Screenshot%202026-01-23%20130932.png)

![Visualization Screenshot 2](Screenshot%202026-01-23%20131006.png)