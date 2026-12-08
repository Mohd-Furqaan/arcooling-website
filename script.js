    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuToggle.textContent = isOpen ? "×" : "☰";
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
        menuToggle.focus();
      }
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
      });
    });

    document.getElementById("year").textContent = new Date().getFullYear();

    const enquiryForm = document.getElementById("serviceEnquiryForm");
    const preferredDate = document.getElementById("preferredDate");
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    preferredDate.min = localToday;

    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;
      const data = new FormData(enquiryForm);
      const phoneDigits = String(data.get("phone") || "").replace(/\D/g, "");
      const validIndianMobile = /^[6-9]\d{9}$/.test(phoneDigits) || /^91[6-9]\d{9}$/.test(phoneDigits);
      if (!validIndianMobile) {
        document.getElementById("customerPhone").setCustomValidity("Please enter a valid 10-digit Indian mobile number, optionally with country code 91.");
        document.getElementById("customerPhone").reportValidity();
        document.getElementById("customerPhone").setCustomValidity("");
        return;
      }
      const message = [
        "Hello AR Cooling Solutions, I would like to request an AC service.",
        "Name: " + data.get("name"),
        "Phone: " + data.get("phone"),
        "Service: " + data.get("service"),
        "AC type: " + data.get("acType"),
        "Area: " + data.get("area"),
        "Preferred date: " + data.get("date"),
        "Preferred time: " + data.get("time"),
        "Details: " + (data.get("message") || "Not provided")
      ].join("\n");
      window.open("https://wa.me/919182337044?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    });

    const backToTop = document.getElementById("backToTop");
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
