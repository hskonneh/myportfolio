---
description:
---

## 2. CSS STYLE GUIDELINES

### 2.1 File Organization
```css
/* ============================================
   CUSTOM PROPERTIES (CSS Variables)
   ============================================ */
:root {
    --color-primary: #3B82F6;
    --color-secondary: #1F2937;
    --color-background: #F9FAFB;
    --color-text: #1F2937;
    --font-primary: 'Inter', sans-serif;
    --font-heading: 'Poppins', sans-serif;
    --spacing-xs: 0.5rem;
    --spacing-sm: 1rem;
    --spacing-md: 2rem;
    --spacing-lg: 4rem;
}

/* ============================================
   RESET & BASE STYLES
   ============================================ */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* ============================================
   TYPOGRAPHY
   ============================================ */
body {
    font-family: var(--font-primary);
    color: var(--color-text);
    line-height: 1.6;
}

/* ============================================
   LAYOUT COMPONENTS
   ============================================ */

/* ============================================
   UTILITIES & HELPERS
   ============================================ */
```

### 2.2 Naming Conventions
- **Classes:** `kebab-case` (e.g., `.project-card`, `.skill-badge`)
- **CSS Variables:** `--kebab-case` (e.g., `--color-primary`, `--spacing-md`)
- **Avoid:** camelCase, snake_case, or PascalCase in CSS

### 2.3 Property Ordering
```css
.example-class {
    /* Positioning */
    position: relative;
    top: 0;
    left: 0;
    z-index: 10;
    
    /* Display & Box Model */
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem;
    
    /* Visual */
    background-color: white;
    border: 1px solid #e5e7eb;
    border-radius: 0.5rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    
    /* Typography */
    font-family: var(--font-primary);
    font-size: 1rem;
    line-height: 1.5;
    color: var(--color-text);
    
    /* Transitions & Animations */
    transition: all 0.3s ease;
}
```

### 2.4 Responsive Design Pattern
```css
/* Mobile First Approach */
.container {
    width: 100%;
    padding: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
    .container {
        padding: 2rem;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 3rem;
    }
}
```

### 2.5 Comment Standards
```css
/* ============================================
   SECTION: PROJECT CARDS
   Purpose: Reusable card component for GitHub projects
   ============================================ */
.project-card {
    /* Card container styles */
}

/* Hover state for interactive feedback */
.project-card:hover {
    transform: translateY(-4px);
}
```