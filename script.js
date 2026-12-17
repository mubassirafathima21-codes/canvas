
/* =================================
   CANVAS - INTERACTIVE EXPERIENCE
================================= */

// 1. MOUSE FOLLOWING GLOW
const glow = document.createElement("div");
glow.className = "mouse-glow";
document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});


// 2. SCROLL REVEAL ANIMATIONS
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(
    ".about, .gallery, .contact, .card"
).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});


// 3. INTERACTIVE PROJECT CARDS
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty("--mouse-x", x + "px");
        card.style.setProperty("--mouse-y", y + "px");
    });
});


// 4. BUTTON CLICK EFFECT
document.querySelectorAll(".main-btn, .nav-btn").forEach(button => {
    button.addEventListener("click", () => {
        button.classList.add("clicked");

        setTimeout(() => {
            button.classList.remove("clicked");
        }, 300);
    });
});


// 5. CREATIVE CONSOLE MESSAGE
console.log(
    "%c Welcome to CANVAS! ",
    "background: #a855f7; color: white; font-size: 20px; padding: 12px;"
);
console.log("A little imagination goes a long way. ✨");

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
