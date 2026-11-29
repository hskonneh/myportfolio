// script.js

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeToggleMobile = document.getElementById('theme-toggle-mobile');
    const hamburgerToggle = document.getElementById('hamburger-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const body = document.body;
    const heroName = document.getElementById('hero-name');
    const heroTitle = document.getElementById('hero-title');
    const contactEmail = document.getElementById('contact-email');
    const contactLinkedin = document.getElementById('contact-linkedin');
    const contactMobile = document.getElementById('contact-mobile');
    const currentYear = document.getElementById('current-year');
    const footerLinkedin = document.getElementById('footer-linkedin');
    const footerGithub = document.getElementById('footer-github');
    const contactForm = document.getElementById('contact-form');

    // Set current year in footer
    currentYear.textContent = new Date().getFullYear();

    // Function to apply theme
    const applyTheme = (isDarkMode) => {
        if (isDarkMode) {
            body.classList.add('dark-mode');
            if (themeToggle) {
                const button = themeToggle.querySelector('span');
                button.textContent = 'Light Mode';
                themeToggle.innerHTML = '<i class="fas fa-sun text-lg"></i><span>Light Mode</span>';
            }
            if (themeToggleMobile) themeToggleMobile.innerHTML = '<i class="fas fa-sun text-xl"></i>';
        } else {
            body.classList.remove('dark-mode');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon text-lg"></i><span>Dark Mode</span>';
            }
            if (themeToggleMobile) themeToggleMobile.innerHTML = '<i class="fas fa-moon text-xl"></i>';
        }
    };

    // Check for saved theme preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (savedTheme === null && prefersDark)) {
        applyTheme(true);
    } else {
        applyTheme(false);
    }

    // Theme toggle event listener for desktop button
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDarkMode = body.classList.contains('dark-mode');
            applyTheme(!isDarkMode);
            localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
        });
    }

    // Theme toggle event listener for mobile button
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener('click', () => {
            const isDarkMode = body.classList.contains('dark-mode');
            applyTheme(!isDarkMode);
            localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
        });
    }

    // Hamburger menu functionality
    if (hamburgerToggle && sidebar && sidebarOverlay) {
        hamburgerToggle.addEventListener('click', () => {
            sidebar.classList.toggle('sidebar-open');
            sidebarOverlay.classList.toggle('hidden');
            body.style.overflow = sidebar.classList.contains('sidebar-open') ? 'hidden' : 'auto';
        });

        // Close sidebar when clicking overlay
        sidebarOverlay.addEventListener('click', () => {
            sidebar.classList.remove('sidebar-open');
            sidebarOverlay.classList.add('hidden');
            body.style.overflow = 'auto';
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 1024 && 
                !sidebar.contains(e.target) && 
                !hamburgerToggle.contains(e.target) &&
                sidebar.classList.contains('sidebar-open')) {
                sidebar.classList.remove('sidebar-open');
                sidebarOverlay.classList.add('hidden');
                body.style.overflow = 'auto';
            }
        });

        // Close sidebar on window resize to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 1024) {
                sidebar.classList.remove('sidebar-open');
                sidebarOverlay.classList.add('hidden');
                body.style.overflow = 'auto';
            }
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile sidebar after navigation
                if (window.innerWidth < 1024) {
                    sidebar.classList.remove('sidebar-open');
                    sidebarOverlay.classList.add('hidden');
                    body.style.overflow = 'auto';
                }

                // Update active navigation link
                updateActiveNavLink(this.getAttribute('href'));
            }
        });
    });

    // Function to update active navigation link
    function updateActiveNavLink(href) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`.nav-link[href="${href}"]`)?.classList.add('active');
    }

    // Contact form handling
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Basic validation
            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Create mailto link
            const subject = `Contact from ${name}`;
            const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
            const mailtoLink = `mailto:hassan.konneh@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="fas fa-check mr-2"></i>Message Sent!';
            submitButton.classList.add('bg-green-600', 'hover:bg-green-700');
            
            // Reset form
            contactForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                submitButton.classList.remove('bg-green-600', 'hover:bg-green-700');
            }, 3000);
        });
    }

    // Scroll spy for navigation
    function handleScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                updateActiveNavLink(`#${sectionId}`);
            }
        });
    }

    // Throttled scroll event
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(handleScrollSpy, 10);
    });

    // Initial scroll spy check
    handleScrollSpy();

    // Placeholder for dynamic content - replace with actual data fetching
    const portfolioData = {
        personalInfo: {
            name: "Hassan Sidique Konneh",
            title: "Development Economist, Researcher, Data Specialist, Developer, and AI Enthusiast",
            email: "hssnknnh@gmail.com", // Replace with actual email
            linkedin: "https://www.linkedin.com/in/hskonneh", // Replace with actual LinkedIn
            mobile: "+232 (0) 76 458 340" // Replace with actual mobile
        },
        experience: [
            {
                category: "Academic",
                theme: "academic",
                title: "University Graduation",
                company: "University Education",
                focus: "Foundational academic training in technology and data science.",
                skills: ["Technology", "Data science"],
                impact: "Technology & data science foundation",
                icon: "fa-graduation-cap"
            },
            {
                category: "Professional / Training",
                theme: "field",
                title: "Training of Trainers (ToT)",
                company: "Statistics Sierra Leone",
                focus: "Capacity building and technical training facilitation.",
                skills: ["Capacity building", "Technical training"],
                impact: "Capacity building",
                icon: "fa-chalkboard-teacher"
            },
            {
                category: "Leadership / Technical",
                theme: "field",
                title: "District GIS Census Technical Lead Officer",
                company: "Statistics Sierra Leone — Census Project",
                focus: "District-wide spatial data collection, mapping, and technical supervision.",
                skills: ["GIS", "Spatial data", "Technical supervision"],
                impact: "District spatial data",
                icon: "fa-map-marked-alt"
            },
            {
                category: "Data Management",
                theme: "data",
                title: "Data Preparation Assistant",
                company: "Statistics Sierra Leone",
                focus: "Data cleaning, validation, and pre-processing pipeline management.",
                skills: ["Data cleaning", "Validation", "Pre-processing"],
                impact: "Validated, field-ready data",
                icon: "fa-database"
            },
            {
                category: "Geospatial",
                theme: "field",
                title: "GIS Coding Officer",
                company: "Statistics Sierra Leone",
                focus: "Spatial data coding, geographic boundary mapping, and attribute assignment.",
                skills: ["GIS", "Spatial coding", "Boundary mapping"],
                impact: "Mapped boundaries & coded attributes",
                icon: "fa-map"
            },
            {
                category: "Technical Operations",
                theme: "field",
                title: "Device Provisioning and Management Assistant",
                company: "Statistics Sierra Leone",
                focus: "Hardware configuration, deployment, and mobile device management (MDM) for field data collection.",
                skills: ["Device provisioning", "MDM", "Mobile data collection"],
                impact: "Field device readiness",
                icon: "fa-mobile-alt"
            },
            {
                category: "Data Quality",
                theme: "data",
                title: "District Data Quality Management Officer",
                company: "Statistics Sierra Leone",
                focus: "Real-time data auditing, error resolution, and quality assurance during large-scale operations.",
                skills: ["Data Quality", "Auditing", "Quality assurance"],
                impact: "Reliable operational data",
                icon: "fa-shield-alt"
            },
            {
                category: "Software Engineering",
                theme: "software",
                title: "Full-Stack Web and Mobile Developer",
                company: "Web & Mobile Development",
                focus: "End-to-end design, development, and deployment of web and mobile applications.",
                skills: ["Web development", "Mobile Dev", "Deployment"],
                impact: "Designed and deployed applications",
                icon: "fa-code"
            },
            {
                category: "Data Science",
                theme: "data",
                title: "Data Analyst",
                company: "Data Analytics",
                focus: "Exploratory data analysis, statistical modeling, and business intelligence dashboards.",
                skills: ["Data analysis", "Statistical modeling", "BI dashboards"],
                impact: "Analysis to business intelligence",
                icon: "fa-chart-bar"
            },
            {
                category: "Enterprise Data",
                theme: "data",
                title: "Data Management Specialist",
                company: "Data Strategy",
                focus: "Data governance, database architecture, and enterprise data lifecycle management.",
                skills: ["Data governance", "Database architecture", "Data lifecycle"],
                impact: "Managed enterprise data lifecycle",
                icon: "fa-sitemap"
            },
            {
                category: "Strategy & Advisory",
                theme: "strategy",
                title: "Junior Advisor – Strengthening the Digital Ecosystem in Sierra Leone",
                company: "Digital Ecosystem Development",
                focus: "Strategic advisory on national digital infrastructure, data policy, and tech ecosystem growth.",
                skills: ["Digital infrastructure", "Data policy", "Tech ecosystem"],
                impact: "National digital ecosystem",
                icon: "fa-globe"
            },
            {
                category: "Future Aspirations",
                theme: "future",
                title: "Aspiring Data Scientist",
                company: "Current Horizon / Next Goal",
                focus: "Mastering advanced data science techniques, statistical modeling, and machine learning using R via DataCamp.",
                skills: ["R", "DataCamp", "Machine learning"],
                impact: "R-powered data science",
                icon: "fa-flask"
            }
        ],
        projects: [
            {
                name: "My Portfolio",
                description: "My personal portfolio website.",
                language: "HTML, CSS, JavaScript",
                url: "https://github.com/hskonneh/myportfolio"
            },
            {
                name: "SurveyVault",
                description: "A repository created to help data acquizition specalists using Open Data Kits - Kobo, XLS FORM.😎📊📈",
                language: "XLSForm Logic",
                url: "https://github.com/hskonneh/SurveyVault"
            },
            {
                name: "Econometric Analysis with Stata",
                description: "Econometric analysis project using Stata.",
                language: "STATA",
                url: "https://github.com/hskonneh/econometric_analysis_stata"
            },
            {
                name: "Python for Data Science",
                description: "My code base for all my data related learning",
                language: "Jupyter Notebook",
                url: "https://github.com/hskonneh/python"
            },
            {
                name: "Student Online Registration System",
                description: "This repository was created to help learners of bootstrap, Php, Mysql, html and CSS create an online registration form that will store the inserted data into a mysql database and display it on the browser if needed.",
                language: "CSS",
                url: "https://github.com/hskonneh/Student_online_registeration_system"
            },
            {
                name: "ALX Polly",
                description: "A polling application for ALX.",
                language: "TypeScript",
                url: "https://github.com/hskonneh/alx-polly"
            }
        ]
    };

    // Populate Hero Section
    if (heroName) heroName.textContent = portfolioData.personalInfo.name;
    if (heroTitle) heroTitle.textContent = portfolioData.personalInfo.title;

    // Populate Contact Info
    if (contactEmail) {
        contactEmail.href = `mailto:${portfolioData.personalInfo.email}`;
        contactEmail.textContent = portfolioData.personalInfo.email;
    }
    if (contactLinkedin) {
        contactLinkedin.href = portfolioData.personalInfo.linkedin;
        contactLinkedin.textContent = portfolioData.personalInfo.linkedin.split('/').pop();
    }
    if (contactMobile) contactMobile.textContent = portfolioData.personalInfo.mobile;

    // Populate Footer Social Links
    if (footerLinkedin) footerLinkedin.href = portfolioData.personalInfo.linkedin;
    if (footerGithub) footerGithub.href = "https://github.com/hskonneh"; // Assuming a fixed GitHub URL for now

    // Populate the career roadmap
    const experienceContainer = document.getElementById('experience-container');
    if (experienceContainer) {
        portfolioData.experience.forEach((milestone, index) => {
            const item = document.createElement('article');
            item.className = `career-timeline-item timeline-${milestone.theme}`;
            item.setAttribute('role', 'listitem');

            const card = document.createElement('div');
            card.className = 'timeline-card';

            const cardHeader = document.createElement('div');
            cardHeader.className = 'timeline-card-header';

            const number = document.createElement('span');
            number.className = 'timeline-number';
            number.textContent = String(index + 1).padStart(2, '0');

            const category = document.createElement('span');
            category.className = 'timeline-category';
            category.textContent = milestone.category;
            cardHeader.append(number, category);

            const title = document.createElement('h3');
            title.className = 'timeline-title';
            title.textContent = milestone.title;

            const company = document.createElement('p');
            company.className = 'timeline-company';
            company.textContent = milestone.company;

            const focusLabel = document.createElement('span');
            focusLabel.className = 'timeline-label';
            focusLabel.textContent = 'Focus';

            const focus = document.createElement('p');
            focus.className = 'timeline-focus';
            focus.textContent = milestone.focus;

            const skills = document.createElement('div');
            skills.className = 'timeline-skills';
            skills.setAttribute('aria-label', 'Related skills');
            milestone.skills.forEach(skill => {
                const badge = document.createElement('span');
                badge.className = 'timeline-skill';
                badge.textContent = skill;
                skills.appendChild(badge);
            });

            const impact = document.createElement('div');
            impact.className = 'timeline-impact';

            const impactIcon = document.createElement('i');
            impactIcon.className = 'fas fa-bullseye';
            impactIcon.setAttribute('aria-hidden', 'true');

            const impactContent = document.createElement('div');
            const impactLabel = document.createElement('span');
            impactLabel.className = 'timeline-label';
            impactLabel.textContent = 'Impact focus';
            const impactText = document.createElement('strong');
            impactText.textContent = milestone.impact;
            impactContent.append(impactLabel, impactText);
            impact.append(impactIcon, impactContent);

            card.append(cardHeader, title, company, focusLabel, focus, skills, impact);

            const node = document.createElement('span');
            node.className = 'timeline-node';
            node.setAttribute('aria-hidden', 'true');
            const icon = document.createElement('i');
            icon.className = `fas ${milestone.icon}`;
            node.appendChild(icon);

            item.append(card, node);
            experienceContainer.appendChild(item);
        });
    }

    // Populate Projects Section
    const projectsContainer = document.getElementById('projects-container');
    if (projectsContainer) {
        portfolioData.projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.classList.add('project-card', 'bg-white', 'dark:bg-gray-800', 'p-6', 'rounded-lg', 'shadow-lg', 'transform', 'transition', 'duration-300', 'ease-in-out', 'hover:scale-105', 'hover:shadow-xl');
            projectCard.innerHTML = `
                <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">${project.name}</h3>
                <p class="text-gray-700 dark:text-gray-300 mb-4">${project.description}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">Language: ${project.language}</p>
                <a href="${project.url}" target="_blank" class="text-blue-600 dark:text-blue-400 hover:underline font-medium">View Project <i class="fas fa-external-link-alt ml-1"></i></a>
            `;
            projectsContainer.appendChild(projectCard);
        });
    }

    // Populate Services Section (example, assuming a similar structure to projects for now)
    const servicesList = document.querySelector('.services-list');
    if (servicesList) {
        // Clear existing placeholder content if any
        servicesList.innerHTML = '';

        const servicesData = [
            "Research",
            "Data Analytics",
            "Statistical Modeling & Econometrics",
            "Data Management & Database Design",
            "Geographic Information Systems (GIS)",
            "Full Stack Web & Mobile Development",
            "AI Integration & Development",
            "Systemic Advisory",
            "Project Management & Monitoring and Evaluation",
            "Digital Skills Training",
            "AI Prompt Development",
            "AI Context Development"
        ];

        servicesData.forEach(service => {
            const serviceCard = document.createElement('div');
            serviceCard.classList.add('service-card', 'bg-white', 'dark:bg-gray-800', 'p-4', 'rounded-lg', 'shadow-md', 'text-lg', 'font-medium', 'transform', 'transition', 'duration-300', 'ease-in-out', 'hover:scale-105', 'hover:shadow-xl');
            serviceCard.textContent = service;
            servicesList.appendChild(serviceCard);
        });
    }
});