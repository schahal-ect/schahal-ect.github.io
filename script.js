document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Hamburger Menu Toggle
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            navToggle.innerHTML = isOpen
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });
    }

    // 2. One-Tap Copy Email + Toast Notification
    const toast = document.getElementById("toast");
    const copyButtons = document.querySelectorAll(".copy-email-btn");
    let toastTimer;

    function showToast(message) {
        if (!toast) return;
        toast.querySelector("span").textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2800);
    }

    copyButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const email = btn.getAttribute("data-email") || "saketchahal13579@gmail.com";
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(email).then(function () {
                    showToast(email + " copied!");
                }).catch(function () {
                    window.location.href = "mailto:" + email;
                });
            } else {
                window.location.href = "mailto:" + email;
            }
        });
    });

    // 3. Smooth Cursor Glow (Desktop pointer devices only)
    const glow = document.querySelector(".mouse-glow");
    if (glow && window.matchMedia("(pointer: fine)").matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let glowX = mouseX;
        let glowY = mouseY;

        window.addEventListener("mousemove", function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateGlow() {
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;
            glow.style.left = glowX + "px";
            glow.style.top = glowY + "px";
            requestAnimationFrame(animateGlow);
        }

        animateGlow();
    }
});
