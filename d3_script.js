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
// Add Circles
// Add Lines
// Add Polygons

// Append SVG to HTML Body
container.append(svg.node());