const navItems = [
  ["index.html", "首页"],
  ["trends.html", "流行趋势"],
  ["women.html", "女装"],
  ["men.html", "男装"],
  ["lookbook.html", "Lookbook"],
  ["designers.html", "设计师"],
  ["brands.html", "品牌馆"],
  ["sustainability.html", "可持续"],
  ["video.html", "视频"],
  ["events.html", "活动"],
  ["contact.html", "联系"]
];

const productData = [
  ["廓形西装", "women", "RMB 1,280", "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80"],
  ["垂坠衬衫裙", "women", "RMB 890", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80"],
  ["丝缎晚礼裙", "women", "RMB 2,180", "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=80"],
  ["羊毛短夹克", "men", "RMB 1,560", "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=900&q=80"],
  ["暗纹针织衫", "men", "RMB 690", "https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=900&q=80"],
  ["立领风衣", "men", "RMB 1,980", "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=900&q=80"]
];

function buildNav() {
  const current = location.pathname.split("/").pop() || "index.html";
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;
  nav.innerHTML = navItems.map(([href, label]) => {
    const active = current === href ? " active" : "";
    return `<li class="nav-item"><a class="nav-link${active}" href="${href}">${label}</a></li>`;
  }).join("");
}

function renderProducts(targetId, type = "all") {
  const target = document.getElementById(targetId);
  if (!target) return;
  const items = type === "all" ? productData : productData.filter(item => item[1] === type);
  target.innerHTML = items.map(item => `
    <div class="col-sm-6 col-lg-4 fade-up product-item" data-type="${item[1]}">
      <article class="fashion-card">
        <img src="${item[3]}" alt="${item[0]}">
        <div class="body">
          <div class="d-flex justify-content-between gap-3 align-items-start">
            <div><h2 class="h5 mb-1">${item[0]}</h2><p class="muted mb-0">${item[2]}</p></div>
            <button class="btn btn-sm btn-outline-fashion like-btn" type="button">收藏</button>
          </div>
        </div>
      </article>
    </div>
  `).join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll("[data-filter]");
  if (!buttons.length) return;
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      renderProducts("productGrid", button.dataset.filter);
      setupLikeButtons();
      revealOnScroll();
    });
  });
}

function setupLikeButtons() {
  document.querySelectorAll(".like-btn").forEach(button => {
    button.addEventListener("click", () => {
      const liked = button.classList.toggle("active");
      button.textContent = liked ? "已收藏" : "收藏";
    });
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("email").value;
    document.getElementById("formMessage").textContent = `已收到 ${email} 的订阅信息。`;
  });
}

function revealOnScroll() {
  const els = document.querySelectorAll(".fade-up");
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: .15 });
  els.forEach(el => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  renderProducts("productGrid", document.body.dataset.productType || "all");
  setupFilters();
  setupLikeButtons();
  setupContactForm();
  revealOnScroll();
});
