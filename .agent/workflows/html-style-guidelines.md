---
description:
---

## 1. HTML STYLE GUIDELINES

### 1.1 Document Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Hassan Sidique Konneh - Data Analyst & Economist Portfolio">
    <title>Hassan Sidique Konneh | Portfolio</title>
    
    <!-- Tailwind CSS CDN -->
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Custom Styles -->
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <!-- Content here -->
    <script src="script.js"></script>
</body>
</html>
```

### 1.2 Semantic HTML Requirements
- **MUST** use semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **MUST** include proper ARIA labels for accessibility
- **MUST** provide `alt` attributes for all images
- **MUST** use heading hierarchy correctly (h1 → h2 → h3, no skipping levels)

### 1.3 ID and Class Naming Conventions
```html
<!-- Section IDs: lowercase with hyphens -->
<section id="hero-section">
<section id="about-section">
<section id="projects-section">

<!-- Component Classes: BEM-style or descriptive -->
<div class="project-card">
<div class="skill-badge">
<button class="cta-button">

<!-- Tailwind utility classes: always last -->
<div class="project-card flex flex-col p-6 rounded-lg shadow-md">
```

**Rules:**
- Section IDs: `kebab-case` (e.g., `hero-section`, `contact-section`)
- Component classes: descriptive, `kebab-case` (e.g., `project-card`, `nav-link`)
- JavaScript hooks: prefix with `js-` (e.g., `js-menu-toggle`, `js-scroll-target`)

### 1.4 Indentation and Formatting
- **Indentation:** 4 spaces (no tabs)
- **Line Length:** Maximum 100 characters per line
- **Attributes:** One attribute per line if more than 3 attributes
```html
<!-- Good: Few attributes -->
<img src="profile.jpg" alt="Hassan Konneh" class="rounded-full">

<!-- Good: Many attributes -->
<a 
    href="https://github.com/hskonneh" 
    target="_blank" 
    rel="noopener noreferrer"
    class="text-blue-600 hover:text-blue-800"
>
    GitHub Profile
</a>
```

### 1.5 Comment Standards
```html
<!-- ============================================
     NAVIGATION BAR
     ============================================ -->
<nav id="navbar">
    <!-- Mobile menu toggle button -->
    <button class="js-menu-toggle">Menu</button>
</nav>

<!-- ============================================
     HERO SECTION
     ============================================ -->
<section id="hero-section">
    <!-- Content -->
</section>
```