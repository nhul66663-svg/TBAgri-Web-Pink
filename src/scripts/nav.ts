// Menu mobile + bóng đổ header khi cuộn.
let globalBound = false;
let closeMenu = () => {};
const onScroll = () => {
  document.querySelector('[data-header]')?.classList.toggle('is-scrolled', window.scrollY > 8);
};

export function initNav() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!header || !toggle || !nav) return;

  const label = toggle.querySelector('[data-nav-toggle-label]');
  const setOpen = (open: boolean) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (label) label.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  closeMenu = () => {
    if (!nav.classList.contains('is-open')) return;
    setOpen(false);
    toggle.focus();
  };

  onScroll();
  // Listener trên window/document chỉ gắn 1 lần (body được thay sau mỗi lần chuyển trang)
  if (!globalBound) {
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
    globalBound = true;
  }
}
