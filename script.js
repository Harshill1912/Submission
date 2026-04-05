const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"], .button[href^="#"], .footer a[href^="#"]');
const form = document.getElementById("admissionForm");
const formStatus = document.getElementById("formStatus");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navAnchors.forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    const target = href ? document.querySelector(href) : null;

    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function setFieldError(field, message) {
  field.classList.add("error");
  const errorBox = field.querySelector(".error-message");
  if (errorBox) errorBox.textContent = message;
}

function clearFieldError(field) {
  field.classList.remove("error");
  const errorBox = field.querySelector(".error-message");
  if (errorBox) errorBox.textContent = "";
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    const nameField = form.querySelector('[name="name"]')?.closest(".form-field");
    const mobileField = form.querySelector('[name="mobile"]')?.closest(".form-field");
    const classField = form.querySelector('[name="class"]')?.closest(".form-field");

    [nameField, mobileField, classField].forEach((field) => {
      if (field) clearFieldError(field);
    });

    const name = form.name.value.trim();
    const mobile = form.mobile.value.trim();
    const studentClass = form.class.value.trim();
    let hasError = false;

    if (!name || name.length < 3) {
      if (nameField) setFieldError(nameField, "Please enter a valid name.");
      hasError = true;
    }

    if (!/^\d{10}$/.test(mobile)) {
      if (mobileField) setFieldError(mobileField, "Please enter a valid 10-digit mobile number.");
      hasError = true;
    }

    if (!studentClass) {
      if (classField) setFieldError(classField, "Please select a class.");
      hasError = true;
    }

    if (hasError) {
      formStatus.textContent = "Please correct the highlighted fields and try again.";
      formStatus.style.color = "#c83d2b";
      return;
    }

    formStatus.textContent = `Thank you, ${name}. Your inquiry for ${studentClass} has been submitted successfully.`;
    formStatus.style.color = "#1d6d4a";
    form.reset();
  });

  form.mobile.addEventListener("input", () => {
    form.mobile.value = form.mobile.value.replace(/\D/g, "").slice(0, 10);
  });
}
