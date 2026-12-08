import { initNav } from './nav';
import { initCarousels } from './carousel';
import { initTabs } from './tabs';
import { initLeadForms } from './lead';

// Hiệu ứng xuất hiện khi cuộn tới
function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

// Accordion dùng <details>: chỉ mở một mục mỗi lần
function initAccordions() {
  document.querySelectorAll<HTMLElement>('[data-accordion]').forEach((root) => {
    const items = Array.from(root.querySelectorAll<HTMLDetailsElement>('details'));
    items.forEach((d) =>
      d.addEventListener('toggle', () => {
        if (d.open) items.forEach((o) => o !== d && (o.open = false));
      }),
    );
  });
}

/** Chạy lại sau mỗi lần chuyển trang (sự kiện astro:page-load). */
export function initAll() {
  initNav();
  initCarousels();
  initTabs();
  initAccordions();
  initLeadForms();
  initReveal();
}
