# DataVis Assignment a1 - Timothy Hutzley

## Link to Site: https://tahutzley.github.io/a1-ghd3/

## Description
The site has a title stating to "Drag the Shapes" along with a bordered container in the center with three shapes labeled A, B, and C. The shapes are a blue square, orange circle, and green triangle respectively where when clicked and dragged will move with the mouse within the contraints of the container. Also when you hover over each shape, the coordinates are shown.

## Technical Achievements
- Implemented dragging and dropping for each of the shapes using d3.drag(), updating the shapes in real time
- Implemented updating the path connecting the shapes to align with how the shapes are dragged and dropped so they stay attached
- Implemented coordinates of the shape on hover using d3.pointer()
- Added constraints to the container so that the shapes cannot be dragged outside of the center container adn must stay within the border

## Design Achievements
- Created a clean visual layout providing a an underlined title in the center followed by the container holding the shapes below it, again in the center
- Used contrasting colors between the shapes and path for easier readability along with using black for the title/borders for contrast
- Added labels to each shape so they can easily be interpreted and the path could be stated as A to B instead of square to circle

## Screenshots

### Initial State
![](image.png)

### Testing Constraints with Dragging
![alt text](image-1.png)