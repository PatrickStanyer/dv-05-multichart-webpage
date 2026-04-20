// Load the aggregated TV size data
d3.csv("../data/tv_sizes.csv").then(data => {

    data.forEach(d => {
        d.Count = +d.Count; // convert to number
    });

    console.log(data); // check data loaded correctly

    drawDonutChart(data);
});


const drawDonutChart = data => {

    // --- Chart dimensions ---
    const width = 1000;
    const height = 500;

    // radius = half of the shortest side, minus padding
    const radius = Math.min(width, height) / 2 - 20;

    // --- Color scale ---
    const color = d3.scaleOrdinal()
        .domain(data.map(d => d.Screensize_Category))
        .range(d3.schemeSet2);

    // --- Pie angle calculator ---
    const pie = d3.pie()
        .value(d => d.Count)
        .sort(null); // keep original order

    // --- Arc generator ---
    const arcGenerator = d3.arc()
        .innerRadius(radius * 0.6)   // donut hole = 60%
        .outerRadius(radius * 1.0);  // full radius

    // --- SVG container ---
    const svg = d3.select("#donut-chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`);

    // --- Center the donut ---
    const innerChart = svg.append("g")
        .attr("transform", `translate(${width / 2}, ${height / 2})`);

    // --- Draw arcs ---
    innerChart.selectAll("path")
        .data(pie(data))
        .join("path")
        .attr("d", arcGenerator)
        .attr("fill", d => color(d.data.Screensize_Category))
        .attr("stroke", "white")
        .attr("stroke-width", 2);

    // --- Add labels ---
    innerChart.selectAll("text")
        .data(pie(data))
        .join("text")
        .attr("transform", d => `translate(${arcGenerator.centroid(d)})`)
        .attr("text-anchor", "middle")
        .style("font-size", "16px")
        .style("font-weight", "bold")
        .text(d => d.data.Screensize_Category);
};
