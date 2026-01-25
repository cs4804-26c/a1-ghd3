const width = 1000;
const height = 400;
const marginTop = 20;
const marginRight = 20;
const marginBottom = 30;
const marginLeft = 40;

// Declare the x (horizontal position) scale.
const x = d3.scaleUtc()
    .domain([new Date("2026-01-01"), new Date("2028-01-01")])
    .range([marginLeft, width - marginRight]);

// Declare the y (vertical position) scale.
const y = d3.scaleLinear()
    .domain([0, 100])
    .range([height - marginBottom, marginTop]);

// Create the SVG container.
const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height);

// Add the x-axis.
svg.append("g")
    .attr("transform", `translate(0,${height - marginBottom})`)
    .call(d3.axisBottom(x));

// Add the y-axis.
svg.append("g")
    .attr("transform", `translate(${marginLeft},0)`)
    .call(d3.axisLeft(y));

// Example data points
const data = [
    { x: new Date("2026-03-01"), y: 30 },
    { x: new Date("2026-04-15"), y: 45 },
    { x: new Date("2026-05-10"), y: 50 },
    { x: new Date("2026-06-15"), y: 60 },
    { x: new Date("2026-07-01"), y: 10 },
    { x: new Date("2026-08-20"), y: 75 },
    { x: new Date("2026-09-01"), y: 90 },
    { x: new Date("2026-10-15"), y: 95 },
    { x: new Date("2026-11-05"), y: 40 },
    { x: new Date("2027-01-01"), y: 20 },
    { x: new Date("2027-03-15"), y: 55 },
    { x: new Date("2027-06-01"), y: 80 },
    { x: new Date("2027-09-10"), y: 70 },
    { x: new Date("2027-12-25"), y: 85 },
    { x: new Date("2028-01-01"), y: 50 },
];

// Append circles for each data point
svg.selectAll("circle")
    .data(data)
    .join("circle")
    .attr("cx", d => x(d.x)) // Map x value to the x scale
    .attr("cy", d => y(d.y)) // Map y value to the y scale
    .attr("r", 5)            // Set radius of the circle
    .attr("fill", "blue");   // Set fill color of the circle

// Append a line connecting the averages
const line = d3.line()
    .x(d => x(d.x))
    .y(d => y(d.y));

const averageYStart = d3.mean(data.slice(0, Math.floor(data.length / 2)), d => d.y);
const averageYEnd = d3.mean(data.slice(Math.floor(data.length / 2)), d => d.y);

svg.append("line")
    .attr("x1", marginLeft)
    .attr("x2", width - marginRight)
    .attr("y1", y(averageYStart))
    .attr("y2", y(averageYEnd))
    .attr("stroke", "red")
    .attr("stroke-width", 2);

// Append the SVG element.
container.append(svg.node());