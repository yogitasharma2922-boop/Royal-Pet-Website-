window.addEventListener("load", () => {
  document.getElementById("preloader").classList.add("hide");
});

const canvas = document.getElementById("pawCanvas");
const paws = ["🐾","🐕","🐈","🐾"];
for (let i = 0; i < 16; i++) {
  const el = document.createElement("div");
  el.className = "paw-float";
  el.textContent = paws[i % paws.length];
  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDuration = (18 + Math.random() * 18) + "s";
  el.style.animationDelay = (Math.random() * 20) + "s";
  el.style.fontSize = (24 + Math.random() * 48) + "px";
  canvas.appendChild(el);
}

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 40));

const mobileNav = document.getElementById("mobileNav");
document.getElementById("hamburger").addEventListener("click", () => mobileNav.classList.add("open"));
document.getElementById("mobileClose").addEventListener("click", () => mobileNav.classList.remove("open"));
document.querySelectorAll(".mobile-nav a").forEach(a => a.addEventListener("click", () => mobileNav.classList.remove("open")));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


// Simple static pet assistant bot
const chatToggle = document.getElementById("chatToggle");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");
const chatBody = document.getElementById("chatBody");

function botReply(question) {
  const q = question.toLowerCase();
  if (q.includes("time") || q.includes("timing") || q.includes("clinic time")) {
    return "Clinic timing: Open daily from 10:00 AM to 9:00 PM. Please call before visiting for emergency or late-evening care.";
  }
  if (q.includes("service")) {
    return "Services include general check-up, medical treatment, surgery support, tests, grooming, anti-tick management, de-worming, cat medicine and behavioural counselling.";
  }
  if (q.includes("location") || q.includes("address") || q.includes("map")) {
    return "Address: Shop No.22, Jangid Home CHS, Opposite Hetal Park, Pleasant Park Road, Mira Road East, Thane-401107.";
  }
  if (q.includes("contact") || q.includes("phone") || q.includes("call")) {
    return "You can call Royal Pet Clinic at +91 96197 76442.";
  }
  return "Thanks for asking 🐾 For exact medical guidance, please call the clinic at +91 96197 76442 or visit the clinic.";
}

function addMsg(text, type) {
  const div = document.createElement("div");
  div.className = type === "user" ? "user-msg" : "bot-msg";
  div.textContent = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendChat(text) {
  const message = text || chatInput.value.trim();
  if (!message) return;
  addMsg(message, "user");
  chatInput.value = "";
  setTimeout(() => addMsg(botReply(message), "bot"), 350);
}

if (chatToggle) {
  chatToggle.addEventListener("click", () => chatWindow.classList.toggle("open"));
  chatClose.addEventListener("click", () => chatWindow.classList.remove("open"));
  chatSend.addEventListener("click", () => sendChat());
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendChat();
  });
  document.querySelectorAll(".quick-questions button").forEach(btn => {
    btn.addEventListener("click", () => sendChat(btn.dataset.q));
  });
}


// Scroll progress bar
const scrollProgress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + "%";
});

// Live open/closed status based on 10 AM - 9 PM local browser time
function updateClinicStatus() {
  const status = document.getElementById("liveStatus");
  if (!status) return;
  const now = new Date();
  const hour = now.getHours();
  const open = hour >= 10 && hour < 21;
  status.classList.toggle("closed", !open);
  status.querySelector("b").textContent = open
    ? "Open now · 10:00 AM – 9:00 PM"
    : "Currently closed · Opens at 10:00 AM";
}
updateClinicStatus();

// FAQ accordion
document.querySelectorAll(".faq-item button").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    document.querySelectorAll(".faq-item").forEach(i => {
      if (i !== item) i.classList.remove("active");
    });
    item.classList.toggle("active");
  });
});

// Animated counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 45));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = target === 100 ? current + "%" : current + "+";
    }, 28);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.4 });

document.querySelectorAll("[data-count]").forEach(el => counterObserver.observe(el));

// Premium mouse paw sparkle trail
let lastSpark = 0;
document.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastSpark < 120) return;
  lastSpark = now;
  const paw = document.createElement("span");
  paw.className = "mouse-paw";
  paw.textContent = "🐾";
  paw.style.left = e.clientX + "px";
  paw.style.top = e.clientY + "px";
  document.body.appendChild(paw);
  setTimeout(() => paw.remove(), 800);
});


// Hero typing animation: Where Royal Care Meets Healing Hearts
(function typeHeroTitle(){
  const target = document.getElementById("typedHero");
  if (!target) return;

  const parts = [
    { text: "Where ", cls: "" },
    { text: "Royal", cls: "typed-royal" },
    { text: " Care Meets ", cls: "" },
    { text: "Healing", cls: "typed-healing" },
    { text: " Hearts", cls: "" }
  ];

  let partIndex = 0;
  let charIndex = 0;
  let html = "";

  function typeNext() {
    if (partIndex >= parts.length) return;

    const part = parts[partIndex];
    const char = part.text[charIndex];

    if (charIndex === 0 && part.cls) {
      html += `<span class="${part.cls}">`;
    }

    html += char;
    target.innerHTML = html + (part.cls && charIndex === part.text.length - 1 ? "</span>" : "");

    charIndex++;

    if (charIndex >= part.text.length) {
      if (part.cls) html += "</span>";
      partIndex++;
      charIndex = 0;
    }

    setTimeout(typeNext, partIndex === 0 ? 60 : 48);
  }

  target.innerHTML = "";
  setTimeout(typeNext, 450);
})();

// Remove previous paw sparkle trail listener effect by overriding class display via CSS only.


// Scroll-to-top button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (!scrollTopBtn) return;
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// Always-visible center TOP button fix
(function(){
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;
  btn.classList.add("always-visible");
  btn.style.opacity = "1";
  btn.style.visibility = "visible";
  btn.addEventListener("click", function(){
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();


// FINAL FIX: show TOP button only when user reaches near bottom
(function(){
  const btn = document.getElementById("scrollTopBtn");
  if (!btn) return;

  btn.classList.remove("always-visible");
  btn.style.opacity = "";
  btn.style.visibility = "";

  function toggleBottomTopButton(){
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    // Show only when user is near the bottom/footer area
    if (scrollTop + windowHeight >= fullHeight - 350) {
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  }

  window.addEventListener("scroll", toggleBottomTopButton);
  window.addEventListener("load", toggleBottomTopButton);
  toggleBottomTopButton();

  btn.onclick = function(){
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
})();


// WORKING BACK TO TOP BUTTON: appears only near bottom/footer
(function () {
  const btn = document.getElementById("backToTopFinal");
  if (!btn) return;

  function checkBottomPosition() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const fullHeight = Math.max(
      document.body.scrollHeight,
      document.documentElement.scrollHeight
    );

    // Show when user reaches footer / last 900px of page
    const nearBottom = scrollTop + windowHeight >= fullHeight - 900;

    if (nearBottom) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", checkBottomPosition, { passive: true });
  window.addEventListener("resize", checkBottomPosition);
  window.addEventListener("load", checkBottomPosition);
  setTimeout(checkBottomPosition, 500);

  btn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
})();


// Footer-only Back To Top button
window.addEventListener("load", function(){

  const btn = document.getElementById("footerTopBtn");
  const footer = document.querySelector("footer");

  if(!btn || !footer) return;

  function toggleFooterBtn(){
    const footerRect = footer.getBoundingClientRect();

    // show when footer becomes visible
    if(footerRect.top < window.innerHeight){
      btn.classList.add("show");
    } else {
      btn.classList.remove("show");
    }
  }

  toggleFooterBtn();

  window.addEventListener("scroll", toggleFooterBtn);

  btn.addEventListener("click", function(){
    window.scrollTo({
      top:0,
      behavior:"smooth"
    });
  });
});
