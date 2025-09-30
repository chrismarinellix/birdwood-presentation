# Birdwood Project Presentation

Executive presentation for the Birdwood Project Round 3 status update, built with Reveal.js and D3.js.

**🚀 New to this? Check out [QUICKSTART.md](QUICKSTART.md) for a visual guide!**
**✨ Want to see all features? Read [FEATURES.md](FEATURES.md) for complete details!**

## Features

- **5 Beautiful Themes**: Switch between Modern Dark, Corporate Blue, Minimal White, Cyberpunk, and Nature Green
- **Interactive Timeline**: Visual timeline showing project milestones, delays, and critical events
- **Resource Charts**: D3.js data visualization showing team capacity utilization (30% active, 70% blocked)
- **Advanced Reveal.js Features**: Auto-animate, fragments, nested slides, gradient backgrounds, transitions
- **Executive Summary**: Key project metrics and critical issues
- **Stakeholder Assessment**: Status dashboard for AEMO, PE, Vysus Team, and Senior Leadership
- **Action Items**: Immediate actions and director requirements with checklists
- **Theme Switcher**: Live theme switching with 5 distinct visual styles

## Tech Stack

- **Reveal.js 4.6.0**: HTML presentation framework with plugins (Highlight, Notes, Zoom)
- **D3.js v7**: Data visualization library for timeline and charts
- **5 Custom Themes**: Professional color schemes optimized for presentations

## Quick Start

### Option 1: Using Node.js (Recommended)

1. Install dependencies:
```bash
npm install
```

2. Start the presentation:
```bash
npm start
```

The presentation will open automatically at `http://localhost:8080`

### Option 2: Using Python

```bash
npm run serve
```

Then open `http://localhost:8080` in your browser

### Option 3: Direct File Access

Simply open `index.html` in your web browser (some features may require a local server)

## Themes

Click the theme buttons in the top-right corner to switch between:

1. **Modern Dark**: Sleek dark theme with cyan accents
2. **Corporate Blue**: Professional blue palette for business presentations
3. **Minimal White**: Clean, light theme for print-friendly presentations
4. **Cyberpunk**: Neon gradients with glow effects and dramatic styling
5. **Nature Green**: Organic earth tones with forest-inspired colors

Your theme preference is saved automatically in localStorage.

## Navigation

- **Arrow Keys**: Navigate between slides (left/right for horizontal, up/down for vertical/nested slides)
- **Space**: Next slide
- **ESC**: Slide overview mode (see all slides at once)
- **F**: Fullscreen mode
- **S**: Speaker notes (if added)
- **Slide Number**: Bottom right shows current position
- **Progress Bar**: Bottom shows overall progress

## Slide Structure

1. **Title Slide**: Project name and date
2. **Executive Summary**: High-level status and critical dependency
3. **Project Status**: Duration, progress, budget, impact
4. **Timeline**: Interactive D3.js visualization of project milestones
5. **Critical Issues**:
   - PSSE Model Issues (High Priority)
   - AEMO Review Cycle (Medium Priority)
   - Technical Compliance (Medium Priority)
6. **Critical Path Forward**: October deliverables and timeline
7. **Resource Utilization**: Chart showing capacity distribution
8. **Immediate Actions**: September 29 - October 5 action items
9. **Stakeholder Assessment**: Status of key stakeholders
10. **Director Requirements**: Information needed by specific dates
11. **Recommendations**: Four key recommendations
12. **Closing**: Questions slide

## Reveal.js Features Demonstrated

This presentation showcases many advanced Reveal.js features:

- **Auto-Animate**: Smooth transitions between related slides (see Executive Summary)
- **Fragments**: Progressive content reveal with various animations (fade, zoom, highlight)
- **Nested Slides**: Vertical navigation for detailed subsections (Critical Issues, Actions)
- **Background Gradients**: Custom backgrounds per slide
- **Transitions**: Multiple transition styles (slide, zoom, convex)
- **Data Attributes**: `data-background`, `data-transition`, `data-auto-animate`
- **r-fit-text**: Automatic text sizing for titles
- **Speaker Notes**: Plugin support for presenter mode
- **Zoom Plugin**: Alt+click to zoom into slide details
- **Highlight Plugin**: Code syntax highlighting support

## Customization

### Updating Data

- **Timeline**: Edit `js/timeline.js` - modify the `milestones` array
- **Resource Chart**: Edit `js/charts.js` - modify the `data` array
- **Content**: Edit `index.html` - update slide content directly

### Creating Your Own Theme

1. Copy any theme file (e.g., `css/theme1-modern-dark.css`)
2. Modify the CSS variables at the top:
   - `--primary-color`: Main accent color
   - `--secondary-color`: Critical/warning color
   - `--warning-color`: Warning highlights
   - `--success-color`: Success states
3. Add your theme to `js/theme-switcher.js`
4. Add button to theme switcher in `index.html`

## File Structure

```
birdwood-presentation/
├── index.html              # Main presentation file
├── package.json            # Node.js dependencies and scripts
├── README.md              # This file
├── css/
│   ├── theme1-modern-dark.css      # Theme 1: Modern Dark
│   ├── theme2-corporate-blue.css   # Theme 2: Corporate Blue
│   ├── theme3-minimal-white.css    # Theme 3: Minimal White
│   ├── theme4-cyberpunk.css        # Theme 4: Cyberpunk
│   └── theme5-nature-green.css     # Theme 5: Nature Green
├── js/
│   ├── timeline.js        # D3.js timeline visualization
│   ├── charts.js          # D3.js resource charts
│   └── theme-switcher.js  # Theme switching logic
└── images/                # (optional) Add images here
```

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Presentation Tips

1. Use **ESC** to get an overview of all slides
2. Press **F** for fullscreen mode during presentation
3. Use arrow keys for precise navigation
4. Vertical slides (nested sections) use up/down arrows
5. Share link with `#/slide-number` to jump to specific slides

## Export to PDF

1. Open presentation in Chrome
2. Add `?print-pdf` to the URL (e.g., `http://localhost:8080?print-pdf`)
3. Open Print dialog (Ctrl/Cmd + P)
4. Set destination to "Save as PDF"
5. Set layout to "Landscape"
6. Save

## Dependencies (CDN)

All dependencies are loaded via CDN (no installation required):
- Reveal.js 4.6.0
- D3.js v7

## License

MIT