const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const cartCount = document.querySelector("[data-cart-count]");
const addCartButtons = document.querySelectorAll("[data-add-cart]");
const newsletter = document.querySelector("[data-newsletter]");
const formMessage = document.querySelector("[data-form-message]");

let count = 0;

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

addCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    count += 1;
    if (cartCount) {
      cartCount.textContent = String(count);
    }
    button.textContent = "Added";
    window.setTimeout(() => {
      button.textContent = "Add to cart";
    }, 1200);
  });
});

newsletter?.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(newsletter);
  const email = String(formData.get("email") || "").trim();

  if (!email) {
    return;
  }

  formMessage.textContent = "구독 신청이 접수되었습니다.";
  newsletter.reset();
});
