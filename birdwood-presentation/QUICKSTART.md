# 🚀 Quick Start Guide

## Instant Start (30 seconds)

```bash
cd birdwood-presentation
./start.sh
```

That's it! The presentation will open in your browser at `http://localhost:8080`

---

## What You'll See

### Theme Switcher (Top Right)
```
┌─────────────────────────┐
│ [Modern Dark]           │
│ [Corporate Blue]        │
│ [Minimal White]         │
│ [Cyberpunk]            │
│ [Nature Green]          │
└─────────────────────────┘
```
Click any button to instantly change the look!

### Navigation
```
        ↑
        │  (vertical/nested slides)
        │
←───────●───────→  (main slides)
        │
        ↓
```

### Slide Overview (Press ESC)
```
┌────┬────┬────┬────┬────┐
│ 1  │ 2  │ 3  │ 4  │ 5  │
├────┼────┼────┼────┼────┤
│ 6  │ 7  │ 8  │ 9  │ 10 │
├────┼────┼────┼────┼────┤
│ 11 │ 12 │ 13 │ 14 │ 15 │
└────┴────┴────┴────┴────┘
```
Click any slide to jump to it!

---

## 5 Themes Preview

### 1️⃣ Modern Dark (Default)
```
🎨 Colors: Cyan & Pink on Dark
💼 Style: Tech/Professional
✨ Vibe: Sleek & Modern
```

### 2️⃣ Corporate Blue
```
🎨 Colors: Blue & Orange on Navy
💼 Style: Business/Executive
✨ Vibe: Professional & Trustworthy
```

### 3️⃣ Minimal White
```
🎨 Colors: Dark Text on White
💼 Style: Clean/Minimalist
✨ Vibe: Print-Friendly & Clear
```

### 4️⃣ Cyberpunk
```
🎨 Colors: Neon Cyan & Hot Pink
💼 Style: Futuristic/Bold
✨ Vibe: High-Tech & Dramatic
```

### 5️⃣ Nature Green
```
🎨 Colors: Forest Green & Earth
💼 Style: Organic/Natural
✨ Vibe: Calm & Grounded
```

---

## Interactive Timeline

```
Aug 2023 ●────●────●────●────●────⚠────⚠────⚠────●────●────○────○ Oct 2025
         │    │    │    │    │    │    │    │    │    │    │    │
      Start  R1   R2  Delay Issue Fix Stop  R3  Issue PE  AEMO Final
```

- **●** Completed milestone
- **⚠** Issues/delays
- **○** Future planned
- Hover for details!

---

## Resource Chart

```
  100% │
       │
       │         ┌─────────┐
   70% │         │         │
       │         │ BLOCKED │ 🔴 70%
       │         │         │
       │         └─────────┘
   30% │  ┌──────┐
       │  │ACTIVE│ 🟢 30%
     0% └──┴──────┴─────────
```

---

## Key Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` | Next slide (horizontal) |
| `←` | Previous slide |
| `↓` | Nested slide down |
| `↑` | Nested slide up |
| `Space` | Next slide |
| `ESC` | Overview mode |
| `F` | Fullscreen |
| `B` | Blackout/Pause |

---

## Cool Features to Try

### 1. Auto-Animate
Navigate to slide 2-3 (Executive Summary)
Watch the title smoothly shrink and content fade in!

### 2. Fragment Animations
Many slides reveal content step-by-step
Press `→` multiple times on one slide

### 3. Nested Slides
Slides with `↓` indicator have more detail
Examples:
- Critical Issues (3 sub-slides)
- Immediate Actions (3 sub-slides)
- Director Requirements (3 sub-slides)

### 4. Background Gradients
Notice how backgrounds change per slide
Some slides have animated gradient backgrounds

### 5. Zoom Feature
`Alt + Click` on any element to zoom in
Click again to zoom out

### 6. Data Visualizations
- Slide 4: Interactive Timeline (D3.js)
- Slide 8: Resource Chart (D3.js)

---

## Customization Quick Guide

### Change Timeline Data
Edit `js/timeline.js` line 8:
```javascript
const milestones = [
    { date: 'Aug 2023', label: 'Project Start', type: 'start', y: 200 },
    // Add your events here
];
```

### Change Chart Data
Edit `js/charts.js` line 16:
```javascript
const data = [
    { category: 'Active Work', value: 30, color: '#4ECDC4' },
    { category: 'Blocked Work', value: 70, color: '#FF6B6B' }
];
```

### Add a Slide
Edit `index.html`:
```html
<section>
    <h2>Your New Slide</h2>
    <p>Your content here</p>
</section>
```

### Create Custom Theme
1. Copy `css/theme1-modern-dark.css`
2. Rename to `css/theme6-yourname.css`
3. Change colors at top:
```css
:root {
    --primary-color: #YOUR_COLOR;
    --secondary-color: #YOUR_COLOR;
}
```
4. Add to theme switcher button list

---

## Troubleshooting

### Presentation won't load?
```bash
# Try Python server instead
python3 -m http.server 8080
# Then open: http://localhost:8080
```

### Themes not switching?
- Check browser console (F12) for errors
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### D3 charts not showing?
- Check internet connection (D3 loads from CDN)
- Open browser console for error messages
- Ensure JavaScript is enabled

### Animations choppy?
- Close other browser tabs
- Disable browser extensions
- Try Chrome/Edge (best performance)

---

## File Size

- **Total**: ~150KB (without node_modules)
- **HTML**: ~25KB
- **CSS**: ~100KB (5 themes)
- **JavaScript**: ~25KB
- **Dependencies**: Load from CDN (free)

---

## Browser Compatibility

✅ Chrome/Edge - **Recommended**
✅ Firefox - Full support
✅ Safari - Full support
✅ Opera - Full support
⚠️ IE11 - Not supported (use modern browser)

---

## Tips for Presenting

1. **Test theme beforehand** - different rooms need different themes
2. **Use ESC overview** to quickly navigate during Q&A
3. **Press B for blackout** during breaks
4. **F for fullscreen** before presenting
5. **Right-click disabled** to prevent context menu during demo
6. **Speaker notes** available with S key (if added)

---

## What Makes This Special?

✨ **5 complete themes** - not just color swaps
🎨 **Real data** - not dummy content
📊 **Interactive D3.js** - not static images
🎭 **Advanced animations** - professional transitions
📱 **Responsive** - works on any screen
⚡ **No build step** - instant preview
💾 **Saves preferences** - remembers your theme
🎓 **Well documented** - easy to customize
🚀 **Production ready** - use immediately
🎯 **Feature showcase** - learn by example

---

## Next Steps

1. ✅ Run `./start.sh` to launch
2. 🎨 Try all 5 themes
3. 🎮 Explore with arrow keys
4. 📝 Customize your data
5. 🚀 Present with confidence!

**Enjoy your presentation! 🎉**