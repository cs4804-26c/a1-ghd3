
var margin = {top: 20, right: 20, bottom: 60, left:60},
        width = 500 - margin.left - margin.right,
        height = 500 - margin.top - margin.bottom;

var svg = d3.select("div")
        .append("svg")
        .attr("height", height + margin.top + margin.bottom) // height witout margin
        .attr("width", width + margin.left + margin.right) // height witout margin
        .attr("transform", "translate(100,0)");
// 1/13-1-27
var data = [
        {day:0, temperature:41},
        {day:1, temperature:47},
        {day:2, temperature:43},
        {day:3, temperature:26},
        {day:4, temperature:33},
        {day:5, temperature:31},
        {day:6, temperature:28},
        {day:7, temperature:19},
        {day:8, temperature:28},
        {day:9, temperature:39},
        {day:10, temperature:25},
        {day:11, temperature:8},
        {day:12, temperature:10},
        {day:13, temperature:18},
        {day:14, temperature:20},
    ];
   var AVG = 28;
   var FREEZING_POINT = 32;
   var xscale = d3.scaleLinear()
        .domain(d3.extent(data, d=>d.day))
        .range([0,width]);
    var yscale = d3.scaleLinear()
        .domain([d3.min(data, d=>d.temperature),d3.max(data, d=>d.temperature)])
        .range([height,0])   

const colorScale = d3.scaleSequential()
    .interpolator(d3.interpolateGreens)
    .domain([0,50])


var chart = svg.append('g')
        .attr("id", "chartArea")
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')');

var sky = d3.select('div')
    .append("g")
    .attr("id", "sky")
    .attr("width", 100)
    .attr("height", 500)
    .attr('transform', 'translate('+ 5 + ',' + 10 +')')
    .attr("border", "solid 1px red")

    sky.append("circle")
        .attr("cx", -100)
        .attr("cy", 10)
        .attr("r", 100)
        .attr("fill", "blue")
        .attr("z-index", 10)

   chart.selectAll("circle")
        .data(data)
        .enter()
        .each(function(z) {
            const self = d3.select(this)
            if(z.temperature > FREEZING_POINT){
                self.append("circle")
                    .attr("cx", xscale(z.day))
                    .attr("cy", yscale(z.temperature))
                    .attr("r", (z.temperature))
                    .attr("fill", "blue")
                    .attr("fill-opacity", 0.9);
                var lineData = [
                    {x: xscale(z.day), y: yscale(z.temperature)},
                    {x:xscale(z.day), y: yscale(z.temperature) + 100  }
                ]
                var generater = d3.line()
                    .x(d => d.x)
                    .y(d => d.y);
                self.append("path")
                    .datum(lineData)
                    .attr("d", generater)
                    .attr("stroke", "red")
                    .attr("stroke-width", 2)
                    .attr("fill", "none");
               
            }
            if (z.temperature > 0 & z.temperature < 15){
                self.append("rect")
                    .attr("x", xscale(z.day))
                    .attr("y", yscale(z.temperature))
                    .attr("height", z.temperature + 20)
                    .attr("width", z.temperature + 20)
                    .attr("fill", "#ADD8E6")
            }
            if (z.temperature < FREEZING_POINT & (z.temperature > 15)){
                self.append("rect")
                    .attr("x", xscale(z.day) - z.temperature)
                    .attr("y", yscale(z.temperature))
                    .attr("height", z.temperature)
                    .attr("width", 50)
                    .attr("stroke", "black")
                    .attr("fill", "#f7f339")
                    .attr("fill-opacity", 0.8)
                self.append("circle")
                    .attr("cx", xscale(z.day))
                    .attr("cy", yscale(z.temperature))
                    .attr("r", (z.temperature))
                    .attr("fill", colorScale(z.temperature))
                    .attr("fill-opacity", 0.9);
            }
              
        })

d3.selectAll("circle")
  .on("mouseover", function(d) {
    d3.select("#tooltip")
      .style("left", event.pageX + "px")
      .style("top", event.pageY + "px")
      .style("opacity", 1)
      .style("visibility", "visible")
      .select("#day")
      .text(d.day = event.srcElement.__data__.day);
    d3.select("#tooltip")
      .select("#temperature")
      .text(d.value = event.srcElement.__data__.temperature );
  })
  .on("mouseout", function(d) {
    d3.select("#tooltip")
      .style("visibility", "hidden");
  });

var lineData = [
        {x: 600, y: yscale(AVG) },
        {x:-60, y: yscale(AVG) }
    ]
var generater = d3.line()
    .x(d => d.x)
    .y(d => d.y);
    
  chart.append("path")
    .datum(lineData)
    .attr("d", generater)
    .attr("stroke", "black")
    .attr("fill", "none")
   chart.append("text")
        .text("Baseline (AVG)")
        .attr("transform", "translate(320, 200)")  
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(xscale).tickValues(d3.range(0,data.length,1)))  
    .attr("transform", 'translate(0,' + height + ')')  
    //drawing y-axis
    chart.append('g')
    .call(d3.axisLeft(yscale))
    
    //drawing x-label
    chart.append("text")
        .text("day")
        .attr("transform", 'translate('+ (width ) / 2 + ',' + (height + 40)  +')')
    //drawing y-label
    chart.append("text")
         .text("temperature")
         .attr("transform", 'translate(-30'+ ',' + (height + 60) /2 + ') rotate(-90)');
    