// ===== Mobile Menu Toggle =====
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.onclick = function () {
        navLinks.classList.toggle("open");
    };
}

// ===== 3-Stop Theme Toggle (Light / Sunset / Dark) =====
// Pure DOM class switching (no localStorage or matchMedia)
const toggleBox = document.querySelector(".toggle");
const stopLight = document.querySelector(".stop-light");
const stopSunset = document.querySelector(".stop-sunset");
const stopDark = document.querySelector(".stop-dark");
const allStops = document.querySelectorAll(".toggle-stop");

function setTheme(mode, posClass, activeBtn) {
    document.body.classList.remove("light", "sunset", "dark");
    document.body.classList.add(mode);

    if (toggleBox) {
        toggleBox.classList.remove("pos-0", "pos-1", "pos-2");
        toggleBox.classList.add(posClass);
    }

    allStops.forEach(function (btn) {
        btn.classList.remove("selected");
    });
    if (activeBtn) {
        activeBtn.classList.add("selected");
    }
}

if (stopLight && stopSunset && stopDark) {
    stopLight.onclick = function () {
        setTheme("light", "pos-0", stopLight);
    };

    stopSunset.onclick = function () {
        setTheme("sunset", "pos-1", stopSunset);
    };

    stopDark.onclick = function () {
        setTheme("dark", "pos-2", stopDark);
    };
}

// ===== Scroll to Top Button =====
const topBtn = document.querySelector(".top-btn");

if (topBtn) {
    window.onscroll = function () {
        if (window.scrollY > 300) {
            topBtn.classList.add("active");
        } else {
            topBtn.classList.remove("active");
        }
    };

    topBtn.onclick = function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
}

// ===== FAQ Accordion =====
const questions = document.querySelectorAll(".question");
const answers = document.querySelectorAll(".answer");
const icons = document.querySelectorAll(".question i");

questions.forEach(function (ques) {
    ques.onclick = function () {
        const currentAnswer = ques.nextElementSibling;
        const currentIcon = ques.querySelector("i");
        const isOpen = currentAnswer.classList.contains("show");

        answers.forEach(function (el) {
            el.classList.remove("show");
        });
        icons.forEach(function (el) {
            el.classList.remove("rotate");
        });

        if (!isOpen) {
            currentAnswer.classList.add("show");
            currentIcon.classList.add("rotate");
        }
    };
});

// ===== Courses Category Filter =====
const filterBtns = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");

filterBtns.forEach(function (btn) {
    btn.onclick = function () {
        filterBtns.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");

        const category = btn.textContent.trim();

        courseCards.forEach(function (card) {
            if (category === "All Courses" || card.classList.contains(category.toLowerCase().replace(" ", "-"))) {
                card.classList.remove("hidden-course");
            } else {
                card.classList.add("hidden-course");
            }
        });
    };
});

// ===== Multi-Step Join Form =====
const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
const indicators = document.querySelectorAll(".indicator ul li");
const steps = document.querySelectorAll(".step");

if (prevBtn && nextBtn && steps.length > 0) {
    let currentStep = 0;

    function updateSteps() {
        if (currentStep === 0) {
            prevBtn.style.display = "none";
        } else {
            prevBtn.style.display = "block";
        }

        if (currentStep === steps.length - 1) {
            nextBtn.textContent = "Submit Application";
        } else {
            nextBtn.textContent = "Next";
        }

        indicators.forEach(function (el) {
            el.classList.remove("active");
        });
        for (let i = 0; i <= currentStep; i++) {
            indicators[i].classList.add("active");
        }

        steps.forEach(function (el) {
            el.classList.remove("active");
        });
        steps[currentStep].classList.add("active");
    }

    prevBtn.onclick = function (e) {
        e.preventDefault();
        if (currentStep > 0) {
            currentStep--;
            updateSteps();
        }
    };

    nextBtn.onclick = function (e) {
        e.preventDefault();
        const errors = [];

        steps[currentStep].querySelectorAll("input, select, textarea").forEach(function (field) {
            if (field.classList.contains("required-field") && field.value.trim() === "") {
                field.style.borderColor = "#dc2626";
                errors.push(field);
            } else if (field.classList.contains("required-field")) {
                field.style.borderColor = "#1ca34d";
            }
        });

        if (errors.length > 0) {
            return;
        }

        if (currentStep === steps.length - 1) {
            window.location.href = "thankyou.html";
            return;
        }

        currentStep++;
        updateSteps();
    };

    updateSteps();
}

// ===== Contact Page Click-to-Reveal =====
const revealBtns = document.querySelectorAll(".reveal-btn");

revealBtns.forEach(function (btn) {
    btn.onclick = function () {
        const box = btn.parentElement.nextElementSibling;
        box.classList.toggle("open");
        if (box.classList.contains("open")) {
            btn.textContent = "Hide";
        } else {
            btn.textContent = "Show";
        }
    };
});

// ===== Contact Message Character Counter =====
const contactMsg = document.querySelector(".message-input");
const msgCount = document.querySelector(".msg-count");

if (contactMsg && msgCount) {
    contactMsg.onkeyup = function () {
        const msgLength = contactMsg.value.length;
        msgCount.innerHTML = msgLength;

        if (msgLength > 150) {
            msgCount.classList.add("red");
            contactMsg.classList.add("red-border");
        } else {
            msgCount.classList.remove("red");
            contactMsg.classList.remove("red-border");
        }
    };
}

// ===== Contact Form Submit =====
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.onsubmit = function (e) {
        e.preventDefault();
        alert("Thank you for reaching out to PCIT! We will get back to you soon.");
        contactForm.reset();
        if (msgCount) {
            msgCount.innerHTML = "0";
            msgCount.classList.remove("red");
        }
        if (contactMsg) {
            contactMsg.classList.remove("red-border");
        }
    };
}

// ===== Easter Egg =====
const easterDot = document.querySelector(".easter-dot");
const secretTrigger = document.querySelector(".secret-trigger");
const easterOverlay = document.querySelector(".easter-overlay");
const easterClose = document.querySelector(".easter-close");
let dotClicks = 0;

function openEasterEgg() {
    if (easterOverlay) {
        easterOverlay.classList.add("show");
    }
}

function closeEasterEgg() {
    if (easterOverlay) {
        easterOverlay.classList.remove("show");
    }
}

if (easterDot) {
    easterDot.onclick = function () {
        dotClicks++;
        if (dotClicks >= 3) {
            openEasterEgg();
            dotClicks = 0;
        }
    };
}

if (secretTrigger) {
    secretTrigger.onclick = function () {
        openEasterEgg();
    };
}

if (easterClose) {
    easterClose.onclick = function () {
        closeEasterEgg();
    };
}

if (easterOverlay) {
    easterOverlay.onclick = function (e) {
        if (e.target === easterOverlay) {
            closeEasterEgg();
        }
    };
}
