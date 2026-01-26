# Assignment 1 - D3 Shapes and Interactivity

**Live Site:** https://hachu04.github.io/a1-ghd3/

## Description
This project uses D3.js to create a simple interactive scene. It features four basic shapes: a circle, a rectangle, a line, and a triangle (polygon). When you click the button, the shapes move and transform to create a "seesaw" scene.

Original State:
![alt text](image.png)

Seesaw Formed:
![alt text](image-1.png)

Tilted:
![alt text](image-2.png)

## Technical Achievements
- **Coordinated Animation:** I used `d3.transition()` with same durations to move all four shapes at the same time when the button is clicked.
- **Advanced Transformations:** - I used a `rotate` transform to tilt the rectangle so it matches the angle of the line.
- **Interactive:** I created buttons for user to interact with the shapes to make the seesaw and tilt the seesaw

## Design Achievements
- **Interactive Storytelling:** Instead of just moving shapes randomly, I created a "Seesaw" theme. 
- **Visual Feedback:** I increased the size of the circle (the "weight") during the animation to show why the seesaw is tipping.
- **Ease of Use:** I added clear text instructions and a Reset button so the user can watch the animation multiple times.

## Sources
- Reading from D3.js documentation: https://d3js.org/