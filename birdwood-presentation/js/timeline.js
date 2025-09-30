// Timeline visualization with D3.js
document.addEventListener('DOMContentLoaded', function() {
    createTimeline();
});

function createTimeline() {
    const container = d3.select('#timeline-container');

    const width = 1100;
    const height = 500;
    const margin = { top: 50, right: 50, bottom: 50, left: 50 };

    const svg = container.append('svg')
        .attr('width', width)
        .attr('height', height);

    // Timeline data
    const milestones = [
        { date: 'Aug 2023', label: 'Project Start', type: 'start', y: 200 },
        { date: 'Aug 2024', label: 'Round 1 Complete', detail: '12-month duration', type: 'completed', y: 200 },
        { date: 'Feb 2025', label: 'Round 2 Complete', detail: '6-month duration', type: 'completed', y: 200 },
        { date: 'Jun-Jul 2025', label: 'Parameter Tuning Delays', type: 'issue', y: 280 },
        { date: 'Jul 28', label: 'AEMO Issues', type: 'issue', y: 280 },
        { date: 'Aug 11', label: 'PE Fixes', type: 'issue', y: 280 },
        { date: 'Aug 21 - Sep 23', label: '5-Week Work Stoppage', type: 'critical', y: 320 },
        { date: 'Sep 19', label: 'Round 3 Interim Delivered', detail: '7 months to date', type: 'completed', y: 200 },
        { date: 'Sep 24', label: '10 PSSE Issues Identified', type: 'issue', y: 280 },
        { date: 'Oct 3', label: 'PE PSSE Resolution', detail: 'Gates 70% of work', type: 'critical-future', y: 200 },
        { date: 'Oct 13', label: 'AEMO Feedback', type: 'future', y: 200 },
        { date: 'Oct 14-30', label: 'Integration & Studies', type: 'future', y: 200 },
        { date: 'TBD', label: 'Final Package', type: 'future', y: 200 }
    ];

    // X scale for positioning
    const xPositions = {
        'Aug 2023': 50,
        'Aug 2024': 200,
        'Feb 2025': 350,
        'Jun-Jul 2025': 450,
        'Jul 28': 500,
        'Aug 11': 550,
        'Aug 21 - Sep 23': 600,
        'Sep 19': 700,
        'Sep 24': 750,
        'Oct 3': 850,
        'Oct 13': 950,
        'Oct 14-30': 1000,
        'TBD': 1050
    };

    // Draw main timeline line
    svg.append('line')
        .attr('x1', 50)
        .attr('y1', 200)
        .attr('x2', 1050)
        .attr('y2', 200)
        .attr('stroke', '#4ECDC4')
        .attr('stroke-width', 4);

    // Draw milestone groups
    const groups = svg.selectAll('g.milestone')
        .data(milestones)
        .enter()
        .append('g')
        .attr('class', 'milestone')
        .attr('transform', d => `translate(${xPositions[d.date]}, ${d.y})`);

    // Add circles for milestones
    groups.append('circle')
        .attr('r', d => {
            if (d.type === 'critical' || d.type === 'critical-future') return 12;
            if (d.type === 'issue') return 8;
            return 10;
        })
        .attr('fill', d => {
            switch(d.type) {
                case 'start': return '#95E1D3';
                case 'completed': return '#4ECDC4';
                case 'issue': return '#FFD93D';
                case 'critical': return '#FF6B6B';
                case 'critical-future': return '#FF6B6B';
                case 'future': return '#A8E6CF';
                default: return '#4ECDC4';
            }
        })
        .attr('stroke', '#fff')
        .attr('stroke-width', 2);

    // Add connecting lines from timeline to offset events
    groups.filter(d => d.y !== 200)
        .append('line')
        .attr('x1', 0)
        .attr('y1', 0)
        .attr('x2', 0)
        .attr('y2', 200 - d => d.y)
        .attr('stroke', '#666')
        .attr('stroke-width', 2)
        .attr('stroke-dasharray', '4,4');

    // Add date labels
    groups.append('text')
        .attr('y', -20)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '11px')
        .attr('font-weight', 'bold')
        .text(d => d.date);

    // Add main labels
    groups.append('text')
        .attr('y', 30)
        .attr('text-anchor', 'middle')
        .attr('fill', '#fff')
        .attr('font-size', '12px')
        .each(function(d) {
            const text = d3.select(this);
            const words = d.label.split(' ');
            let line = [];
            let lineNumber = 0;
            const lineHeight = 1.2;

            words.forEach(word => {
                line.push(word);
                if (line.join(' ').length > 15) {
                    if (line.length > 1) {
                        line.pop();
                        text.append('tspan')
                            .attr('x', 0)
                            .attr('dy', lineNumber === 0 ? 0 : `${lineHeight}em`)
                            .text(line.join(' '));
                        line = [word];
                        lineNumber++;
                    }
                }
            });

            if (line.length > 0) {
                text.append('tspan')
                    .attr('x', 0)
                    .attr('dy', lineNumber === 0 ? 0 : `${lineHeight}em`)
                    .text(line.join(' '));
            }
        });

    // Add detail labels
    groups.filter(d => d.detail)
        .append('text')
        .attr('y', 70)
        .attr('text-anchor', 'middle')
        .attr('fill', '#999')
        .attr('font-size', '10px')
        .text(d => d.detail);

    // Add legend
    const legend = svg.append('g')
        .attr('transform', 'translate(50, 400)');

    const legendItems = [
        { label: 'Completed', color: '#4ECDC4' },
        { label: 'Issues/Delays', color: '#FFD93D' },
        { label: 'Critical Events', color: '#FF6B6B' },
        { label: 'Planned', color: '#A8E6CF' }
    ];

    legendItems.forEach((item, i) => {
        const g = legend.append('g')
            .attr('transform', `translate(${i * 150}, 0)`);

        g.append('circle')
            .attr('r', 6)
            .attr('fill', item.color);

        g.append('text')
            .attr('x', 15)
            .attr('y', 5)
            .attr('fill', '#fff')
            .attr('font-size', '12px')
            .text(item.label);
    });
}