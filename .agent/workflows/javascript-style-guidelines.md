---
description:
---

## 3. JAVASCRIPT STYLE GUIDELINES

### 3.1 File Structure
```javascript
/**
 * ============================================
 * PORTFOLIO WEBSITE - MAIN SCRIPT
 * Author: AI Agent
 * Purpose: Interactive functionality and dynamic content
 * ============================================
 */

// ============================================
// DATA LAYER
// ============================================
const portfolioData = {
    personalInfo: { /* ... */ },
    bio: "...",
    experience: [ /* ... */ ],
    education: [ /* ... */ ],
    skills: [ /* ... */ ],
    projects: [ /* ... */ ]
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

// ============================================
// DOM MANIPULATION FUNCTIONS
// ============================================

// ============================================
// EVENT HANDLERS
// ============================================

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', init);
```

### 3.2 Naming Conventions
```javascript
// Constants: SCREAMING_SNAKE_CASE
const API_BASE_URL = 'https://api.github.com';
const MAX_PROJECTS = 6;

// Variables: camelCase
let currentSection = 'hero';
const userName = 'hskonneh';

// Functions: camelCase, descriptive verbs
function renderProjects(projects) { /* ... */ }
function handleNavClick(event) { /* ... */ }
function scrollToSection(sectionId) { /* ... */ }

// Classes: PascalCase (if used)
class ProjectCard { /* ... */ }

// Private functions: prefix with underscore
function _validateEmail(email) { /* ... */ }
```

### 3.3 Function Structure
```javascript
/**
 * Renders project cards to the DOM
 * @param {Array} projects - Array of project objects
 * @param {string} containerId - ID of container element
 * @returns {void}
 */
function renderProjects(projects, containerId) {
    // Early return for validation
    if (!projects || projects.length === 0) {
        console.warn('No projects to render');
        return;
    }
    
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Container ${containerId} not found`);
        return;
    }
    
    // Clear existing content
    container.innerHTML = '';
    
    // Main logic
    projects.forEach(project => {
        const card = createProjectCard(project);
        container.appendChild(card);
    });
}
```

### 3.4 Modern JavaScript Practices
```javascript
// ✅ GOOD: Use const/let, arrow functions, template literals
const skills = ['Python', 'Stata', 'Data Analysis'];
const renderSkill = (skill) => `<span class="skill-badge">${skill}</span>`;

// ✅ GOOD: Destructuring
const { name, email, linkedin } = portfolioData.personalInfo;

// ✅ GOOD: Array methods over loops
const projectCards = projects.map(project => createProjectCard(project));

// ✅ GOOD: Optional chaining
const description = project?.description ?? 'No description available';

// ❌ BAD: var, string concatenation
var message = 'Hello ' + name;
```

### 3.5 Error Handling
```javascript
/**
 * Fetches GitHub repositories with error handling
 */
async function fetchGitHubRepos(username) {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos`);
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
        
    } catch (error) {
        console.error('Failed to fetch repositories:', error);
        return []; // Return empty array as fallback
    }
}
```

### 3.6 DOM Manipulation Standards
```javascript
// ✅ GOOD: Cache DOM queries
const navbar = document.getElementById('navbar');
const projectsContainer = document.getElementById('projects-container');

// ✅ GOOD: Use event delegation
document.addEventListener('click', (event) => {
    if (event.target.classList.contains('js-nav-link')) {
        handleNavClick(event);
    }
});

// ✅ GOOD: Create elements safely
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    // Use textContent for text (prevents XSS)
    const title = document.createElement('h3');
    title.textContent = project.name;
    
    // Use innerHTML only for trusted content
    card.appendChild(title);
    
    return card;
}
```

### 3.7 Comment Standards
```javascript
/**
 * JSDoc style for functions
 */

// Single-line comments for logic explanation
// Explain WHY, not WHAT (code should be self-explanatory)

/* 
 * Multi-line comments for complex logic
 * or important implementation notes
 */

// ============================================
// Section dividers for file organization
// ============================================
```