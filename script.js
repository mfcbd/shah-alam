/* ==========================================================================
   Mohammad Shah Alam — Portfolio Interactive Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("topHeader");
  const navCollapseEl = document.getElementById("navbarContent");
  const navLinks = document.querySelectorAll('#mainNav a.nav-link[href^="#"]');
  const filterButtons = document.querySelectorAll(".filter-btn");
  const timelineItems = document.querySelectorAll(".timeline-item");
  const copyButtons = document.querySelectorAll(".copy-btn");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const currentYearEl = document.getElementById("currentYear");

  // Print & CV Modal controls
  const printPortfolioBtn = document.getElementById("printPortfolioBtn");
  const heroPrintBtn = document.getElementById("heroPrintBtn");
  const openCvModalBtn = document.getElementById("openCvModalBtn");
  const heroDownloadCvBtn = document.getElementById("heroDownloadCvBtn");
  const modalSavePdfBtn = document.getElementById("modalSavePdfBtn");
  const downloadHtmlCvBtn = document.getElementById("downloadHtmlCvBtn");
  const cvModalEl = document.getElementById("cvModal");
  const toastEl = document.getElementById("actionToast");
  const toastMessageEl = document.getElementById("toastMessage");

  const cvModal = cvModalEl && window.bootstrap ? new window.bootstrap.Modal(cvModalEl) : null;
  const actionToast = toastEl && window.bootstrap ? new window.bootstrap.Toast(toastEl, { delay: 2600 }) : null;

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  function showToast(message) {
    if (toastMessageEl && actionToast) {
      toastMessageEl.textContent = message;
      actionToast.show();
    }
  }

  // Sticky Header Shadow
  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 20) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Smooth Scrolling & Mobile Nav Collapse
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });

      // Collapse mobile navbar if expanded
      if (navCollapseEl && navCollapseEl.classList.contains("show") && window.bootstrap) {
        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // Fallback ScrollSpy active state sync
  function syncActiveNav() {
    const scrollPos = window.scrollY + 120;
    let activeId = "#home";
    document.querySelectorAll("main section[id]").forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        activeId = `#${section.id}`;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === activeId);
    });
  }
  window.addEventListener("scroll", syncActiveNav, { passive: true });

  // Experience Industry Filter
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      timelineItems.forEach((item) => {
        const sector = item.getAttribute("data-sector");
        const visible = filter === "all" || sector === filter;
        item.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // Print / Save as PDF
  function triggerPrint() {
    // Ensure all experience items are visible when printing
    timelineItems.forEach((item) => item.classList.remove("is-hidden"));
    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-filter") === "all");
    });
    window.print();
  }

  if (printPortfolioBtn) printPortfolioBtn.addEventListener("click", triggerPrint);
  if (heroPrintBtn) heroPrintBtn.addEventListener("click", triggerPrint);

  // Open CV Preview / Download Modal
  function openCvModal() {
    if (cvModal) {
      cvModal.show();
    } else {
      triggerPrint();
    }
  }

  if (openCvModalBtn) openCvModalBtn.addEventListener("click", openCvModal);
  if (heroDownloadCvBtn) heroDownloadCvBtn.addEventListener("click", openCvModal);

  if (modalSavePdfBtn) {
    modalSavePdfBtn.addEventListener("click", () => {
      if (cvModal && cvModalEl) {
        const onHidden = () => {
          cvModalEl.removeEventListener("hidden.bs.modal", onHidden);
          triggerPrint();
        };
        cvModalEl.addEventListener("hidden.bs.modal", onHidden);
        cvModal.hide();
      } else {
        triggerPrint();
      }
    });
  }

  // Generate & Download Privacy-Safe Standalone HTML CV
  function buildStandaloneCvHtml(photoDataUrl) {
    const photoTag = photoDataUrl
      ? `<img src="${photoDataUrl}" alt="Mohammad Shah Alam" style="width:96px;height:96px;border-radius:50%;object-fit:cover;object-position:center 20%;border:3px solid #ffffff;flex-shrink:0;" />`
      : `<div style="width:84px;height:84px;border-radius:50%;background:#1d4273;border:3px solid #ffffff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:24px;letter-spacing:1px;color:#ffffff;flex-shrink:0;">MSA</div>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CV - Mohammad Shah Alam</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; color: #1e293b; margin: 0; padding: 24px; background: #f1f5f9; }
    .sheet { max-width: 860px; margin: 0 auto; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; }
    .cv-header { background: #0b1f3a; color: #ffffff; padding: 26px 32px; display: flex; justify-content: space-between; align-items: center; gap: 20px; }
    .cv-header h1 { margin: 0 0 6px; font-size: 26px; letter-spacing: 0.5px; }
    .cv-header p { margin: 2px 0; font-size: 13.5px; color: #dbeafe; }
    .cv-body { padding: 28px 32px; }
    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.8px; color: #0b1f3a; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px; margin: 20px 0 10px; }
    h2:first-child { margin-top: 0; }
    p, li { font-size: 13.5px; line-height: 1.55; }
    ul.grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 20px; padding-left: 18px; margin: 0; }
    .exp-item { margin-bottom: 11px; }
    .exp-item strong { color: #0b1f3a; }
    @media print { body { background: #fff; padding: 0; } .sheet { border: none; border-radius: 0; } }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="cv-header">
      <div>
        <h1>MOHAMMAD SHAH ALAM</h1>
        <p>Senior Deputy Manager Marketing and Sales &mdash; Bhaiya Housing Ltd.</p>
        <p>Phone: +880 1976-672401 &bull; Email: mdshahalam009@gmail.com</p>
        <p>Address: House-1155/3, Kathal Tola, East Monipur, Mirpur-2, Dhaka-1216</p>
      </div>
      ${photoTag}
    </div>
    <div class="cv-body">
      <h2>Professional Profile</h2>
      <p>To pursue a challenging career in a dynamic organization where I can utilize my personal expertise with hard work, efficiency, competency, innovation, devotion and enthusiasm that ultimately leads to job satisfaction.</p>

      <h2>Core Competencies</h2>
      <ul class="grid">
        <li>Distribution Strategy &amp; Channel Management</li>
        <li>Sales &amp; Business Operations</li>
        <li>Territory &amp; Area Management</li>
        <li>Distributor Development &amp; Governance</li>
        <li>Business Performance Management</li>
        <li>Workforce Development &amp; Training</li>
        <li>KPI Design &amp; Performance Evaluation</li>
        <li>Agent Network Development</li>
        <li>Compliance &amp; Operational Risk Management</li>
        <li>Business Planning &amp; Sales Forecasting</li>
        <li>Data Analysis &amp; Performance Reporting</li>
        <li>Cross-functional Stakeholder Management</li>
      </ul>

      <h2>Professional Experience</h2>
      <div class="exp-item"><strong>1. Bhaiya Housing Ltd.</strong> &mdash; Senior Deputy Manager Marketing and Sales (Dhaka) | <em>15th October 2024 &ndash; Continuing</em></div>
      <div class="exp-item"><strong>2. Probashi Palli Group</strong> &mdash; Manager - Marketing and Sales (Dhaka) | <em>1st October 2023 &ndash; 14th October 2024</em></div>
      <div class="exp-item"><strong>3. Prime Bank Limited</strong> &mdash; Area Manager (Level-Senior Officer), Agent Banking, Digital Banking | <em>10th March 2021 &ndash; 28th February 2023</em></div>
      <div class="exp-item"><strong>4. The City Bank Limited</strong> &mdash; Assistant Manager (Level-Senior Officer), Agent Banking, Digital Financial Services | <em>1st October 2019 &ndash; 9th March 2021</em></div>
      <div class="exp-item"><strong>5. Meghna Bank Tap n Pay</strong> &mdash; Area Sales Manager (Level-Principal Officer), Sales &amp; Marketing | <em>2nd May 2017 &ndash; 30th September 2019</em></div>
      <div class="exp-item"><strong>6. SureCash (Progoti Systems Ltd.)</strong> &mdash; Territory Manager, Sales and Distribution | <em>1st January 2014 &ndash; 30th April 2017</em></div>
      <div class="exp-item"><strong>7. Augere Wireless Broadband Bangladesh Limited (QUBEE)</strong> &mdash; Sales Executive, Corporate &amp; Strategic Sales | <em>5th April 2011 &ndash; 31st December 2013</em></div>
      <div class="exp-item"><strong>8. Orascom Telecom Bangladesh Limited (Banglalink)</strong> &mdash; Executive, Tele Sales | <em>10th January 2008 &ndash; 31st March 2011</em></div>

      <h2>Education</h2>
      <div class="exp-item"><strong>Master of Business Administration (MBA)</strong> &mdash; Bangladesh University of Business and Technology | Marketing | CGPA: 2.83 (4.00) | Year: 2016 | Board: Private University</div>
      <div class="exp-item"><strong>Bachelor of Arts (BA)</strong> &mdash; Govt. Bangla College | Arts | Third Division | Year: 2004 | Board: National University</div>
      <div class="exp-item"><strong>Higher Secondary Certificate (HSC)</strong> &mdash; Al-Hera Technical and Commercial Mohabiddyalay | Secretarial Science | Second Division | Year: 2001 | Board: Technical</div>
      <div class="exp-item"><strong>Secondary School Certificate (SSC)</strong> &mdash; Islamia Adarsha High School | Science | Second Division | Year: 1997 | Board: Dhaka</div>
    </div>
  </div>
</body>
</html>`;
  }

  function getEmbeddedPhotoDataUrl() {
    const img = document.getElementById("profilePhoto");
    if (!img || !img.complete || img.naturalWidth === 0) return "";
    try {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      return canvas.toDataURL("image/jpeg", 0.92);
    } catch {
      return "";
    }
  }

  if (downloadHtmlCvBtn) {
    downloadHtmlCvBtn.addEventListener("click", () => {
      const photoData = getEmbeddedPhotoDataUrl();
      const htmlContent = buildStandaloneCvHtml(photoData);
      const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Mohammad_Shah_Alam_CV.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded Mohammad_Shah_Alam_CV.html");
    });
  }

  // Copy Phone / Email to Clipboard
  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        // Fallback for older or restricted contexts
        const tempInput = document.createElement("input");
        tempInput.value = value;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        tempInput.remove();
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Contact Form -> Functional Mailto Composer
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      contactForm.classList.add("was-validated");

      if (!contactForm.checkValidity()) {
        if (formStatus) formStatus.textContent = "Please complete all required fields.";
        return;
      }

      const name = document.getElementById("senderName").value.trim();
      const org = document.getElementById("senderOrg").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("inquirySubject").value.trim();
      const message = document.getElementById("inquiryMessage").value.trim();

      const bodyLines = [
        `Name: ${name}`,
        org ? `Organization: ${org}` : null,
        `Email: ${email}`,
        "",
        message,
      ].filter((line) => line !== null);

      const mailtoUrl = `mailto:mdshahalam009@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
      window.location.href = mailtoUrl;

      if (formStatus) {
        formStatus.textContent = "Opening your email client with the prepared message...";
      }
      showToast("Opening your email client...");
    });
  }

  // Back to Top
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
