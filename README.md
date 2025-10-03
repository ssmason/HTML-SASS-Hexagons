# Hexagon Grid Layout (HTML & SASS)

This project demonstrates how to build a flexible two-column layout with a responsive grid of SVG hexagons on the left and descriptive text on the right. It uses plain HTML and SASS (compiled to CSS).

---

## HTML Structure

The HTML is divided into two main columns inside a single `<section>` element:

```html
<section>
    <div class="container">
        <div class="left-col">
            <!-- Hexagon grid -->
        </div>

        <div class="right-col">
            <!-- Text content -->
        </div>
    </div>
</section>
```

### Left Column

The left column contains a series of SVG hexagons arranged in a grid. The markup looks like this:

```html
<div class="left-col">
    <div class="hexagon-cells">
        <div class="hexagon-cell-container">
            <div id="hexagon1" class="hexagon-cell-hexagon">
                <svg viewBox="0 0 100 86.602" preserveAspectRatio="none" class="hexagon-cell-svg">
                    <polygon points="25,0 75,0 100,43.301 75,86.602 25,86.602 0,43.301"
                             fill="none" stroke="#fbc953" vector-effect="non-scaling-stroke"/>
                </svg>
            </div>
            <!-- additional hexagons follow -->
        </div>
    </div>
</div>
```

Each hexagon is created with an `<svg>` element containing a single `<polygon>`. The polygon uses six points to form a regular hexagon. Multiple hexagons are placed inside a grid to create a staggered pattern.

Individual hexagons are given IDs (`hexagon1`, `hexagon2`, etc.) to control their grid placement and background images through CSS.

### Right Column

The right column contains static content:

```html
<div class="right-col">
    <h2>HTML - CSS - Hexagons</h2>
    <p>This layout uses HTML and CSS to create a responsive grid of hexagon shapes. The hexagons are created using SVG polygons, which allows for precise control over their shape and appearance.</p>
    <p>The hexagons are arranged in a staggered grid pattern, which creates a visually interesting layout. The grid is responsive, meaning that it adjusts to fit the size of the screen, making it suitable for use on a variety of devices.</p>
    <p>This design is ideal for showcasing content in a unique and engaging way, and can be easily customized to fit different themes and styles.</p>
</div>
```

---

## SASS Overview

The SASS file styles the hexagon grid and positions the left and right columns.

### Variables and Container

At the top of the `.hexagon-cells` block, CSS variables are defined:

```scss
--u: clamp(14px, 4vmin, 32px);  /* base size unit for the hexagons */
--bc: #fbc953;                 /* border color */
--bw: 2.5;                     /* border width */
```

These variables control the overall scale and color of the hexagons.

The `.hexagon-cell-container` uses CSS Grid to arrange the hexagons:

- `grid-template-columns` defines a repeating pattern of narrow and wide columns to support up to four hexagon columns.
- `grid-template-rows` defines the vertical spacing. Each hexagon spans two rows to create a staggered pattern.
- `justify-content: center` centers the entire grid within its container.

### Hexagon Shape

Each `.hexagon-cell-hexagon` is a grid cell containing:

- A transparent background with a hexagonal `clip-path`.
- An absolutely positioned SVG that provides the visible border.
- Background images applied via IDs for specific cells.

The SVG polygon defines the six points of the hexagon and uses the border color and width from the variables.

### Grid Placement

Each hexagon is positioned on the grid using `grid-area` properties. For example:

```scss
#hexagon1  { grid-area: 1 / 3 / span 2 / span 3; }
#hexagon2  { grid-area: 3 / 3 / span 2 / span 3; }
#hexagon3  { grid-area: 5 / 3 / span 2 / span 3; }
```

The four values in `grid-area` correspond to:

1. Row start  
2. Column start  
3. Row span  
4. Column span

This allows precise placement of each hexagon in the staggered pattern.

### Background Images

Individual hexagons are given background images based on their IDs:

```scss
#hexagon1 { background-image: url("./src/images/html5.png"); }
#hexagon2 { background-image: url("./src/images/js.png"); }
#hexagon5 { background-image: url("./src/images/drupal.png"); }
```

These images are centered, set to `contain`, and have a white background to make them stand out inside the hexagon shape.

### Motion Preferences

A media query is used to respect users' motion preferences:

```scss
@media (prefers-reduced-motion: reduce) {
    .hexagon-cell-hexagon { transition: none; }
}
```

This ensures the layout is accessible to users who prefer less motion.

---

## Layout Summary

- The **left column** uses CSS Grid to create a responsive, staggered hexagon layout.  
- The **right column** contains descriptive text.  
- The entire section is placed inside a flex container so the two columns sit side by side on larger screens.  
- SVG polygons are used to draw precise, scalable hexagons.  
- Background images are applied to individual hexagons for customization.  

This structure provides a clean and flexible starting point for creating visually interesting layouts using only HTML, CSS, and SASS.

---

## Local Development

To get started with this project locally, follow these steps:

### 1. Clone the Repository
```bash
git clone https://github.com/ssmason/HTML-SASS-Hexagons.git HTML-SASS-Hexagons  
cd HTML-SASS-Hexagons
```

### 2. Install Dependencies
The project uses **Node.js** and **npm** to manage development dependencies such as Gulp and PostCSS.

```bash
npm install
```

### 3. Run the Development Build
Start the development environment with automatic SASS compilation and BrowserSync:

```bash
npm run dev
```

This will:
- Compile your SASS files into CSS.  
- Watch for file changes.  
- Automatically refresh your browser on save.

### 4. Build for Production
When you're ready to create an optimized build:

```bash
npm run build
```

This will generate minified CSS and prepare everything for deployment.

---

### Prerequisites
Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher recommended)  
- npm (comes with Node)  
- A modern browser for testing

## Preview

Below is a preview of the final layout:

![Hexagon Layout Preview](./src/images/hexagons-screen-shot.png)

After some updates reducing size of the icons on background and coloring the hexagons


![Hexagon Layout Preview](./src/images/hexagons-screen-shot-colored.png)
