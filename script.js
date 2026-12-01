document.addEventListener("DOMContentLoaded", () => {
  const drawer = document.getElementById("quick-cart-drawer");
  const modal = document.getElementById("appointment-modal");
  let bagCount = 0;
  const wishlist = new Set();

  const showToast = (message) => {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] bg-primary text-on-primary px-5 py-3 font-label-sm text-label-sm uppercase tracking-widest shadow-xl";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove("opacity-0");
    window.clearTimeout(toast.hideTimer);
    toast.hideTimer = window.setTimeout(() => toast.classList.add("opacity-0"), 2600);
  };

  const updateBagCount = () => {
    const bagLink = document.querySelector('[data-path="shopping-bag"]');
    if (bagLink) {
      const label = bagLink.querySelector("span:last-child");
      if (label) label.textContent = `BAG (${bagCount})`;
    }
    const drawerTitle = drawer?.querySelector("span.font-label-caps");
    if (drawerTitle) drawerTitle.textContent = `SHOPPING BAG (${bagCount})`;
  };

  const openDrawer = () => drawer?.classList.remove("translate-x-full");
  const closeDrawer = () => drawer?.classList.add("translate-x-full");

  document.querySelectorAll(".wishlist-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const item = button.dataset.item;
      const icon = button.querySelector(".material-symbols-outlined");
      if (wishlist.has(item)) {
        wishlist.delete(item);
        icon.textContent = "favorite_border";
        icon.classList.remove("text-error");
        icon.style.fontVariationSettings = "'FILL' 0";
        showToast("Removed from wishlist");
      } else {
        wishlist.add(item);
        icon.textContent = "favorite";
        icon.classList.add("text-error");
        icon.style.fontVariationSettings = "'FILL' 1";
        showToast("Added to wishlist");
      }
    });
  });

  document.querySelectorAll("header nav a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      document.querySelectorAll("header nav a").forEach((item) => {
        item.removeAttribute("aria-current");
        item.className = item.className
          .replace("text-primary font-semibold underline underline-offset-8 decoration-1 decoration-primary", "")
          .replace(/\s{2,}/g, " ")
          .trim();
        if (!item.className.includes("text-on-surface-variant")) {
          item.classList.add("text-on-surface-variant");
        }
      });
      link.className = "font-label-caps text-label-caps tracking-widest uppercase transition-colors whitespace-nowrap text-primary font-semibold underline underline-offset-8 decoration-1 decoration-primary";
      link.setAttribute("aria-current", "page");
    });
  });

  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((item) => {
        item.classList.remove("text-on-surface", "font-semibold", "border-b", "border-primary");
        item.classList.add("text-on-surface-variant");
        item.classList.remove("active");
      });
      tab.classList.remove("text-on-surface-variant");
      tab.classList.add("text-on-surface", "font-semibold", "border-b", "border-primary", "active");

      const label = tab.textContent.toLowerCase();
      document.querySelectorAll("#catalogue article").forEach((article) => {
        const text = article.textContent.toLowerCase();
        const matches =
          label.includes("all heels") ||
          (label.includes("opyum") && text.includes("opyum")) ||
          (label.includes("stiletto") && text.includes("stiletto")) ||
          (label.includes("sandal") && text.includes("sandal")) ||
          (label.includes("sling") && text.includes("sling")) ||
          (label.includes("platform") && text.includes("platform"));
        article.classList.toggle("hidden", !matches);
      });
    });
  });

  const heightInputs = [...document.querySelectorAll(".group input[type='checkbox']")];
  heightInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const selected = heightInputs.filter((item) => item.checked).map((item) => item.parentElement.textContent.match(/\d+/)?.[0]).filter(Boolean);
      document.querySelectorAll("#catalogue article").forEach((article) => {
        if (!selected.length) {
          article.classList.remove("hidden");
          return;
        }
        const heelText = article.textContent.match(/HEEL:\s*(\d+)/)?.[1];
        article.classList.toggle("hidden", !selected.includes(heelText));
      });
    });
  });

  document.querySelectorAll(".group button").forEach((button) => {
    const text = button.textContent.trim();
    if (["PATENT LACQUER", "CALFSKIN NAPPA", "CROCO-EMBOSSED", "LIQUID METALLIC"].includes(text)) {
      button.addEventListener("click", () => showToast(`${text} selected`));
    }
  });

  const sortButton = [...document.querySelectorAll("button")].find((button) =>
    button.textContent.includes("FEATURED")
  );
  if (sortButton) {
    const modes = ["FEATURED", "PRICE: LOW", "PRICE: HIGH"];
    let modeIndex = 0;
    sortButton.addEventListener("click", () => {
      modeIndex = (modeIndex + 1) % modes.length;
      sortButton.childNodes[0].textContent = `${modes[modeIndex]} `;

      document.querySelectorAll("#catalogue > .grid").forEach((grid) => {
        const articles = [...grid.querySelectorAll(":scope > article")];
        if (modeIndex === 0) return;
        articles.sort((a, b) => {
          const priceA = Number(a.textContent.match(/\$([\d,]+)/)?.[1].replace(",", "") || 0);
          const priceB = Number(b.textContent.match(/\$([\d,]+)/)?.[1].replace(",", "") || 0);
          return modeIndex === 1 ? priceA - priceB : priceB - priceA;
        });
        articles.forEach((article) => grid.appendChild(article));
      });
    });
  }

  document.querySelectorAll(".group .bg-optic-white\\/95").forEach((bar) => {
    bar.style.cursor = "pointer";
    bar.addEventListener("click", () => {
      const article = bar.closest("article");
      const title = article?.querySelector("h2")?.textContent.trim();
      const price = article?.textContent.match(/\$[\d,]+/)?.[0];
      const image = article?.querySelector("img")?.src;
      if (title) {
        const name = drawer.querySelector(".py-space-md span.font-label-caps");
        const cost = drawer.querySelector(".py-space-md > div > span.font-body-md");
        const thumb = drawer.querySelector(".py-space-md img");
        if (name) name.textContent = title;
        if (cost) cost.textContent = price || "$0";
        if (thumb && image) thumb.src = image;
      }
      bagCount = 1;
      updateBagCount();
      openDrawer();
    });
  });

  const bagLink = document.querySelector('[data-path="shopping-bag"]');
  bagLink?.addEventListener("click", (event) => {
    event.preventEvent?.();
    event.preventDefault();
    openDrawer();
  });
  document.querySelector('[data-path="search"]')?.addEventListener("click", (event) => {
    event.preventDefault();
    const query = window.prompt("Search the Saint Laurent collection");
    if (query?.trim()) showToast(`Searching for ${query.trim()}`);
  });
  document.querySelector('[data-path="wishlist"]')?.addEventListener("click", (event) => {
    event.preventDefault();
    showToast(wishlist.size ? `${wishlist.size} item${wishlist.size === 1 ? "" : "s"} saved` : "Wishlist is empty");
  });

  document.getElementById("close-drawer-btn")?.addEventListener("click", closeDrawer);
  document.getElementById("keep-shopping-btn")?.addEventListener("click", closeDrawer);
  drawer?.querySelector("button.bg-primary")?.addEventListener("click", () => showToast("Secure checkout ready"));

  const openModal = () => modal?.classList.remove("hidden");
  document.getElementById("book-appointment-btn")?.addEventListener("click", openModal);
  document.querySelector('a[href="#services"]')?.addEventListener("click", openModal);
  document.getElementById("close-modal-btn")?.addEventListener("click", () => modal?.classList.add("hidden"));
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.add("hidden");
  });

  modal?.querySelector("form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    modal.classList.add("hidden");
    showToast("Your appointment request has been transmitted");
  });

  document.getElementById("view-lookbook-btn")?.addEventListener("click", () => showToast("Editorial film is ready to view"));

  document.querySelectorAll('footer form').forEach((form) => {
    form.addEventListener("submit", (event) => event.preventDefault());
    const button = form.querySelector("button");
    const input = form.querySelector("input");
    button?.addEventListener("click", () => {
      if (!input?.checkValidity()) {
        input?.reportValidity();
        return;
      }
      showToast("Thank you for subscribing");
      if (input) input.value = "";
    });
  });

  updateBagCount();
});
