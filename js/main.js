// Header + footer live here once, so every page stays in sync.
const EMAIL = "hello@abhishekenterprises.in";
const FB = "https://www.facebook.com/share/1E5nBgWrCK/?mibextid=wwXIfr";
const IG = "https://www.instagram.com/aedesignlab?dlrf=dm5teDd1ZWE0YmE3";
const PAGES = [
  ["index.html", "Home"], ["about.html", "About"], ["services.html", "Services"],
  ["projects.html", "Portfolio"], ["insights.html", "Insights"], ["faq.html", "FAQs"], ["contact.html", "Contact"],
];
const here = location.pathname.split("/").pop() || "index.html";
// same mark as assets/logo.svg, inline so it takes the header's text colour
const LOGO = `<a href="index.html" class="logo" aria-label="Abhishek Enterprises home">
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
    <rect x="4" y="4" width="56" height="56"/><polyline points="16,48 32,16 48,48"/>
    <line x1="22.5" y1="35" x2="41.5" y2="35"/><line x1="10" y1="48" x2="54" y2="48"/>
    <line x1="32" y1="35" x2="32" y2="48" stroke="var(--olive)"/></svg>
  <span>ABHISHEK<small>ENTERPRISES</small></span></a>`;

document.getElementById("site-header").outerHTML = `
<header class="site-header ${document.body.dataset.header === "light" ? "light" : ""}">
  <div class="wrap nav">
    ${LOGO}
    <ul class="menu" id="menu">
      ${PAGES.map(([h, t]) => `<li><a href="${h}" class="${h === here ? "active" : ""}">${t}</a></li>`).join("")}
    </ul>
    <a href="contact.html" class="btn">Start a project ↗</a>
    <button class="burger" aria-label="Open menu" aria-controls="menu" aria-expanded="false">☰</button>
  </div>
</header>`;

document.getElementById("site-footer").outerHTML = (here === "contact.html" ? "" : `
<section class="cta">
  <div class="wrap reveal">
    <span class="eyebrow" style="color:var(--sand)">Have a project in mind?</span>
    <h2>Let’s make room<br><em style="color:#fff">for something special.</em></h2>
    <p>Tell us a little about your project. We’d love to hear what you have in mind.</p>
    <a href="contact.html" class="btn">Start a conversation ↗</a>
  </div>
</section>`) + `
<footer class="site-footer">
  <div class="wrap">
    <div class="fgrid">
      <div>
        ${LOGO}
        <p>Architecture · Interiors · Project Consultancy.<br>Spaces with purpose — designed to inspire, built to belong.</p>
        <div class="social">
          <a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h2V2h-3c-3 0-4 2-4 4v2H8v3h2v11h4V11h3l.5-3H14z"/></svg></a>
          <a href="${IG}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.3 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.6.1 3.9 1.4 4 4 .1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.6-1.4 3.9-4 4-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.6-.1-3.9-1.4-4-4-.1-1-.1-1.3-.1-4s0-3 .1-4c.1-2.6 1.4-3.9 4-4 1-.1 1.3-.1 4-.1z"/></svg></a>
          <a href="mailto:${EMAIL}" aria-label="Email"><svg viewBox="0 0 24 24"><path d="M2 5h20v14H2V5zm2 2v.5l8 5 8-5V7H4zm16 2.8l-8 5-8-5V17h16V9.8z"/></svg></a>
        </div>
      </div>
      <div>
        <h4>Explore</h4>
        <ul>${PAGES.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Services</h4>
        <ul>
          <li><a href="services.html#development">Development Management</a></li>
          <li><a href="services.html#architecture">Architectural Consultancy</a></li>
          <li><a href="services.html#interiors">Interior Design</a></li>
          <li><a href="services.html#project">Project Management</a></li>
          <li><a href="services.html#procurement">Furniture Procurement</a></li>
          <li><a href="services.html#landscape">Landscape Consultancy</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in touch</h4>
        <ul>
          <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
          <li>Residential · Commercial<br>Hospitality · Workplace</li>
        </ul>
      </div>
    </div>
    <div class="fbottom">
      <span>© ${new Date().getFullYear()} Abhishek Enterprises. All rights reserved.</span>
      <span>Spaces with purpose</span>
    </div>
  </div>
</footer>
<a href="#" class="top" aria-label="Back to top">↑</a>
<div class="lightbox" id="lightbox"><img alt=""></div>`;

// nav
const header = document.querySelector(".site-header");
const menu = document.getElementById("menu");
const burger = document.querySelector(".burger");
burger.onclick = () => burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
const topBtn = document.querySelector(".top");
const onScroll = () => {
  header.classList.toggle("solid", scrollY > 60);
  topBtn.classList.toggle("show", scrollY > 600);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// reveal on scroll; siblings in the same grid stagger in one after another
document.querySelectorAll(".reveal").forEach(el => {
  const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
  if (sibs.length > 1) el.style.setProperty("--d", (sibs.indexOf(el) % 4) * 0.12 + "s");
});
// soft fade-out when moving to another page of the site
document.addEventListener("click", e => {
  const a = e.target.closest("a[href$='.html'], a[href*='.html#']");
  if (!a || a.target || e.ctrlKey || e.metaKey || a.getAttribute("href").startsWith(here + "#")) return;
  e.preventDefault(); document.body.classList.add("leaving");
  setTimeout(() => location.href = a.href, 220);
});
addEventListener("pageshow", () => document.body.classList.remove("leaving"));
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// portfolio filter
document.querySelectorAll(".filters button").forEach(b => b.onclick = () => {
  document.querySelectorAll(".filters button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".project").forEach(p =>
    p.classList.toggle("hide", b.dataset.f !== "all" && !p.dataset.cat.includes(b.dataset.f)));
});

// lightbox
const lb = document.getElementById("lightbox");
document.querySelectorAll(".project img").forEach(img => img.onclick = () => {
  lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt; lb.classList.add("open");
});
lb.onclick = () => lb.classList.remove("open");
addEventListener("keydown", e => e.key === "Escape" && lb.classList.remove("open"));

// contact form: no backend, so open the visitor's mail app with everything filled in
const contact = document.getElementById("contact-form");
if (contact) contact.onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(contact));
  const body = Object.entries(d).map(([k, v]) => `${k}: ${v}`).join("\n");
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Project Enquiry – " + d.Name)}&body=${encodeURIComponent(body)}`;
};

// home hero slideshow; respects reduced-motion by not auto-advancing
const slides = document.querySelectorAll(".slide");
if (slides.length) {
  const dots = document.querySelectorAll(".hero-dots button");
  const count = document.querySelector(".hero-count b");
  const cap = document.querySelector(".hero-cap");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = 0, timer;
  const go = n => {
    slides[cur].classList.remove("on"); dots[cur].classList.remove("on");
    cur = (n + slides.length) % slides.length;
    void dots[cur].offsetWidth; // restart the progress-bar animation
    slides[cur].classList.add("on"); dots[cur].classList.add("on");
    count.textContent = String(cur + 1).padStart(2, "0");
    cap.style.opacity = 0;
    setTimeout(() => { cap.textContent = slides[cur].dataset.cap; cap.style.opacity = 1; }, 300);
    clearTimeout(timer);
    if (!still) timer = setTimeout(() => go(cur + 1), 6000);
  };
  dots.forEach((d, k) => d.onclick = () => go(k));
  go(0);
}
