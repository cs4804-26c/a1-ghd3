document.addEventListener("DOMContentLoaded", function() {
    var margin = {top: 20, right: 20, bottom: 60, left:60},
        width = 500 - margin.left - margin.right,
        height = 500 - margin.top - margin.bottom;

    var svg = d3.select("body")
        .insert("svg")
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
    var xscale = d3.scaleLinear()
        .domain(d3.extent(data, d=>d.day))
        .range([0,width]);

    // drawing y scale
    var yscale = d3.scaleLinear()
        .domain(d3.extent(data, d=>d.temperature))
        .range([height,0])

    var chart = svg.append('g')
        .attr('width', width)
        .attr("height", height)
        .attr('transform', 'translate('+ margin.left + ',' + margin.top +')')
    //drawing x-axis
    chart.append('g')
    .call(d3.axisBottom(xscale).tickValues(d3.range(0,8,1)))  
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
    });
