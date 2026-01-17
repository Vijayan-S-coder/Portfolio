// DOM Elements
const projectsContainer = document.getElementById('projects-grid');
const experienceContainer = document.getElementById('experience-timeline');
const skillsContainer = document.getElementById('skills-container');
const contactContainer = document.getElementById('contact-info');

// 1. Render Projects
const loadProjects = () => {
    if (!projectsContainer) return;

    projectsContainer.innerHTML = PROJECTS.map(project => `
        <div class="project-card">
            <h3>${project.title}</h3>
            <span class="badge">${project.badge}</span>
            <p>${project.description}</p>
            <div class="tech-stack">
                ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.repo}" class="btn-sm"><i class="fab fa-github"></i> GitHub</a>
            </div>
        </div>
    `).join('');
};

// 2. Render Experience
const loadExperience = () => {
    if (!experienceContainer) return;

    experienceContainer.innerHTML = EXPERIENCE.map(exp => `
        <div class="timeline-item">
            <div class="timeline-content">
                <h3>${exp.role}</h3>
                <h4>${exp.company}</h4>
                <span class="date">${exp.location}</span>
                <p>${exp.description}</p>
            </div>
        </div>
    `).join('');
};

// 3. Render Skills
const loadSkills = () => {
    if (!skillsContainer) return;

    skillsContainer.innerHTML = SKILLS.map(category => `
        <div class="skill-category">
            <h3>${category.category}</h3>
            <div class="skill-tags">
                ${category.items.map(skill => `<span>${skill}</span>`).join('')}
            </div>
        </div>
    `).join('');
};

// 4. Render Contact Info
const loadContact = () => {
    if (!contactContainer) return;

    // Generate email paragraphs
    const emailHtml = CONTACT.emails.map(email =>
        `<p><i class="fas fa-envelope"></i> ${email}</p>`
    ).join('');

    contactContainer.innerHTML = `
        <p><i class="fas fa-phone"></i> ${CONTACT.phone}</p>
        ${emailHtml}
        <div class="social-links">
            <a href="${CONTACT.linkedin}" target="_blank"><i class="fab fa-linkedin"></i></a>
            <a href="${CONTACT.github}" target="_blank"><i class="fab fa-github"></i></a>
        </div>
    `;
};

// --- Typing Effect Logic ---
const roles = [
    "Full Stack Developer",
    "AI Enthusiast",
    "Researcher",
    "Open Source Contributor"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 100;
const deleteSpeed = 50;
const pauseTime = 2000;

const typeWriterElement = document.getElementById('typewriter');

function typeWriter() {
    if (!typeWriterElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typeWriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeWriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeWriter, pauseTime);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeWriter, 500);
    } else {
        setTimeout(typeWriter, isDeleting ? deleteSpeed : typeSpeed);
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Hide Loader
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.display = 'none';
        }, 800);
    }

    // 2. Start Typing
    typeWriter();

    // 3. Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 4. Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                // Close menu if open
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

    // 5. Load Dynamic Data
    loadProjects();
    loadExperience();
    loadSkills();
    loadContact();
});
