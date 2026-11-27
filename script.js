/* --- Global Configuration & Settings --- */
const CONFIG = {
    personName: "Sangita",
    birthdayDate: "2026-11-27T00:00:00", // Format: YYYY-MM-DDTHH:mm:ss
    typewriterMessage: "Happy Birthday! Every moment spent with you is a priceless gift. May your day be filled with pure joy, surrounding love, and memories that last forever! ✨❤️",
    quotes: [
        "\"Count your age by friends, not years. Count your life by smiles, not tears.\" - John Lennon",
        "\"The more you praise and celebrate your life, the more there is in life to celebrate.\" - Oprah Winfrey",
        "\"Today you are You, that is truer than true. There is no one alive who is Youer than You.\" - Dr. Seuss"
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    // Set dynamic names
    document.getElementById("birthdayName").innerText = CONFIG.personName;
    document.getElementById("footerName").innerText = CONFIG.personName;
    document.getElementById("modalName").innerText = CONFIG.personName;

    // Remove preloader
    setTimeout(() => {
        document.getElementById("preloader").classList.add("hidden");
    }, 1000);

    // Initialize All Subsystems
    initCustomCursor();
    initScrollProgress();
    initClock();
    initMusicPlayer();
    initTypewriter();
    initCountdown();
    initBackgroundElements();
    initScrollAnimations();
    initGallery();
    initQuoteCarousel();
    initWishesWall();
    initSurpriseSystem();
    initCanvasFX();
    init3dHover();
    initRippleEffect();
});

/* --- Custom Cursor & Sparkle Trail --- */
function initCustomCursor() {
    const cursor = document.getElementById("cursor");
    const follower = document.getElementById("cursorFollower");

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        
        follower.style.left = e.clientX + "px";
        follower.style.top = e.clientY + "px";

        if (Math.random() < 0.15) {
            createSparkle(e.clientX, e.clientY);
        }
    });
}

function createSparkle(x, y) {
    const sparkle = document.createElement("div");
    sparkle.className = "floating-element";
    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";
    sparkle.style.fontSize = Math.random() * 10 + 10 + "px";
    sparkle.innerText = "✨";
    sparkle.style.animation = "floatUp 1.5s linear forwards";
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1500);
}

/* --- Scroll Progress Indicator & Scroll To Top --- */
function initScrollProgress() {
    const progressBar = document.getElementById("scrollProgress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = progress + "%";

        if (window.scrollY > 300) {
            scrollTopBtn.style.display = "block";
        } else {
            scrollTopBtn.style.display = "none";
        }
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* --- Live Digital Clock & Date --- */
function initClock() {
    const clockEl = document.getElementById("liveClock");
    const dateEl = document.getElementById("liveDate");

    function update() {
        const now = new Date();
        clockEl.innerText = now.toLocaleTimeString();
        dateEl.innerText = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
    }
    update();
    setInterval(update, 1000);
}

/* --- Floating Music Player --- */
function initMusicPlayer() {
    const audio = document.getElementById("bgMusic");
    const playBtn = document.getElementById("playPauseBtn");
    const volumeSlider = document.getElementById("volumeSlider");

    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
            audio.pause();
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        }
    });

    volumeSlider.addEventListener("input", (e) => {
        audio.volume = e.target.value;
    });
}

/* --- Typewriter Animation --- */
function initTypewriter() {
    const target = document.getElementById("typewriterText");
    const text = CONFIG.typewriterMessage;
    let index = 0;

    function type() {
        if (index < text.length) {
            target.innerHTML += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }

    // Trigger when in view
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && index === 0) {
            type();
        }
    });
    observer.observe(target);
}

/* --- Countdown Timer --- */
function initCountdown() {
    function updateCountdown() {
        const targetDate = new Date(CONFIG.birthdayDate).getTime();
        const now = new Date().getTime();
        const diff = targetDate - now;

        if (diff <= 0) return;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = String(days).padStart(2, '0');
        document.getElementById("hours").innerText = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/* --- Floating Hearts, Balloons, Fireflies Background --- */
function initBackgroundElements() {
    const container = document.getElementById("bgContainer");
    const symbols = ["❤️", "💖", "🎈", "✨", "🌸", "⭐"];

    setInterval(() => {
        const el = document.createElement("div");
        el.className = "floating-element";
        el.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left = Math.random() * 100 + "vw";
        el.style.fontSize = (Math.random() * 20 + 15) + "px";
        el.style.animationDuration = (Math.random() * 5 + 5) + "s";
        container.appendChild(el);

        setTimeout(() => el.remove(), 10000);
    }, 600);
}

/* --- Scroll Animations (Intersection Observer) --- */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal-on-scroll").forEach(el => observer.observe(el));
}

/* --- Gallery & Lightbox System --- */
function initGallery() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    const images = Array.from(document.querySelectorAll(".gallery-item img"));
    let currentIndex = 0;

    function showImage(index) {
        currentIndex = index;
        lightboxImg.src = images[currentIndex].src;
        lightbox.classList.add("active");
        triggerConfettiBurst();
    }

    images.forEach((img, idx) => {
        img.addEventListener("click", () => showImage(idx));
    });

    closeBtn.addEventListener("click", () => lightbox.classList.remove("active"));
    
    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[currentIndex].src;
    });

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % images.length;
        lightboxImg.src = images[currentIndex].src;
    });

    document.addEventListener("keydown", (e) => {
        if (!lightbox.classList.contains("active")) return;
        if (e.key === "Escape") lightbox.classList.remove("active");
        if (e.key === "ArrowLeft") prevBtn.click();
        if (e.key === "ArrowRight") nextBtn.click();
    });
}

/* --- Quote Carousel --- */
function initQuoteCarousel() {
    const display = document.getElementById("quoteDisplay");
    let current = 0;

    setInterval(() => {
        display.style.opacity = 0;
        setTimeout(() => {
            current = (current + 1) % CONFIG.quotes.length;
            display.innerText = CONFIG.quotes[current];
            display.style.opacity = 1;
        }, 500);
    }, 4000);
}

/* --- Interactive LocalStorage Wishes Wall --- */
function initWishesWall() {
    const form = document.getElementById("wishForm");
    const grid = document.getElementById("wishesGrid");

    function loadWishes() {
        grid.innerHTML = "";
        const wishes = JSON.parse(localStorage.getItem("birthday_wishes") || "[]");
        wishes.forEach(w => {
            const card = document.createElement("div");
            card.className = "wish-card glass hover-3d";
            card.innerHTML = `<h4>${escapeHTML(w.name)}</h4><p>${escapeHTML(w.text)}</p>`;
            grid.appendChild(card);
        });
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("wishName").value;
        const text = document.getElementById("wishText").value;

        const wishes = JSON.parse(localStorage.getItem("birthday_wishes") || "[]");
        wishes.unshift({ name, text });
        localStorage.setItem("birthday_wishes", JSON.stringify(wishes));

        form.reset();
        loadWishes();
        triggerConfettiBurst();
    });

    loadWishes();
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

/* --- Surprise Button & Modal System --- */
function initSurpriseSystem() {
    const btn = document.getElementById("surpriseBtn");
    const modal = document.getElementById("surpriseModal");
    const closeBtn = document.getElementById("modalClose");

    btn.addEventListener("click", () => {
        modal.classList.add("active");
        launchFireworks();
        triggerConfettiBurst();
    });

    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
}

/* --- Canvas Particle System (Fireworks & Confetti) --- */
let particles = [];
function initCanvasFX() {
    const canvas = document.getElementById("fxCanvas");
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p, i) => {
            p.update();
            p.draw(ctx);
            if (p.alpha <= 0) particles.splice(i, 1);
        });
        requestAnimationFrame(loop);
    }
    loop();
}

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8;
        this.alpha = 1;
        this.size = Math.random() * 4 + 2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.05; // Gravity
        this.alpha -= 0.015;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

function triggerConfettiBurst() {
    const colors = ["#ff4e50", "#f9d423", "#ff758c", "#7b4397", "#00e5ff"];
    for (let i = 0; i < 75; i++) {
        particles.push(new Particle(
            window.innerWidth / 2, 
            window.innerHeight / 2, 
            colors[Math.floor(Math.random() * colors.length)]
        ));
    }
}

function launchFireworks() {
    const colors = ["#ff4e50", "#f9d423", "#ff758c", "#00e5ff", "#e040fb"];
    let count = 0;
    const interval = setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.5);
        const color = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 50; i++) {
            particles.push(new Particle(x, y, color));
        }
        count++;
        if (count > 5) clearInterval(interval);
    }, 300);
}

/* --- CSS 3D Tilt Hover Effects --- */
function init3dHover() {
    const cards = document.querySelectorAll(".hover-3d");
    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            card.style.transform = `perspective(1000px) rotateX(${-y / 15}deg) rotateY(${x / 15}deg) scale(1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });
}

/* --- Button Ripple Effect --- */
function initRippleEffect() {
    const buttons = document.querySelectorAll(".ripple-btn");
    buttons.forEach(btn => {
        btn.addEventListener("click", function(e) {
            const circle = document.createElement("span");
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;
            
            const rect = this.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add("ripple");

            const ripple = this.getElementsByClassName("ripple")[0];
            if (ripple) { ripple.remove(); }

            this.appendChild(circle);
        });
    });
}
