---
description:
---

## 4. TAILWIND CSS INTEGRATION

### 4.1 Utility-First Approach
```html
<!-- ✅ GOOD: Compose with utilities -->
<div class="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">

<!-- ❌ AVOID: Excessive custom CSS when utilities exist -->
<div class="custom-centered-card">
```

### 4.2 Custom Component Pattern
```css
/* style.css - For truly unique styles */

/* Combine Tailwind utilities with custom properties */
.project-card {
    @apply flex flex-col p-6 bg-white rounded-lg shadow-md;
    /* Custom styles that don't exist in Tailwind */
    backdrop-filter: blur(10px);
}

/* OR use custom classes for repeated patterns */
.btn-primary {
    @apply px-6 py-3 bg-blue-600 text-white rounded-lg font-medium;
    @apply hover:bg-blue-700 transition-colors duration-200;
}
```

### 4.3 Responsive Utilities
```html
<!-- Mobile-first responsive design -->
<div class="
    text-sm 
    sm:text-base 
    md:text-lg 
    lg:text-xl
    p-4 
    sm:p-6 
    md:p-8
    grid 
    grid-cols-1 
    sm:grid-cols-2 
    lg:grid-cols-3 
    gap-4
">
```