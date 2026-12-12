/* =========================================================
   Ironclad Metal Roofing Co. — Interactive Scripts
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            const isOpen = navLinks.style.display === "flex";
            navLinks.style.display = isOpen ? "none" : "flex";
            if (!isOpen) {
                navLinks.style.flexDirection = "column";
                navLinks.style.position = "absolute";
                navLinks.style.top = "100%";
                navLinks.style.left = "0";
                navLinks.style.right = "0";
                navLinks.style.background = "#13171d";
                navLinks.style.padding = "20px";
                navLinks.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
            }
        });
    }

    // Live Metal Finish Swatch Preview
    const swatches = document.querySelectorAll(".swatch");
    const finishName = document.getElementById("finishName");
    const heroGrad = document.querySelector(".hero-grad");
    swatches.forEach(s => {
        s.addEventListener("click", () => {
            swatches.forEach(x => x.classList.remove("active"));
            s.classList.add("active");
            if (finishName) finishName.textContent = s.dataset.name;
            if (heroGrad) {
                heroGrad.style.background = `linear-gradient(90deg, rgba(19, 23, 29, 0.92) 0%, ${s.dataset.tint} 55%, rgba(19, 23, 29, 0.35) 100%)`;
            }
        });
    });

    // FAQ Accordion
    document.querySelectorAll(".faq-q").forEach(btn => {
        btn.addEventListener("click", () => {
            const item = btn.parentElement;
            const isOpen = item.classList.contains("open");
            document.querySelectorAll(".faq-item").forEach(i => {
                i.classList.remove("open");
                i.querySelector(".faq-q span").textContent = "+";
            });
            if (!isOpen) {
                item.classList.add("open");
                btn.querySelector("span").textContent = "−";
            }
        });
    });

    // Estimate Modal
    const estModal = document.getElementById("estModal");
    const closeEstModal = document.getElementById("closeEstModal");
    document.querySelectorAll(".open-est-btn").forEach(btn => {
        btn.addEventListener("click", () => estModal && estModal.classList.add("open"));
    });
    if (closeEstModal) closeEstModal.addEventListener("click", () => estModal.classList.remove("open"));
    if (estModal) {
        estModal.addEventListener("click", (e) => {
            if (e.target === estModal) estModal.classList.remove("open");
        });
    }

    const form = document.getElementById("ironcladForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const btn = form.querySelector("button[type='submit']");
            const orig = btn.textContent;
            btn.textContent = "Request Sent ✓";
            btn.style.background = "#16a34a";
            setTimeout(() => {
                form.reset();
                btn.textContent = orig;
                btn.style.background = "";
                estModal.classList.remove("open");
                alert("Estimate requested! An Ironclad Metal Specialist will send your 3D satellite roof report within 24 hours.");
            }, 1100);
        });
    }

    // Scroll Reveal with Stagger
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

    document.querySelectorAll(".reveal").forEach(el => {
        const parent = el.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter(c => c.classList.contains("reveal"));
            const pos = siblings.indexOf(el);
            if (pos > 0) el.style.transitionDelay = `${pos * 80}ms`;
        }
        observer.observe(el);
    });
});
