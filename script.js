/* ============================================================================
   1. TYPEWRITER EFFECT (JUMP-IN TYPE + FLY-OUT DELETE LOOP)
   Kaam: Multiple words ko jump karte hue type karna aur udte hue delete karke loop chalana
   ============================================================================ */
const typewriterText = document.getElementById("typewriterText");

// Yahan apne words/phrases add karein (baar-baar loop mein chalenge)
const wordsList = [
  "DHEERAJ TIWARI4405",
  "MERN-STACK DEVELOPER",
  "UI / UX CREATOR",
  "DIGITAL BUILDER"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isAnimatingChar = false;

const typeSpeed = 120;      // Naya character jump karke aane ki speed (ms)
const deleteSpeed = 65;      // Purana character udte hue hatne ki speed (ms)
const pauseAfterType = 1500; // Poora word type hone ke baad rukne ka time (ms)
const pauseAfterDelete = 350;// Word delete hone ke baad agle word se pehle gap (ms)

// Naya letter jump-in animation ke saath add karta hai
function appendJumpingChar(char) {
  if (!typewriterText) return;

  const span = document.createElement("span");
  span.className = "tw-char tw-enter typewriter-gradient";
  span.textContent = char === " " ? "\u00A0" : char;
  typewriterText.appendChild(span);
}

// Last letter ko udte hue (fly-out) animate karke DOM se remove karta hai
function removeFlyingChar(onDone) {
  if (!typewriterText || !typewriterText.lastElementChild) {
    if (onDone) onDone();
    return;
  }

  const lastCharEl = typewriterText.lastElementChild;
  isAnimatingChar = true;

  lastCharEl.classList.remove("tw-enter");
  lastCharEl.classList.add("tw-fly-out");

  lastCharEl.addEventListener(
    "animationend",
    () => {
      lastCharEl.remove();
      isAnimatingChar = false;
      if (onDone) onDone();
    },
    { once: true }
  );
}

function runTypewriterLoop() {
  if (!typewriterText || isAnimatingChar) return;

  const currentWord = wordsList[wordIndex];

  if (!isDeleting) {
    // Word ko ek-ek letter jump karte hue type karo
    if (charIndex < currentWord.length) {
      appendJumpingChar(currentWord.charAt(charIndex));
      charIndex++;
      setTimeout(runTypewriterLoop, typeSpeed);
    } else {
      // Word complete ho gaya—thodi der ruk kar delete mode shuru karo
      isDeleting = true;
      setTimeout(runTypewriterLoop, pauseAfterType);
    }
  } else {
    // Word ko peeche se ek-ek letter udte hue delete karo
    if (typewriterText.children.length > 0) {
      removeFlyingChar(() => {
        setTimeout(runTypewriterLoop, deleteSpeed);
      });
    } else {
      // Poora word delete ho gaya—agle word par move karo
      isDeleting = false;
      charIndex = 0;
      wordIndex = (wordIndex + 1) % wordsList.length;
      setTimeout(runTypewriterLoop, pauseAfterDelete);
    }
  }
}

runTypewriterLoop();
/* --- End: 1. Typewriter Effect --- */

/* ============================================================================
   2. GSAP & SCROLLTRIGGER SETUP
   Kaam: Scroll-based animations ke liye GSAP ScrollTrigger plugin register karna
   ============================================================================ */
gsap.registerPlugin(ScrollTrigger);
/* --- End: 2. GSAP & ScrollTrigger Setup --- */


/* ============================================================================
   3. CUSTOM CURSOR (DOT + RING)
   Kaam: Mouse movement ke saath dot aur ring ko smoothly follow karwana
   ============================================================================ */
const cursorDot = document.querySelector(".cursor-center");
const cursorOutline = document.querySelector(".cursor-ring");

window.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  // Inner dot turant cursor ke center par move hota hai
  gsap.to(cursorDot, {
    x: posX - 4,
    y: posY - 4,
    duration: 0.1
  });

  // Outer ring thode smooth lag ke saath follow karti hai
  gsap.to(cursorOutline, {
    x: posX - 20,
    y: posY - 20,
    duration: 0.3
  });
});
/* --- End: 3. Custom Cursor --- */


/* ============================================================================
   4. HERO HEADLINE CHARACTER ANIMATION
   Kaam: Hero headline ke har letter ko alag span mein wrap karke staggered entry dena
   ============================================================================ */
const headline = document.getElementById("heroHeadline");

if (headline) {
  const chars = headline.textContent.split("");

  // Spaces ko normal space rehne do aur letters ko .char-animate span mein daalo
  headline.innerHTML = chars
    .map((char) => (char === " " ? " " : `<span class="char-animate">${char}</span>`))
    .join("");

  gsap.to(".char-animate", {
    opacity: 1,
    y: 0,
    rotateX: 0,
    stagger: 0.02,
    duration: 0.8,
    ease: "back.out(1.7)",
    delay: 0.3
  });
}
/* --- End: 4. Hero Headline Character Animation --- */


/* ============================================================================
   5. SCROLL SECTION ANIMATIONS
   Kaam: Scroll karte waqt headings, cards aur project items ko smooth fade/slide karna
   ============================================================================ */
gsap.utils.toArray("section").forEach((section) => {
  const elements = section.querySelectorAll("h2, .card-lift, .project-item");

  elements.forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      y: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });
  });
});

// ScrollTrigger ko refresh karo taaki dynamic cards ke baad positions accurate rahein
ScrollTrigger.refresh();
/* --- End: 5. Scroll Section Animations --- */


/* ============================================================================
   6. MOBILE SIDEBAR MENU & NAVBAR SCROLL SHADOW
   Kaam: Mobile menu open/close karna aur scroll par navbar ko shadow dena
   ============================================================================ */
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const mobileMenu = document.getElementById("mobileMenu");
const nav = document.querySelector("nav");

// Hamburger button click par mobile sidebar open karo
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });
}

// Close button click par mobile sidebar band karo
if (closeMenu && mobileMenu) {
  closeMenu.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
}

// Kisi bhi menu link par click karne ke baad sidebar apne aap band ho jaye
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});

// 100px se zyada scroll karne par navbar mein shadow add/remove karo
window.addEventListener("scroll", () => {
  if (!nav) return;

  if (window.scrollY > 100) {
    nav.classList.add("shadow-2xl");
  } else {
    nav.classList.remove("shadow-2xl");
  }
});
/* --- End: 6. Mobile Sidebar Menu & Navbar Scroll Shadow --- */


/* ============================================================================
   7. CONTACT FORM SUBMISSION HANDLER
   Kaam: Form submit hone par Sending -> Message Sent feedback aur reset karna
   ============================================================================ */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    // Step 1: Sending state dikhao
    btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Sending...';
    btn.disabled = true;

    // Step 2: Success feedback dikhao
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check mr-2"></i> Message Sent!';
      btn.classList.add("bg-green-500");

      // Step 3: Button aur form ko original state mein reset karo
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.classList.remove("bg-green-500");
        contactForm.reset();
      }, 2000);
    }, 1500);
  });
}

// Artifact product link clicks ke liye message bridge
(function () {
  document.addEventListener("click", function (e) {
    const a = e.target.closest("[data-product-id]");
    if (!a) return;
    e.preventDefault();

    const pid = a.getAttribute("data-product-id");
    if (pid) {
      parent.postMessage(
        { type: "ecto-artifact-link-click", productId: pid },
        "*"
      );
    }
  });
})();
/* --- End: 7. Contact Form Submission Handler --- */


/* ============================================================================
   8. ANIMATED DATE-TIME WIDGET WITH PER-UNIT FADE COLORS
   Kaam: Live time/day/date update, digit drop/slide aur har second unit colors
   ============================================================================ */
const timeEl = document.getElementById("time");
const dayEl = document.getElementById("day");
const dateEl = document.getElementById("date");
const widgetEl = document.querySelector(".datetime-widget");

// Har unit (Hour, Minute, Second) ke liye alag-alag color palettes
const hourPalette = ["#38bdf8", "#818cf8", "#f472b6", "#fb923c", "#22d3ee", "#a78bfa"];
const minutePalette = ["#34d399", "#2dd4bf", "#a3e635", "#60a5fa", "#facc15", "#4ade80"];
const secondPalette = ["#f472b6", "#fb7185", "#c084fc", "#38bdf8", "#fbbf24", "#f87171"];

let previousTime = "";
let colorStep = 0;

// "HH:MM:SS AM/PM" format mein har character ka unit (hour/minute/second/period) pehchanta hai
function getUnitAtIndex(str, index) {
  const colonIndex = str.indexOf(":");
  if (colonIndex === -1) return "other";

  const secondColonIndex = str.indexOf(":", colonIndex + 1);
  const spaceIndex = str.indexOf(" ", secondColonIndex);

  if (index < colonIndex) return "hour";
  if (index > colonIndex && index < secondColonIndex) return "minute";
  if (index > secondColonIndex && (spaceIndex === -1 || index < spaceIndex)) {
    return "second";
  }
  if (str[index] === ":") return "separator";
  if (spaceIndex !== -1 && index > spaceIndex) return "period";
  return "other";
}

// Har second CSS custom properties update karke smooth color fade trigger karta hai
function updateUnitColors() {
  if (!widgetEl) return;

  const hColor = hourPalette[colorStep % hourPalette.length];
  const mColor = minutePalette[(colorStep + 2) % minutePalette.length];
  const sColor = secondPalette[(colorStep + 4) % secondPalette.length];

  widgetEl.style.setProperty("--hour-color", hColor);
  widgetEl.style.setProperty("--minute-color", mColor);
  widgetEl.style.setProperty("--second-color", sColor);

  colorStep++;
}

// Sirf badalne wale digits par enter/exit animation chalata hai
function renderAnimatedTime(newTime) {
  if (!timeEl) return;

  // Pehli baar saare digit boxes create karo
  if (timeEl.children.length !== newTime.length) {
    timeEl.innerHTML = "";

    for (let i = 0; i < newTime.length; i++) {
      const box = document.createElement("span");
      const unit = getUnitAtIndex(newTime, i);
      box.className = newTime[i] === " " ? "digit-box space" : "digit-box";
      box.dataset.unit = unit;

      const span = document.createElement("span");
      span.className = "digit";
      span.textContent = newTime[i];

      box.appendChild(span);
      timeEl.appendChild(box);
    }

    previousTime = newTime;
    return;
  }

  // Har position par check karo ki character badla hai ya nahi
  for (let i = 0; i < newTime.length; i++) {
    const box = timeEl.children[i];
    box.dataset.unit = getUnitAtIndex(newTime, i);

    if (newTime[i] !== previousTime[i]) {
      const oldDigit = box.querySelector(".digit:not(.exit)");

      // Purane digit ko slide-out karke animation khatam hone par DOM se hatao
      if (oldDigit) {
        oldDigit.classList.remove("enter");
        oldDigit.classList.add("exit");
        oldDigit.addEventListener("animationend", () => oldDigit.remove(), {
          once: true
        });
      }

      // Naye digit ko drop-in animation ke saath add karo
      const newDigit = document.createElement("span");
      newDigit.className = "digit enter";
      newDigit.textContent = newTime[i];
      box.appendChild(newDigit);
    }
  }

  previousTime = newTime;
}

// Current time, day aur date ko har 1 second mein refresh karta hai
function updateClock() {
  const now = new Date();

  const timeString = now
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    })
    .toUpperCase();

  const dayString = now.toLocaleDateString("en-IN", {
    weekday: "long"
  });

  const dateString = now.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });

  updateUnitColors();
  renderAnimatedTime(timeString);

  if (dayEl) dayEl.textContent = dayString;
  if (dateEl) dateEl.textContent = dateString;
}

updateClock();
setInterval(updateClock, 1000);
/* --- End: 8. Animated Date-Time Widget --- */


/* ============================================================================
   9. DYNAMIC PORTFOLIO PROJECT GENERATOR
   Kaam: projectsData array se project cards banakar #portfolioGrid mein render karna
   ============================================================================ */
const portfolioGrid = document.getElementById("portfolioGrid");
const projectCardTemplate = document.getElementById("projectCardTemplate");

// Naya project add karne ke liye bas yahan ek naya object add karein:
const projectsData = [
  {
    image: "https://plus.unsplash.com/premium_photo-1733248827191-fb128d7fd10c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "Weather App",
    description: "Real-time weather information with a clean interface.",
    githubLink: " https://dheerajtiwari4405.github.io/weather-app/"
  },
  {
    image: "https://images.unsplash.com/photo-1768055105012-4c53791b2877?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "To-Do List App",
    description: "A simple and efficient to-do list application with a clean interface.",
    githubLink: " https://dheerajtiwari4405.github.io/to-do-list-app/"
  },
  {
    image: "https://plus.unsplash.com/premium_photo-1719360604085-06a1735d75c1?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "2048 Game",
    description: "A classic 2048 game implemented in JavaScript.",
    githubLink: " https://dheerajtiwari4405.github.io/2048-Game/"
  },
  {
    image: "https://images.unsplash.com/photo-1768839721891-6d9d04f9badd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "Calculator App",
    description: "Simple and efficient calculator app with a clean interface.",
    githubLink: " https://dheerajtiwari4405.github.io/my-Calculator/"
  },
  {
    image: "https://images.unsplash.com/photo-1756923163694-344a01d40a31?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "Digital Clock",
    description: "A digital clock with a sleek design and real-time updates.",
    githubLink: "https://dheerajtiwari4405.github.io/digital-clock/",
  },
  {
    image: "https://images.unsplash.com/photo-1586256053013-81353db35ff4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "Counter App",
    description: "A simple counter application with a clean interface.",
    githubLink: "https://dheerajtiwari4405.github.io/counter-app/"
  },
  {
    image: "https://plus.unsplash.com/premium_photo-1770595455538-71f28568e412?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    projectName: "random color generator",
    description: "A random color generator with a clean interface.",
    githubLink: "https://dheerajtiwari4405.github.io/random-color-generator/"
  }
];

function renderProjects(projects) {
  if (!portfolioGrid || !projectCardTemplate) return;

  // Purane cards clear karo taaki duplicate na banein
  portfolioGrid.innerHTML = "";

  projects.forEach((project) => {
    const clone = projectCardTemplate.content.cloneNode(true);

    const imgEl = clone.querySelector(".project-img");
    const titleEl = clone.querySelector(".project-title");
    const descEl = clone.querySelector(".project-desc");
    const githubEl = clone.querySelector(".project-github");

    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.projectName;
    }

    if (titleEl) {
      titleEl.textContent = project.projectName;
    }

    if (descEl) {
      descEl.textContent = project.description;
    }

    if (githubEl) {
      githubEl.href = project.githubLink;
    }

    portfolioGrid.appendChild(clone);
  });
}

renderProjects(projectsData);
/* --- End: 9. Dynamic Portfolio Project Generator --- */

/* ============================================================================
   10. SHARE POPUP MENU & TAP-TO-TOP BUTTON HANDLERS
   Kaam: WhatsApp/LinkedIn/X/Copy Link popup menu aur Tap-to-Top scroll button
   ============================================================================ */
const shareTriggers = document.querySelectorAll("[data-share-trigger]");
const shareModal = document.getElementById("shareModal");
const shareModalCard = document.getElementById("shareModalCard");
const closeShareModal = document.getElementById("closeShareModal");
const shareWhatsApp = document.getElementById("shareWhatsApp");
const shareLinkedIn = document.getElementById("shareLinkedIn");
const shareX = document.getElementById("shareX");
const copyShareLinkBtn = document.getElementById("copyShareLinkBtn");
const copyShareIcon = document.getElementById("copyShareIcon");
const copyShareText = document.getElementById("copyShareText");
const shareUrlPreview = document.getElementById("shareUrlPreview");
const scrollTopBtn = document.getElementById("scrollTopBtn");

function setupShareLinks() {
  const pageUrl = window.location.href;
  const shareText = "Check out Dheeraj Tiwari's portfolio!";
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(`${shareText} ${pageUrl}`);

  if (shareWhatsApp) {
    shareWhatsApp.href = `https://api.whatsapp.com/send?text=${encodedText}`;
  }
  if (shareLinkedIn) {
    shareLinkedIn.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
  }
  if (shareX) {
    shareX.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodedUrl}`;
  }
  if (shareUrlPreview) {
    shareUrlPreview.textContent = pageUrl;
  }
}

function openShareModal() {
  if (!shareModal || !shareModalCard) return;
  setupShareLinks();

  shareModal.classList.remove("hidden");
  shareModal.classList.add("flex");

  requestAnimationFrame(() => {
    shareModal.classList.remove("opacity-0");
    shareModal.classList.add("opacity-100");
    shareModalCard.classList.remove("scale-95");
    shareModalCard.classList.add("scale-100");
  });
}

function hideShareModal() {
  if (!shareModal || !shareModalCard) return;

  shareModal.classList.remove("opacity-100");
  shareModal.classList.add("opacity-0");
  shareModalCard.classList.remove("scale-100");
  shareModalCard.classList.add("scale-95");

  setTimeout(() => {
    shareModal.classList.remove("flex");
    shareModal.classList.add("hidden");
  }, 200);
}

// Sabhi Share buttons se popup open karo
shareTriggers.forEach((btn) => {
  btn.addEventListener("click", openShareModal);
});

// Close button, backdrop click aur Escape key se popup band karo
if (closeShareModal) {
  closeShareModal.addEventListener("click", hideShareModal);
}

if (shareModal) {
  shareModal.addEventListener("click", (e) => {
    if (e.target === shareModal) {
      hideShareModal();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && shareModal && !shareModal.classList.contains("hidden")) {
    hideShareModal();
  }
});

// Copy Link button ka handler
if (copyShareLinkBtn) {
  copyShareLinkBtn.addEventListener("click", async () => {
    const pageUrl = window.location.href;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(pageUrl);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = pageUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      if (copyShareText) copyShareText.textContent = "Copied!";
      if (copyShareIcon) {
        copyShareIcon.className = "fas fa-check text-lg text-emerald-400";
      }

      setTimeout(() => {
        if (copyShareText) copyShareText.textContent = "Copy Link";
        if (copyShareIcon) {
          copyShareIcon.className = "fas fa-link text-lg text-cyan-400";
        }
      }, 1800);
    } catch (err) {
      if (copyShareText) copyShareText.textContent = "Copy Failed";
    }
  });
}

// Page 300px se zyada scroll hone par Tap-to-Top button dikhao
if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
      scrollTopBtn.classList.add("opacity-100", "translate-y-0");
    } else {
      scrollTopBtn.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
      scrollTopBtn.classList.remove("opacity-100", "translate-y-0");
    }
  });

  // Button click karne par smoothly top par scroll karo
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
/* --- End: 10. Share Popup Menu & Tap-to-Top Button Handlers --- */