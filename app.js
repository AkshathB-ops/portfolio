// ============================================================
//  AKSHATH PORTFOLIO — APP LOGIC
//  This file reads CONFIG (from config.js) and builds the site.
//  You shouldn't need to edit this file — edit config.js instead.
// ============================================================

// SVG icons
const icons = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
};

// ── PAGE TITLE ─────────────────────────────────────────────
document.getElementById("page-title").textContent = `${CONFIG.fullName} — Portfolio`;
document.getElementById("page-desc").content = `${CONFIG.tagline} based in ${CONFIG.location}.`;

// ── NAV ────────────────────────────────────────────────────
document.getElementById("nav-logo").textContent = CONFIG.name[0] + ".";

const navLinks = document.getElementById("nav-links");
CONFIG.nav.forEach(item => {
  const li = document.createElement("li");
  li.innerHTML = `<a href="${item.href}">${item.label}</a>`;
  navLinks.appendChild(li);
});

// ── HERO ───────────────────────────────────────────────────
document.getElementById("hero-eyebrow").textContent = CONFIG.tagline;
document.getElementById("hero-title").innerHTML =
  `Hi, I'm <em>${CONFIG.name}</em>`;
document.getElementById("hero-bio").textContent = CONFIG.bio;
document.getElementById("avatar-initials").textContent = CONFIG.name[0];

// Hero buttons
const heroActions = document.getElementById("hero-actions");
if (CONFIG.social.github) {
  heroActions.innerHTML += `<a href="${CONFIG.social.github}" target="_blank" class="btn btn-primary">${icons.github} GitHub</a>`;
}
if (CONFIG.social.linkedin) {
  heroActions.innerHTML += `<a href="${CONFIG.social.linkedin}" target="_blank" class="btn btn-ghost">${icons.linkedin} LinkedIn</a>`;
}

// ── ABOUT ──────────────────────────────────────────────────
document.getElementById("about-bio").textContent = CONFIG.bio;
document.getElementById("about-location").innerHTML =
  `${icons.pin.replace('svg', 'svg width="14" height="14" style="vertical-align:-2px;margin-right:4px;color:var(--accent)"')} ${CONFIG.location}`;

// Skills
const skillsGrid = document.getElementById("skills-grid");
CONFIG.skills.forEach(skill => {
  skillsGrid.innerHTML += `<span class="skill-tag">${skill}</span>`;
});

// About links (social)
const aboutLinks = document.getElementById("about-links");
const socialItems = [
  { key: "github",    label: "GitHub",    sub: "AkshathB-ops", icon: icons.github },
  { key: "linkedin",  label: "LinkedIn",  sub: "akshath-m",    icon: icons.linkedin },
  { key: "instagram", label: "Instagram", sub: "",             icon: icons.instagram },
  { key: "email",     label: "Email",     sub: "",             icon: icons.mail },
];

socialItems.forEach(item => {
  const url = item.key === "email"
    ? (CONFIG.email ? `mailto:${CONFIG.email}` : "")
    : CONFIG.social[item.key];
  if (!url) return;
  aboutLinks.innerHTML += `
    <a href="${url}" target="_blank" class="about-link">
      ${item.icon}
      <div>
        <div>${item.label}</div>
        ${item.sub ? `<div class="about-link-meta">${item.sub}</div>` : ""}
      </div>
    </a>`;
});

// ── PROJECTS ───────────────────────────────────────────────
const projectsGrid = document.getElementById("projects-grid");
CONFIG.projects.forEach(project => {
  const tags = project.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
  const link = project.link
    ? `<a href="${project.link}" target="_blank" class="project-link">View ${icons.arrow}</a>`
    : "";
  projectsGrid.innerHTML += `
    <div class="project-card">
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">${tags}</div>
      ${link}
    </div>`;
});

// ── GALLERY ────────────────────────────────────────────────


// ── CONTACT ────────────────────────────────────────────────
const contactLinks = document.getElementById("contact-links");
if (CONFIG.social.github) {
  contactLinks.innerHTML += `<a href="${CONFIG.social.github}" target="_blank" class="btn btn-ghost">${icons.github} GitHub</a>`;
}
if (CONFIG.social.linkedin) {
  contactLinks.innerHTML += `<a href="${CONFIG.social.linkedin}" target="_blank" class="btn btn-ghost">${icons.linkedin} LinkedIn</a>`;
}
if (CONFIG.social.instagram) {
  contactLinks.innerHTML += `<a href="${CONFIG.social.instagram}" target="_blank" class="btn btn-ghost">${icons.instagram} Instagram</a>`;
}
if (CONFIG.email) {
  contactLinks.innerHTML += `<a href="mailto:${CONFIG.email}" class="btn btn-primary">${icons.mail} Email me</a>`;
}

// ── FOOTER ─────────────────────────────────────────────────
document.getElementById("footer-name").textContent =
  `© ${new Date().getFullYear()} ${CONFIG.fullName}`;
document.getElementById("footer-note").textContent = CONFIG.footerNote;

// ── SCROLL ANIMATIONS ──────────────────────────────────────
// Fade in sections as they scroll into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll("section").forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(16px)";
  section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(section);
});

// Hero is visible immediately
document.getElementById("hero").style.opacity = "1";
document.getElementById("hero").style.transform = "translateY(0)";
