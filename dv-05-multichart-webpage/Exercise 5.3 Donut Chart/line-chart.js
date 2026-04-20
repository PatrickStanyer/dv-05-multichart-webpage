// Load the ARE_Spot_Prices.csv file
d3.csv("../data/ARE_Spot_Prices.csv").then(data => {

    data.forEach(d => {
        d.Year = +d.Year;                 // convert to number
        d.AveragePrice = +d.AveragePrice; // convert to number
    });

    console.log(data); // check data loaded correctly

    drawLineChart(data);
});


const drawLineChart = data => {

    // --- Margins (same as Exercise 5.1) ---
    const margin = { top: 40, right: 20, bottom: 60, left: 80 };
    const width = 800 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;

    // --- SVG container ---
    const svg = d3.select("#line-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width + margin.left + margin.right}
                               ${height + margin.top + margin.bottom}`);

    // --- Inner chart group ---
    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // --- Scales ---
    const xScale = d3.scaleLinear()
        .domain(d3.extent(data, d => d.Year))   // [minYear, maxYear]
        .range([0, width]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.AveragePrice)])
        .range([height, 0]);

    // --- Axes ---
    const bottomAxis = d3.axisBottom(xScale)
        .tickFormat(d3.format("d")); // force integer years

    const leftAxis = d3.axisLeft(yScale);

    innerChart.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0, ${height})`)
        .call(bottomAxis);

    innerChart.append("g")
        .attr("class", "axis")
        .call(leftAxis);

    // --- Y-axis label ---
    innerChart.append("text")
        .attr("x", -height / 2)
        .attr("y", -50)
        .attr("transform", "rotate(-90)")
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Average Price ($ per MWh)");

    // --- Scatter Plot ---
    innerChart.selectAll("circle")
        .data(data)
        .enter()
        .append("circle")
        .attr("cx", d => xScale(d.Year))
        .attr("cy", d => yScale(d.AveragePrice))
        .attr("r", 5)
        .attr("fill", "green");

    // --- Line Generator ---
    const lineGenerator = d3.line()
        .x(d => xScale(d.Year))
        .y(d => yScale(d.AveragePrice));

    // --- Draw Line ---
    innerChart.append("path")
        .attr("d", lineGenerator(data))
        .attr("fill", "none")
        .attr("stroke", "green")
        .attr("stroke-width", 2);
};
