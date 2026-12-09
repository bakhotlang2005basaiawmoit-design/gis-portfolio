'use strict';

// Element toggle helper
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};

// Sidebar toggle for mobile & tablet
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
    const expanded = sidebar.classList.contains("active");
    sidebarBtn.setAttribute("aria-expanded", String(expanded));
  });
}

// Page navigation + URL hash sync + Hero quick-jump buttons
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");
const jumpButtons = document.querySelectorAll("[data-jump-page]");

const activatePage = function (targetPage, updateHash = true) {
  if (!targetPage) return;

  let matched = false;
  pages.forEach((page) => {
    const isMatch = page.dataset.page === targetPage;
    page.classList.toggle("active", isMatch);
    if (isMatch) matched = true;
  });

  if (!matched) return;

  navigationLinks.forEach((link) => {
    const linkTarget = link.dataset.navTarget || link.textContent.trim().toLowerCase();
    link.classList.toggle("active", linkTarget === targetPage);
  });

  if (updateHash && window.location.hash !== `#${targetPage}`) {
    history.replaceState(null, "", `#${targetPage}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

navigationLinks.forEach((link) => {
  link.addEventListener("click", function () {
    const target = this.dataset.navTarget || this.textContent.trim().toLowerCase();
    activatePage(target);
  });
});

jumpButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    activatePage(this.dataset.jumpPage);
  });
});

// Restore section from URL hash on load
const initialHash = window.location.hash.replace("#", "").toLowerCase();
if (initialHash) {
  activatePage(initialHash, false);
}

// Project category filtering (desktop buttons + mobile custom select)
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  filterItems.forEach((item) => {
    const category = (item.dataset.category || "").toLowerCase();
    if (selectedValue === "all" || selectedValue === category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
};

if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

selectItems.forEach((item) => {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.trim().toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText.trim();
    if (select) select.classList.remove("active");
    filterFunc(selectedValue);

    filterBtn.forEach((btn) => {
      btn.classList.toggle("active", btn.innerText.trim().toLowerCase() === selectedValue);
    });
  });
});

let lastClickedBtn = filterBtn[0] || null;
filterBtn.forEach((btn) => {
  btn.addEventListener("click", function () {
    const selectedValue = this.innerText.trim().toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText.trim();
    filterFunc(selectedValue);

    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

// Expandable inline project detail panels
const expandButtons = document.querySelectorAll("[data-expand-toggle]");
expandButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const panelId = this.getAttribute("data-expand-toggle");
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const isHidden = panel.hasAttribute("hidden");
    if (isHidden) {
      panel.removeAttribute("hidden");
      this.setAttribute("aria-expanded", "true");
      this.querySelector("span").textContent = "Hide Details";
      this.querySelector("ion-icon").setAttribute("name", "chevron-up-outline");
    } else {
      panel.setAttribute("hidden", "");
      this.setAttribute("aria-expanded", "false");
      this.querySelector("span").textContent = "Expand Details";
      this.querySelector("ion-icon").setAttribute("name", "chevron-down-outline");
    }
  });
});

// Project Details Modal (strictly factual details from CV & user specifications)
const PROJECT_BRIEFS = {
  "east-khasi-hills": {
    category: "LULC & Modelling",
    title: "Spatial-Temporal LULC Analysis and Prediction – East Khasi Hills, Meghalaya",
    region: "Study Area: East Khasi Hills, Meghalaya",
    overview:
      "A multi-temporal Land Use and Land Cover (LULC) study examining historical and current land-cover dynamics in East Khasi Hills using Sentinel-2 Earth observation imagery and cellular automata modelling.",
    bullets: [
      "Processed Sentinel-2 satellite imagery for 2015 and 2025.",
      "Prepared six-class Land Use and Land Cover (LULC) classification outputs.",
      "Performed spatial-temporal change detection across the 2015–2025 period.",
      "Conducted classification accuracy assessment using a Confusion Matrix and Kappa coefficient.",
      "Applied MOLUSCE and CA-ANN modelling to examine potential LULC patterns for 2035."
    ],
    tools: ["Sentinel-2", "QGIS", "MOLUSCE", "CA-ANN", "Confusion Matrix", "Kappa Accuracy Assessment"]
  },
  "bokakhat-assam": {
    category: "Vegetation & FCC",
    title: "LULC and Vegetation Assessment – Bokakhat, Assam",
    region: "Study Area: Bokakhat District, Assam (NECTAR Internship)",
    overview:
      "Applied satellite remote sensing workflows during the GIS Internship at North East Centre for Technology Application and Reach (NECTAR) to assess vegetation condition and land-cover distribution across Bokakhat district.",
    bullets: [
      "Analysed and processed Sentinel-2 satellite imagery for LULC assessment.",
      "Generated False Colour Composite (FCC) imagery outputs for visual and spectral interpretation.",
      "Calculated NDVI and RENDVI vegetation indices.",
      "Mapped land-cover categories including agricultural land, forest, fallow land, open forest, sandbars, and water bodies."
    ],
    tools: ["Sentinel-2", "False Colour Composite (FCC)", "NDVI", "RENDVI", "LULC Classification", "Thematic Mapping"]
  },
  "shillong-uhi": {
    category: "Urban Heat Island",
    title: "Shillong Urban Heat Island – Remote Sensing and GIS",
    region: "Study Area: Shillong, Meghalaya (Independent Research Project)",
    overview:
      "An independent geospatial research project investigating urban heat patterns and their spatial distribution across Shillong using thermal remote sensing and GIS techniques.",
    bullets: [
      "Analysed urban heat patterns and spatial temperature distribution across Shillong.",
      "Focused on satellite-derived Land Surface Temperature (LST) and its relationship with vegetation, built-up areas, and elevation.",
      "Compiled structured portfolio documentation covering the study-area map, input datasets, processing methodology, spatial analysis, and validated outputs."
    ],
    tools: ["Thermal Remote Sensing", "Land Surface Temperature (LST)", "GIS Spatial Analysis", "Vegetation & Elevation Overlay"]
  }
};

const projectModalContainer = document.querySelector("[data-project-modal-container]");
const projectOverlay = document.querySelector("[data-project-overlay]");
const projectModalClose = document.querySelector("[data-project-modal-close]");
const projectModalCategory = document.getElementById("projectModalCategory");
const projectModalTitle = document.getElementById("projectModalTitle");
const projectModalRegion = document.getElementById("projectModalRegion");
const projectModalBody = document.getElementById("projectModalBody");

const closeProjectModal = function () {
  if (!projectModalContainer || !projectOverlay) return;
  projectModalContainer.classList.remove("active");
  projectOverlay.classList.remove("active");
};

const openProjectModal = function (projectKey) {
  const data = PROJECT_BRIEFS[projectKey];
  if (!data || !projectModalContainer || !projectOverlay) return;

  projectModalCategory.textContent = data.category;
  projectModalTitle.textContent = data.title;
  projectModalRegion.textContent = data.region;

  const bulletsHtml = data.bullets.map((item) => `<li>${item}</li>`).join("");
  const toolsHtml = data.tools.map((tool) => `<span class="gis-chip">${tool}</span>`).join("");

  projectModalBody.innerHTML = `
    <h4>Overview</h4>
    <p>${data.overview}</p>
    <h4>Datasets, Methods &amp; Scope</h4>
    <ul>${bulletsHtml}</ul>
    <h4>Techniques &amp; Tools</h4>
    <div class="gis-chip-row">${toolsHtml}</div>
  `;

  projectModalContainer.classList.add("active");
  projectOverlay.classList.add("active");
};

document.querySelectorAll("[data-project-modal]").forEach((btn) => {
  btn.addEventListener("click", function () {
    openProjectModal(this.getAttribute("data-project-modal"));
  });
});

if (projectModalClose) projectModalClose.addEventListener("click", closeProjectModal);
if (projectOverlay) projectOverlay.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});

// Copy-to-clipboard buttons in Contact section
document.querySelectorAll("[data-copy-text]").forEach((btn) => {
  btn.addEventListener("click", async function () {
    const value = this.getAttribute("data-copy-text");
    const icon = this.querySelector("ion-icon");
    try {
      await navigator.clipboard.writeText(value);
      if (icon) {
        icon.setAttribute("name", "checkmark-outline");
        setTimeout(() => icon.setAttribute("name", "copy-outline"), 1800);
      }
    } catch (_) {
      // Fallback if clipboard API is unavailable in local file:// context
      const temp = document.createElement("textarea");
      temp.value = value;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      if (icon) {
        icon.setAttribute("name", "checkmark-outline");
        setTimeout(() => icon.setAttribute("name", "copy-outline"), 1800);
      }
    }
  });
});

// Contact form validation & mailto submission
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");
const formStatus = document.getElementById("formStatus");

if (form && formBtn) {
  formInputs.forEach((input) => {
    input.addEventListener("input", function () {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) return;

    const formData = new FormData(form);
    const fullName = (formData.get("fullname") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const subjectInput = (formData.get("subject") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    const subject = encodeURIComponent(subjectInput || `Portfolio Inquiry from ${fullName}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    if (formStatus) {
      formStatus.textContent = "Opening your email client to send the message...";
    }

    window.location.href = `mailto:bakhotlang2005basaiawmoit@gmail.com?subject=${subject}&body=${body}`;
  });
}
