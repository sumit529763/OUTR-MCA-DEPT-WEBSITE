const byId = (id) => document.getElementById(id);

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}


function setupHeroSlider() {
  const container = byId("hero-slides");
  const dotsContainer = byId("hero-dots");
  const previousButton = byId("hero-prev");
  const nextButton = byId("hero-next");
  if (!container || !dotsContainer || !previousButton || !nextButton) return;

  const slides = [
    { image: "./images/department-1.jpg", alt: "University academic building" },
    { image: "./images/department-2.jpg", alt: "University students on campus" },
    { image: "./images/department-3.jpg", alt: "University library and study space" }
  ];

  let activeIndex = 0;
  let autoplay = null;
  const slideElements = [];
  const dotElements = [];

  slides.forEach((slide, index) => {
    const element = document.createElement("div");
    element.className = `hero-slide${index === 0 ? " active" : ""}`;
    element.style.backgroundImage = `url("${slide.image}")`;
    element.setAttribute("role", "img");
    element.setAttribute("aria-label", slide.alt);
    container.appendChild(element);
    slideElements.push(element);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slider-dot${index === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Show slide ${index + 1}`);
    dot.setAttribute("aria-pressed", String(index === 0));
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
    dotElements.push(dot);
  });

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slideElements.forEach((slide, slideIndex) => slide.classList.toggle("active", slideIndex === activeIndex));
    dotElements.forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-pressed", String(active));
    });
    restartAutoplay();
  }

  function restartAutoplay() {
    window.clearInterval(autoplay);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      autoplay = window.setInterval(() => showSlide(activeIndex + 1), 5000);
    }
  }

  previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
  nextButton.addEventListener("click", () => showSlide(activeIndex + 1));
  const hero = byId("home");
  hero.addEventListener("mouseenter", () => window.clearInterval(autoplay));
  hero.addEventListener("mouseleave", restartAutoplay);
  hero.addEventListener("focusin", () => window.clearInterval(autoplay));
  hero.addEventListener("focusout", restartAutoplay);
  restartAutoplay();
}

function renderFaculty() {
  const container = byId("faculty-grid");
  mcaData.faculty.forEach((member) => {
    const card = document.createElement("article");
    card.className = "faculty-card";
    const photo = document.createElement("img");
    photo.className = "faculty-photo";
    photo.src = member.photo;
    photo.alt = member.name;
    photo.loading = "lazy";
    photo.onerror = () => {
      const fallback = document.createElement("div");
      fallback.className = "faculty-placeholder";
      fallback.textContent = initials(member.name);
      photo.replaceWith(fallback);
    };
    const info = document.createElement("div");
    info.className = "faculty-info";
    const name = document.createElement("h3");
    name.textContent = member.name;
    const designation = document.createElement("p");
    designation.textContent = member.designation;
    const email = document.createElement("a");
    email.className = "faculty-email";
    email.href = `mailto:${member.email}`;
    email.textContent = member.email;
    const profile = document.createElement("a");
    profile.href = member.profile;
    profile.target = "_blank";
    profile.rel = "noopener";
    profile.textContent = "View official profile ↗";
    info.append(name, designation, email, profile);
    card.append(photo, info);
    container.appendChild(card);
  });
}

function renderAcademics() {
  const tabs = document.querySelectorAll(".semester-tab");
  const list = byId("course-list");
  const summary = byId("semester-summary");
  const semesterCredits = { 1: 18, 2: 19, 3: 15, 4: 16 };
  function showSemester(number) {
    tabs.forEach((tab) => tab.classList.toggle("active", Number(tab.dataset.semester) === number));
    summary.innerHTML = `<strong>Semester ${number}</strong><span>${semesterCredits[number]} credits</span>`;
    list.innerHTML = "";
    mcaData.syllabus[String(number)].forEach((course) => {
      const item = document.createElement("article");
      item.className = "course-item";
      const meta = document.createElement("div");
      meta.className = "course-meta";
      const type = document.createElement("span");
      type.textContent = course.type;
      const code = document.createElement("span");
      code.textContent = course.code;
      const title = document.createElement("h3");
      title.textContent = course.title;
      const credit = document.createElement("span");
      credit.className = "course-credit";
      credit.textContent = `${course.credits} credits`;
      meta.append(type, code);
      item.append(meta, title, credit);
      list.appendChild(item);
    });
  }
  tabs.forEach((tab) => tab.addEventListener("click", () => showSemester(Number(tab.dataset.semester))));
  showSemester(1);
}

function renderResources() {
  const container = byId("resource-grid");
  mcaData.resources.forEach((resource) => {
    const card = document.createElement("a");
    card.className = "resource-card";
    card.href = resource.url;
    card.target = "_blank";
    card.rel = "noopener";
    const title = document.createElement("h3");
    title.textContent = resource.title;
    const description = document.createElement("p");
    description.textContent = resource.description;
    const link = document.createElement("span");
    link.textContent = "Open resource ↗";
    card.append(title, description, link);
    container.appendChild(card);
  });
}

function renderContact() {
  const contact = mcaData.contact;
  const details = [
    ["Address", contact.address, ""],
    ["Phone", contact.phone, `tel:${contact.phone}`],
    ["Email", contact.email, `mailto:${contact.email}`]
  ];
  details.forEach(([label, value, href]) => {
    const item = document.createElement("div");
    item.className = "contact-item";
    const heading = document.createElement("strong");
    heading.textContent = label;
    const content = href ? document.createElement("a") : document.createElement("span");
    content.textContent = value;
    if (href) content.href = href;
    item.append(heading, content);
    byId("contact-details").appendChild(item);
  });
}

function setupNavigation() {
  const toggle = byId("menu-toggle");
  const nav = byId("main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
}

function init() {
  byId("programme-about").textContent = mcaData.programme.about;
  byId("programme-vision").textContent = mcaData.programme.vision;
  byId("programme-mission").textContent = mcaData.programme.mission;
  byId("current-year").textContent = new Date().getFullYear();
  setupHeroSlider();
  renderFaculty();
  renderAcademics();
  renderResources();
  renderContact();
  setupNavigation();
}

init();
