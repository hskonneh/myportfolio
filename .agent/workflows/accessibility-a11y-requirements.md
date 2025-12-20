---
description:
---

## 5. ACCESSIBILITY (A11Y) REQUIREMENTS

### 5.1 Semantic HTML Checklist

- [ ] All images have descriptive `alt` attributes
- [ ] Form inputs have associated `<label>` elements
- [ ] Buttons and links have meaningful text (not "click here")
- [ ] Heading hierarchy is logical (h1 → h2 → h3)

### 5.2 ARIA Implementation

```html
<!-- Navigation -->
<nav aria-label="Main navigation">
  <button
    aria-label="Toggle navigation menu"
    aria-expanded="false"
    class="js-menu-toggle"
  >
    Menu
  </button>
</nav>

<!-- Skip to content link -->
<a href="#main-content" class="skip-to-content"> Skip to main content </a>

<!-- Sections with landmarks -->
<main id="main-content" role="main">
  <section aria-labelledby="about-heading">
    <h2 id="about-heading">About Me</h2>
  </section>
</main>
```

### 5.3 Keyboard Navigation

```javascript
// Ensure all interactive elements are keyboard accessible
document.querySelectorAll(".js-nav-link").forEach((link) => {
  link.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      link.click();
    }
  });
});
```

### 5.4 Color Contrast Requirements

```css
/* MUST meet WCAG AA standards (4.5:1 for normal text) */
:root {
  --color-text: #1f2937; /* Dark gray on white: 12.63:1 ✅ */
  --color-link: #3b82f6; /* Blue on white: 4.56:1 ✅ */
  --color-link-hover: #2563eb; /* Darker blue: 6.14:1 ✅ */
}
```
