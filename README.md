# Raj Raut - Developer Portfolio

A modern, high-impact developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting Started

To run the project locally:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## How to Edit Content

This portfolio is designed to be easily updatable without touching the complex layout or animation code. All the text, links, and content are driven by the data files located in the `src/data/` directory.

### Editing Projects (`src/data/projects.ts`)
Add or remove objects in the `projects` array to update the "Selected Work" section. 
- `gradient`: Use Tailwind gradient classes (e.g., `'from-red-500 to-orange-500'`) to define the card's background color on hover.
- `confidential`: Set to `true` to display a lock icon instead of an external link.

### Editing Skills (`src/data/skills.ts`)
Update the `skillsData` array to modify the accordion items in the "Competencies" section. Group them by category.

### Editing Experience (`src/data/experience.ts`)
Add new objects to `experienceData` to update your work history timeline.

### Editing Social Links (`src/data/socials.tsx`)
Update URLs for your GitHub, LinkedIn, YouTube, Twitter, and Email in this file. The raw SVG icons are also stored here for maximum performance and zero external dependencies.

## Customization
If you want to change the primary colors, typography, or styling, open `src/index.css` and modify the CSS variables (e.g., `--bg-main`, `--text-main`, `--text-muted`). The project uses Tailwind CSS v4.
