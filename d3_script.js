// SVG Constants
const height = 400;
const width = 400;

// Add an SVG
const svg = d3.create("svg")
.attr("height", height)
.attr("width", width);

// Create axis scales
var x = d3.scaleLinear().domain([0, 100]).range([0, width]);
var y = d3.scaleLinear().domain([0, 100]).range([0, height]);

// Add Rectangles
svg.append('rect')
.attr('x', x(30)).attr('y', y(10))
.attr('width', 120)
.attr('height', 20)
.attr('fill', 'blue');

// Add Circles
svg.append('circle')
.attr('cx', x(70)).attr('cy', y(40))
.attr('r', 50)
.attr('fill', 'skyblue')
.attr('stroke', 'red').attr('stroke-width', 3);

// Add Lines
svg.append('line')
.attr('x1', 50).attr('y1', 60)
.attr('x2', 95).attr('y2', 235)
.attr('stroke', 'black').attr('stroke-width', 8)
.attr('stroke-dasharray', '20 8 12 4')

// Top Border
svg.append('line')
.attr('x1', 0).attr('y1', 0)
.attr('x2', x(100)).attr('y2', 0)
.attr('stroke', 'red').attr('stroke-width', 15);

// Bottom Border
svg.append('line')
.attr('x1', 0).attr('y1', y(100))
.attr('x2', x(100)).attr('y2', y(100))
.attr('stroke', 'yellow').attr('stroke-width', 15);

// Left Border
svg.append('line')
.attr('x1', 0).attr('y1', 0)
.attr('x2', 0).attr('y2', y(100))
.attr('stroke', 'blue').attr('stroke-width', 15);

// Right border
svg.append('line')
.attr('x1', x(100)).attr('y1', y(100))
.attr('x2', x(100)).attr('y2', 0)
.attr('stroke', 'green').attr('stroke-width', 15);

// Add Polygons


// Append SVG to HTML Body
container.append(svg.node());