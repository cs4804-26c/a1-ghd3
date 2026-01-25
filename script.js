const width = 1000;
const height = 400;
const marginTop = 20;
const marginRight = 20;
const marginBottom = 30;
const marginLeft = 40;

const dateRange = d3.scaleUtc()
    .domain([new Date("2026-01-01"), new Date("2028-01-01")])
    .range([marginLeft, width - marginRight]);

const moneySpent = d3.scaleLinear()
    .domain([0, 100])
    .range([height - marginBottom, marginTop]);

const svg = d3.create("svg")
    .attr("width", width)
    .attr("height", height);

svg.append("g")
    .attr("transform", `translate(0,${height - marginBottom})`)
    .call(d3.axisBottom(dateRange));

svg.append("g")
    .attr("transform", `translate(${marginLeft},0)`)
    .call(d3.axisLeft(moneySpent));

const data = [];

svg.selectAll("circle")
    .data(data)
    .join("circle")
    .attr("cx", d => dateRange(d.x))
    .attr("cy", d => moneySpent(d.y))
    .attr("r", 5)
    .attr("fill", "blue");


svg.append("text")
    .attr("x", width / 2)
    .attr("y", marginTop)
    .attr("text-anchor", "middle")
    .style("font-size", "30px")
    .style("font-weight", "bold")
    .text("Notable Expenses from 2026-2028");

container.append(svg.node());

function renderCircles() {
    svg.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => dateRange(d.x))
        .attr("cy", d => moneySpent(d.y))
        .attr("r", 5)
        .attr("fill", "blue");

    const averageYStart = d3.mean(data.slice(0, Math.floor(data.length / 2)), d => d.y);
    const averageYEnd = d3.mean(data.slice(Math.floor(data.length / 2)), d => d.y);

    svg.selectAll("line.average-line")
        .data([null])
        .join("line")
        .attr("class", "average-line")
        .attr("x1", marginLeft)
        .attr("x2", width - marginRight)
        .attr("y1", moneySpent(averageYStart))
        .attr("y2", moneySpent(averageYEnd))
        .attr("stroke", "red")
        .attr("stroke-width", 2);
}

function renderTable() {
    d3.select("#container").selectAll("table").remove();

    const columns = ["Date", "Value"];

    const table = d3.select("#container").append("table"),
        thead = table.append("thead"),
        tbody = table.append("tbody");

    thead.append("tr")
        .selectAll("th")
        .data(columns)
        .enter()
        .append("th")
        .text(d => d);

    const rows = tbody.selectAll("tr")
        .data(data)
        .enter()
        .append("tr")
        .on("mouseover", (event, row) => {
            svg.selectAll("circle")
                .filter(d => d.x === row.x && d.y === row.y)
                .attr("fill", "blue")
                .attr("r", 10);
        })
        .on("mouseout", (event, row) => {
            svg.selectAll("circle")
                .filter(d => d.x === row.x && d.y === row.y)
                .attr("fill", "blue")
                .attr("r", 5);
        });

    rows.selectAll("td")
        .data(row => columns.map(column => {
            return column === "Date"
                ? { column, value: row.x.toISOString().split("T")[0] } // Format date
                : { column, value: row.y.toFixed(2) }; // Format value
        }))
        .enter()
        .append("td")
        .text(d => d.value);
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("addData").addEventListener("click", () => {
        data.push({
            x: new Date(new Date(2026, 0, 1).getTime() + Math.random() * (new Date(2028, 0, 1).getTime() - new Date(2026, 0, 1).getTime())),
            y: Math.random() * 100
        });
        console.log("Data added:", data);
        renderCircles();
        renderTable();
    });

    document.getElementById("resetData").addEventListener("click", () => {
        data.length = 0;
        console.log("Data reset:", data);
        renderCircles();
        renderTable();
    });

    renderTable();
});