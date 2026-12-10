// Scroll reveal and active navigation. No libraries or build tools required.
document.addEventListener("DOMContentLoaded", () => {
  const revealItems = document.querySelectorAll(
    ".section-label, .section-heading, .about-lead, .about-detail, .skill-card, .project-card, .contact-panel"
  );
  revealItems.forEach(el => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => revealObserver.observe(el));

    const links = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle(
            "active", link.getAttribute("href") === "#" + entry.target.id
          ));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
  } else {
    revealItems.forEach(el => el.classList.add("visible"));
  }
});
