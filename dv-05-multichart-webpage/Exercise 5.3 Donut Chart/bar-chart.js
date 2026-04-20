// Load CSV
d3.csv("../data/energy_55inch.csv").then(data => {

    // Convert numbers
    data.forEach(d => {
        d.Energy_Consumption = +d.Energy_Consumption;
    });

    // Sort descending
    data.sort((a, b) => b.Energy_Consumption - a.Energy_Consumption);

    drawBarChart(data);
});


const drawBarChart = data => {

    // Margins
    const margin = { top: 40, right: 20, bottom: 60, left: 80 };
    const width = 800 - margin.left - margin.right;
    const height = 500 - margin.top - margin.bottom;

    // SVG container
    const svg = d3.select("#bar-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width + margin.left + margin.right} 
                               ${height + margin.top + margin.bottom}`);

    // Inner chart group
    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    // Scales
    const xScale = d3.scaleBand()
        .domain(data.map(d => d.Screen_Tech))   // <-- FIXED
        .range([0, width])
        .padding(0.2);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.Energy_Consumption)])  // <-- FIXED
        .range([height, 0]);

    // Axes
    innerChart.append("g")
        .attr("class", "axis")
        .attr("transform", `translate(0, ${height})`)
        .call(d3.axisBottom(xScale));

    innerChart.append("g")
        .attr("class", "axis")
        .call(d3.axisLeft(yScale));

    // Y-axis label
    innerChart.append("text")
        .attr("x", -height / 2)
        .attr("y", -50)
        .attr("transform", "rotate(-90)")
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .text("Energy Consumption (kWh)");

    // Bars
    innerChart.selectAll(".bar")
        .data(data)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => xScale(d.Screen_Tech))  // <-- FIXED
        .attr("y", d => yScale(d.Energy_Consumption))  // <-- FIXED
        .attr("width", xScale.bandwidth())
        .attr("height", d => height - yScale(d.Energy_Consumption))  // <-- FIXED
        .attr("fill", "green");

    // Value labels
    innerChart.selectAll(".label")
        .data(data)
        .enter()
        .append("text")
        .attr("class", "label")
        .attr("x", d => xScale(d.Screen_Tech) + xScale.bandwidth() / 2)  // <-- FIXED
        .attr("y", d => yScale(d.Energy_Consumption) - 5)  // <-- FIXED
        .attr("text-anchor", "middle")
        .style("font-size", "14px")
        .style("font-weight", "bold")
        .text(d => d.Energy_Consumption);  // <-- FIXED
};
