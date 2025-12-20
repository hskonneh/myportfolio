---
description:
---

## 6. PERFORMANCE OPTIMIZATION

### 6.1 Asset Loading
```html
<!-- Preconnect to external domains -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://cdn.jsdelivr.net">

<!-- Async/defer for non-critical scripts -->
<script src="script.js" defer></script>

<!-- Lazy loading for images -->
<img src="profile.jpg" alt="Hassan Konneh" loading="lazy">
```

### 6.2 CSS Optimization
```css
/* Minimize expensive properties */
/* ✅ GOOD: Use transform instead of position changes */
.card {
    transition: transform 0.3s ease;
}
.card:hover {
    transform: translateY(-4px);
}

/* ❌ AVOID: Animating position/layout properties */
.card:hover {
    top: -4px; /* Causes reflow */
}
```

### 6.3 JavaScript Performance
```javascript
// ✅ GOOD: Debounce scroll events
let scrollTimeout;
window.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
        updateActiveNavLink();
    }, 100);
});

// ✅ GOOD: Use requestAnimationFrame for animations
function smoothScrollTo(targetPosition) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 800;
    let start = null;
    
    function animation(currentTime) {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const progress = Math.min(timeElapsed / duration, 1);
        
        window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    requestAnimationFrame(animation);
}
```