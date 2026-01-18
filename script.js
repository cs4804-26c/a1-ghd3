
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
    var x = d3.scaleBand() //mapping days to bands of width
        .domain(d3.map(data, d=>d.day))
        .range([0,width])
        .padding(0.2);

    // drawing y scale
    var y = d3.scaleLinear()
        .domain([d3.min(data, d=>d.temperature),d3.max(data, d=>d.temperature)])
        .range([height,0])        

    var chart = svg.append('g')
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')')
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(x).tickValues(d3.range(0,data.length,1)))  
    .attr("transform", 'translate(0,' + height + ')')  
    //drawing y-axis
    chart.append('g')
    .call(d3.axisLeft(y))
    
    //Bars for Chart
    chart.selectAll("rect")
        .data(data)
        .enter()
        .append("rect")
        .attr("width", x.bandwidth)
        .attr("height", d => height - y(d.temperature))
        .attr("x", d => x(d.day))
        .attr("y", d=> y(d.temperature))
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
