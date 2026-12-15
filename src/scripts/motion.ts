const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Pinned sections: each one scrolls until its bottom edge is on screen, then
   stays put while the next section slides over it. */
const pinned = document.querySelectorAll<HTMLElement>('[data-pin]');

function setPins() {
  const tops = [...pinned].map((el) => Math.min(0, innerHeight - el.offsetHeight));
  pinned.forEach((el, i) => el.style.setProperty('--pin-top', `${tops[i]}px`));
}

const sizes = new ResizeObserver(setPins);
pinned.forEach((el) => sizes.observe(el));
addEventListener('resize', setPins);

/* A pinned section can be focused while it is covered, so bring it back. */
pinned.forEach((el) => {
  el.addEventListener('focusin', (event) => {
    const target = event.target as HTMLElement;
    if (!target.matches(':focus-visible')) return;
    const next = el.nextElementSibling;
    const covered =
      next && next.getBoundingClientRect().top < target.getBoundingClientRect().bottom;
    if (!covered) return;
    const { position } = el.style;
    el.style.position = 'relative';
    el.style.top = '0';
    target.scrollIntoView({ block: 'center', behavior: 'instant' });
    el.style.position = position;
    el.style.top = '';
  });
});

/* Language stacks: one face is visible at a time. */
function show(stack: Element, index: number) {
  [...stack.children].forEach((face, i) => face.classList.toggle('is-on', i === index));
}

const heroTag = document.getElementById('hero-tag')!;
if (!reduceMotion) {
  // One pass through the languages, under five seconds, then back to English.
  for (let i = 1; i <= heroTag.children.length; i++) {
    setTimeout(() => show(heroTag, i % heroTag.children.length), 900 * i);
  }
}

const shopPage = document.getElementById('shop-page')!;
const buttons = document.querySelectorAll<HTMLButtonElement>('[data-lang]');
let chosen = false;

function selectLanguage(index: number) {
  show(shopPage, index);
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
}

buttons.forEach((button, i) =>
  button.addEventListener('click', () => {
    chosen = true;
    selectLanguage(i);
  }),
);

/* Play each demo once, when it comes into view. */
const onView = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      onView.unobserve(target);
      if (target.matches('[data-play]')) target.classList.add('is-playing');
      else if (!reduceMotion) setTimeout(() => chosen || selectLanguage(1), 900);
    }
  },
  { threshold: 0.5 },
);
onView.observe(shopPage);
document.querySelectorAll('[data-play]').forEach((el) => onView.observe(el));
