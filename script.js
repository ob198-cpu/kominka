const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const form = document.querySelector(".contact-form");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  if (!button) return;

  button.textContent = "送信ありがとうございます";
  button.disabled = true;
  window.setTimeout(() => {
    button.textContent = "相談内容を送信";
    button.disabled = false;
    form.reset();
  }, 1800);
});

// ヘッダーのスクロール状態
const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// スクロールリビール
const revealTargets = document.querySelectorAll(
  ".section-heading, .intro-grid > *, .service-grid article, .case-card, .flow-list li, .cta-inner"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

// グリッド内の要素に段差ディレイを付与
document
  .querySelectorAll(".service-grid, .flow-list, .case-list")
  .forEach((group) => {
    [...group.children].forEach((child, index) => {
      child.style.setProperty("--reveal-delay", `${index * 0.09}s`);
    });
  });

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}
