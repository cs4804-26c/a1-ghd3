// SVG Constants
const height = 750;
const width = 1500;
let numSegments = 100;

// Add an SVG
const svg = d3.create("svg")
.attr("height", height)
.attr("width", width);

// Create axis scales
var x = d3.scaleLinear().domain([0, 100]).range([0, width]);
var y = d3.scaleLinear().domain([0, 100]).range([0, height]);

// Circle Constants
const centerX = x(35);
const centerY = y(45);
const radius = y(35);

// Add Background
svg.append('rect')
.attr('x', 0).attr('y', 0)
.attr('width', x(100))
.attr('height', y(100))
.attr('fill', 'black')
.attr('fill-opacity', '0.8');

// Create ring paths
let frontRings = [];
let backRings = [];
for (let i = -1; i < 51; i++) {
  let angle = (2 * Math.PI * i) / numSegments;
  let x = centerX + radius * 1.8 * Math.cos(angle);
  let y = centerY + radius * 0.45 * Math.sin(angle);
  frontRings.push([x,y]);
}
for (let i = -1; i < 51; i++) {
  let angle = (2 * Math.PI * i) / numSegments;
  let x = centerX - radius * 1.8 * Math.cos(angle);
  let y = centerY - radius * 0.45 * Math.sin(angle);
  backRings.push([x,y]);
}

// Function to draw both halves of the planets ring
function drawRing(rings, width, opacity) {
	svg.append('path')
	.attr('d', d3.line().curve(d3.curveBasis)(rings))
	.attr('fill', 'none')
	.attr('stroke', 'lightBlue')
	.attr('stroke-width', width)
	.attr('stroke-opacity', opacity)
	.attr('transform', `rotate(19,${centerX},${centerY})`);
}

drawRing(backRings, 60, 0.4);
drawRing(backRings, 40, 0.8);

// Planet Base
svg.append('circle')
.attr('cx', centerX).attr('cy', centerY)
.attr('r', radius)
.attr('fill', 'lightSeaGreen');

// Partial circle path
let points = [[centerX-x(10), centerY+y(5)], [centerX+x(10), centerY-y(30)], [centerX-x(20), centerY-y(15)]];
for (let i = 5; i < 70; i++) {
  let angle = (2 * Math.PI * i) / numSegments;
  let x = centerX + radius * Math.cos(angle);
  let y = centerY + radius * Math.sin(angle);
  points = [[x,y], ...points];
}

// Planet Storm
svg.append('path')
.attr('d', d3.line().curve(d3.curveBasisClosed)(points))
.attr('fill', 'DarkTurquoise')
.attr('fill-opacity', '0.7');

// Planet Border
svg.append('circle')
.attr('cx', centerX).attr('cy', centerY)
.attr('r', radius)
.attr('fill', 'none')
.attr('stroke', 'darkCyan').attr('stroke-width', 8);

// Planet Reflection
svg.append('ellipse')
.attr('rx', x(6)).attr('ry', y(5))
.attr('cx', centerX-x(8)).attr('cy', y(67))
.attr('fill', 'white').attr('fill-opacity', '0.5')
.attr('transform', `rotate(35,${centerX-x(8)},${y(67)})`);

// Draw front of rings
drawRing(frontRings, 60, 0.4);
drawRing(frontRings, 40, 0.8);

// Points generated using image-map.net
let satellite_points = '480,664,571,744,558,759,496,707,306,922,427,1031,620,817,558,759,571,744,670,833,746,773,745,773,717,813,702,856,704,903,774,824,827,849,798,800,866,721,819,727,772,748,746,773,746,773,782,705,687,620,701,604,763,658,953,442,831,334,640,549,701,604,687,620,594,536';
let innerPanel_R_points = '496,750,581,826,529,883,444,806';
let outerPanel_R_points = '400,857,485,933,433,990,348,913';
let innerPanel_L_points = '731,486,816,562,764,619,679,542';
let outerPanel_L_points = '832,376,917,452,865,509,780,432';

// Define satellite scale
let satScale = d3.scaleLinear()
.domain([250, 1050])
.range([x(30), y(30)]);

// Satellite Body
let satellite = svg.append('polygon')
.attr('fill', 'darkGrey').attr('fill-opacity', '0.8');

// Satellite Details
let IR_panel = svg.append('polygon')
.attr('fill', 'lightGrey').attr('fill-opacity', '0.8');
let OR_panel = svg.append('polygon')
.attr('fill', 'lightGrey').attr('fill-opacity', '0.8');
let IL_panel = svg.append('polygon')
.attr('fill', 'lightGrey').attr('fill-opacity', '0.8');
let OL_panel = svg.append('polygon')
.attr('fill', 'lightGrey').attr('fill-opacity', '0.8');

// Function to draw animation
function move(object, points) {
	let xOffset = x(60);
	let top = -y(20);
	let bottom = y(30);
	let time = 5000;

	object.attr('points', points.split(',').map((point, j) => {
		return satScale(point) + (j%2 ? top : xOffset);
	}))
	.transition()
	.duration(time)
	.attr('points', points.split(',').map((point, j) => {
		return satScale(point) + (j%2 ? bottom : xOffset);
	}))
	.transition()
	.duration(time)
	.attr('points', points.split(',').map((point, j) => {
		return satScale(point) + (j%2 ? top : xOffset);
	}))
	.on('end', repeat)
}

// Function to loop animation
function repeat() {
	move(satellite, satellite_points);
	move(IR_panel, innerPanel_R_points);
	move(OR_panel, outerPanel_R_points);
	move(IL_panel, innerPanel_L_points);
	move(OL_panel, outerPanel_L_points);
}

// Top Border
svg.append('line')
.attr('x1', 0).attr('y1', 0)
.attr('x2', x(100)).attr('y2', 0)
.attr('stroke', 'tomato').attr('stroke-width', 15);

// Bottom Border
svg.append('line')
.attr('x1', 0).attr('y1', y(100))
.attr('x2', x(100)).attr('y2', y(100))
.attr('stroke', 'yellow').attr('stroke-width', 15);

// Left Border
svg.append('line')
.attr('x1', 0).attr('y1', 0)
.attr('x2', 0).attr('y2', y(100))
.attr('stroke', 'dodgerBlue').attr('stroke-width', 15);

// Right border
svg.append('line')
.attr('x1', x(100)).attr('y1', y(100))
.attr('x2', x(100)).attr('y2', 0)
.attr('stroke', 'greenYellow').attr('stroke-width', 15);

repeat();

// Append SVG to HTML Body
container.append(svg.node());