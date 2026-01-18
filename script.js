
function barChart(){
    document.addEventListener("DOMContentLoaded", function() {
    var margin = {top: 20, right: 20, bottom: 60, left:60},
        width = 500 - margin.left - margin.right,
        height = 500 - margin.top - margin.bottom;

    var svg = d3.select("div")
        .append("svg")
        .attr("height", height + margin.top + margin.bottom) // height witout margin
        .attr("width", width + margin.left + margin.right) // height witout margin
        .attr("transform", "translate(100,0)");
   
    var data = [
        {day:0, temperature:35},
        {day:1, temperature:30},
        {day:2, temperature:20},
        {day:3, temperature:25},
        {day:4, temperature:36},
        {day:5, temperature:21},
        {day:6, temperature:11},
        {day:7, temperature:14}
    ];
    //drawing x scale
    var xscale = d3.scaleBand() //mapping days to bands of width
        .domain(d3.map(data, d=>d.day))
        .range([0,width])
        .padding(0.2);

    // drawing y scale
    var yscale = d3.scaleLinear()
        .domain([d3.min(data, d=>d.temperature),d3.max(data, d=>d.temperature)])
        .range([height,0])        

    var chart = svg.append('g')
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')')
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(xscale).tickValues(d3.range(0,data.length,1)))  
    .attr("transform", 'translate(0,' + height + ')')  
    //drawing y-axis
    chart.append('g')
    .call(d3.axisLeft(yscale))
    
    //Bars for Chart
    chart.selectAll("rect")
        .data(data)
        .enter()
        .append("rect")
        .attr("width", xscale.bandwidth)
        .attr("height", d => height - yscale(d.temperature))
        .attr("x", d => xscale(d.day))
        .attr("y", d=> yscale(d.temperature))
        .attr("fill", "pink")
    //drawing x-label
    svg.append("text")
        .text("day")
        .attr("transform", 'translate('+ (width + 50) / 2 + ',' + (height + 50)  +')')
    //drawing y-label
    svg.append("text")
         .text("temperature")
         .attr("transform", 'translate(20'+ ',' + (height + 50) /2 + ') rotate(-90)');
    });

}
function lineChart(){
document.addEventListener("DOMContentLoaded", function() {
    var margin = {top: 20, right: 20, bottom: 60, left:60},
        width = 500 - margin.left - margin.right,
        height = 500 - margin.top - margin.bottom;

    var svg = d3.select("div")
        .append("svg")
        .attr("height", height + margin.top + margin.bottom) // height witout margin
        .attr("width", width + margin.left + margin.right) // height witout margin
        .attr("transform", "translate(100,0)");
   
    var data = [
        {day:0, temperature:35},
        {day:1, temperature:30},
        {day:2, temperature:20},
        {day:3, temperature:25},
        {day:4, temperature:36},
        {day:5, temperature:21},
        {day:6, temperature:11},
        {day:7, temperature:14}
    ];
    //drawing x scale
    var xscale = d3.scaleLinear() //mapping days to bands of width
        .domain(d3.extent(data, d=>d.day))
        .range([0,width])

    // drawing y scale
    var yscale = d3.scaleLinear()
        .domain([d3.min(data, d=>d.temperature),d3.max(data, d=>d.temperature)])
        .range([height,0])        

    var chart = svg.append('g')
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')')
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(xscale).tickValues(d3.range(0,data.length,1)))  
    .attr("transform", 'translate(0,' + height + ')')  
    //drawing y-axis
    chart.append('g')
    .call(d3.axisLeft(yscale))
    
    //drawing x-label
    svg.append("text")
        .text("day")
        .attr("transform", 'translate('+ (width + 50) / 2 + ',' + (height + 50)  +')')
    //drawing y-label
    svg.append("text")
         .text("temperature")
         .attr("transform", 'translate(20'+ ',' + (height + 50) /2 + ') rotate(-90)');
   
    //Lines for Chart
    var generater = d3.line()
        .x(function (d) {return xscale(d.day)})
        .y(function (d) {return yscale(d.temperature)});
    chart.append("path")
        .datum(data)
        .attr("d", generater)
        .attr("fill", "none")
        .attr("stroke", "blue");
        
    });

}
//function scatterChart(){
document.addEventListener("DOMContentLoaded", function() {
    var margin = {top: 20, right: 20, bottom: 60, left:60},
        width = 500 - margin.left - margin.right,
        height = 500 - margin.top - margin.bottom;

    var svg = d3.select("div")
        .append("svg")
        .attr("height", height + margin.top + margin.bottom) // height witout margin
        .attr("width", width + margin.left + margin.right) // height witout margin
        .attr("transform", "translate(100,0)");
   
    var data = [
        {day:0, temperature:35},
        {day:1, temperature:30},
        {day:2, temperature:20},
        {day:3, temperature:25},
        {day:4, temperature:36},
        {day:5, temperature:21},
        {day:6, temperature:11},
        {day:7, temperature:14}
    ];
    //drawing x scale
    var xscale = d3.scaleBand() //mapping days to bands of width
        .domain(d3.map(data, d=>d.day))
        .range([0,width])
        .padding(0.2);

    // drawing y scale
    var yscale = d3.scaleLinear()
        .domain([d3.min(data, d=>d.temperature),d3.max(data, d=>d.temperature)])
        .range([height,0])        

    var chart = svg.append('g')
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')')
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(xscale).tickValues(d3.range(0,data.length,1)))  
    .attr("transform", 'translate(0,' + height + ')')  
    //drawing y-axis
    chart.append('g')
    .call(d3.axisLeft(yscale))

    //Circles for Chart
    chart.selectAll("circle")
        .data(data)
        .enter()
        .append("circle")
        .attr("cx", d => xscale(d.day))
        .attr("cy", d=> yscale(d.temperature))
        .attr("r", 5)
        .attr("fill", "pink")
    //drawing x-label
    svg.append("text")
        .text("day")
        .attr("transform", 'translate('+ (width + 50) / 2 + ',' + (height + 50)  +')')
    //drawing y-label
    svg.append("text")
         .text("temperature")
         .attr("transform", 'translate(20'+ ',' + (height + 50) /2 + ') rotate(-90)');
    });

//}