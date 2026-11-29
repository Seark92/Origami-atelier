const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => observer.observe(el));
}

function initNav() {
  const nav = $("#nav");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function productCardHTML(p) {
  return `
    <article class="product-card reveal" id="p-${p.id}">
      <div class="product-media">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <a class="btn btn-primary" href="shop.html#p-${p.id}">Acheter</a>
        </div>
      </div>
    </article>`;
}

function renderFeatured() {
  const wrap = $("#featured-products");
  if (!wrap || typeof PRODUCTS === "undefined") return;
  wrap.innerHTML = PRODUCTS.filter((p) => p.featured).map(productCardHTML).join("");
  $$(".reveal", wrap).forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.12}s`;
    new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    ).observe(el);
  });
}

function initNewsletter() {
  const form = $("#newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = $("#newsletter-msg");
    msg.textContent = "Merci ! Vous recevrez bientôt nos nouvelles créations.";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initNav();
  renderFeatured();
  initNewsletter();
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
