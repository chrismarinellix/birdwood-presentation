// Resource utilization chart
document.addEventListener('DOMContentLoaded', function() {
    Reveal.addEventListener('ready', function(event) {
        createResourceChart();
    });
});

function createResourceChart() {
    const container = d3.select('#resource-chart');

    const width = 800;
    const height = 400;
    const margin = { top: 40, right: 40, bottom: 60, left: 60 };
    const chartWidth = width - margin.left - margin.right;
    const chartHeight = height - margin.top - margin.bottom;

    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height);

    const chart = svg.append('g')
        .attr('transform', `translate(${margin.left}, ${margin.top})`);

    // Data
    const data = [
        {
            category: 'Active Work',
            value: 30,
            color: '#4ECDC4',
            items: ['SSIAG Tuning', 'Documentation', 'Non-dynamic PSSE']
        },
        {
            category: 'Blocked Work',
            value: 70,
            color: '#FF6B6B',
            items: ['Benchmarking', 'DMAT Studies', 'Wide Area Studies']
        }
    ];

    // Create bar chart
    const x = d3.scaleBand()
        .domain(data.map(d => d.category))
        .range([0, chartWidth])
        .padding(0.3);

    const y = d3.scaleLinear()
        .domain([0, 100])
        .range([chartHeight, 0]);

    // Add bars
    chart.selectAll('rect')
        .data(data)
        .enter()
        .append('rect')
        .attr('x', d => x(d.category))
        .attr('y', d => y(d.value))
        .attr('width', x.bandwidth())
        .attr('height', d => chartHeight - y(d.value))
        .attr('fill', d => d.color)
        .attr('rx', 5);

    // Add percentage labels on bars
    chart.selectAll('text.bar-label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'bar-label')
        .attr('x', d => x(d.category) + x.bandwidth() / 2)
        .attr('y', d => y(d.value) + 30)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '32px')
        .attr('font-weight', 'bold')
        .text(d => `${d.value}%`);

    // Add capacity label
    chart.selectAll('text.capacity-label')
        .data(data)
        .enter()
        .append('text')
        .attr('class', 'capacity-label')
        .attr('x', d => x(d.category) + x.bandwidth() / 2)
        .attr('y', d => y(d.value) + 60)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '14px')
        .text('Capacity');

    // X axis
    chart.append('g')
        .attr('transform', `translate(0, ${chartHeight})`)
        .call(d3.axisBottom(x))
        .selectAll('text')
        .attr('fill', '#fff')
        .attr('font-size', '16px');

    // Y axis
    chart.append('g')
        .call(d3.axisLeft(y).ticks(5).tickFormat(d => `${d}%`))
        .selectAll('text')
        .attr('fill', '#fff')
        .attr('font-size', '14px');

    // Style axis lines
    chart.selectAll('.domain, .tick line')
        .attr('stroke', '#666');

    // Add title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '18px')
        .attr('font-weight', 'bold')
        .text('Team Capacity Utilization');

    // Add impact note
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', height - 10)
        .attr('text-anchor', 'middle')
        .attr('fill', '#FF6B6B')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .text('70% of capacity blocked by PE PSSE model issues');
}

// Create a simple pie chart for alternative visualization
function createPieChart() {
    const container = d3.select('#resource-chart');

    const width = 500;
    const height = 500;
    const radius = Math.min(width, height) / 2 - 40;

    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${width/2}, ${height/2})`);

    const data = [
        { label: 'Active', value: 30, color: '#4ECDC4' },
        { label: 'Blocked', value: 70, color: '#FF6B6B' }
    ];

    const pie = d3.pie()
        .value(d => d.value)
        .sort(null);

    const arc = d3.arc()
        .innerRadius(0)
        .outerRadius(radius);

    const labelArc = d3.arc()
        .innerRadius(radius * 0.6)
        .outerRadius(radius * 0.6);

    const arcs = svg.selectAll('arc')
        .data(pie(data))
        .enter()
        .append('g')
        .attr('class', 'arc');

    arcs.append('path')
        .attr('d', arc)
        .attr('fill', d => d.data.color)
        .attr('stroke', '#fff')
        .attr('stroke-width', 2);

    arcs.append('text')
        .attr('transform', d => `translate(${labelArc.centroid(d)})`)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '24px')
        .attr('font-weight', 'bold')
        .text(d => `${d.data.value}%`);

    arcs.append('text')
        .attr('transform', d => {
            const pos = labelArc.centroid(d);
            return `translate(${pos[0]}, ${pos[1] + 25})`;
        })
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '16px')
        .text(d => d.data.label);
}