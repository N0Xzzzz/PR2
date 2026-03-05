document.addEventListener("DOMContentLoaded", () => {
  /* =========================
     DOM Elements
     ========================= */
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const mainApp = document.getElementById("main-app");
  const loginBtn = document.getElementById("login-btn");
  const signupBtn = document.getElementById("signup-btn");
  const showSignup = document.getElementById("show-signup");
  const showLogin = document.getElementById("show-login");
  const errorMessage = document.getElementById("error-message");
  const userProfile = document.getElementById("user-profile");
  const scrollTopBtn = document.getElementById("scroll-top-btn");

  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const resultHeading = document.getElementById("result-heading");
  const errorContainer = document.getElementById("error-container");
  const searchContainer = document.querySelector(".search-container");
  const topicsContainer = document.getElementById("topics");
  const topicDetails = document.getElementById("topic-details");
  const topicDetailsContent = document.querySelector(".topic-details-content");
  const backBtn = document.getElementById("back-btn");
  const tipBox = document.getElementById("tip-box");

  /* =========================
     Dataset
     ========================= */
  const topicsData = [
    { id:"1", title:"Two-Factor Authentication", category:"Account Security", description:"Adds an extra layer of security by requiring a second verification step.", link:"https://support.google.com/accounts/answer/185839" },
    { id:"2", title:"Account Recovery", category:"Account Security", description:"Helps you regain access to your accounts if you forget your password.", link:"https://support.google.com/accounts/answer/7682439" },
    { id:"3", title:"Social Media Security", category:"Privacy", description:"Protect your social media accounts by using strong passwords.", link:"https://www.ncsc.gov.uk/guidance/social-media-how-to-use-it-safely" },
    { id:"4", title:"Phishing Awareness", category:"Email Security", description:"Phishing attacks trick users into revealing sensitive information.", link:"https://www.ncsc.gov.uk/guidance/phishing#section_2", aliases:["phishing","pishing"] },
    { id:"5", title:"ELMS Account Recovery", category:"School Accounts", description:"Recover your ELMS account by visiting the Registrar’s Office.", link:"" },
    { id:"6", title:"Use Strong Passwords", category:"Account Security", description:"Strong passwords protect your accounts from unauthorized access.", link:"https://www.cisa.gov/secure-our-world/use-strong-passwords" }
  ];

  /* =========================
     Functions
     ========================= */
  function searchTopics() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (!searchTerm) {
      errorContainer.textContent = "Please enter a topic to search.";
      errorContainer.classList.remove("hidden");
      return;
    }

    resultHeading.textContent = `Results for "${searchTerm}":`;
    topicsContainer.innerHTML = "";
    errorContainer.classList.add("hidden");

    const results = topicsData.filter(topic =>
      topic.title.toLowerCase().includes(searchTerm) ||
      topic.category.toLowerCase().includes(searchTerm) ||
      topic.description.toLowerCase().includes(searchTerm) ||
      (topic.aliases && topic.aliases.some(alias => alias.toLowerCase() === searchTerm))
    );

    if (results.length === 0) {
      resultHeading.textContent = "";
      errorContainer.textContent = `No topics found for "${searchTerm}". Try another keyword!`;
      errorContainer.classList.remove("hidden");
    } else {
      displayTopics(results);
      searchInput.value = "";
      topicsContainer.scrollIntoView({ behavior: "smooth" });
    }
  }

  function displayTopics(topics) {
    topicsContainer.innerHTML = "";
    topics.forEach((topic, index) => {
      const card = document.createElement("div");
      card.className = "topic-card";
      card.setAttribute("data-topic-id", topic.id);
      card.innerHTML = `
        <h3 class="topic-title">${topic.title}</h3>
        <div class="topic-category">${topic.category}</div>
        <p class="topic-description">${topic.description}</p>
        ${ topic.link ? `<a href="${topic.link}" target="_blank" class="learn-more-link"><i class="fas fa-shield-alt"></i> Learn More</a>` : "" }
      `;
      topicsContainer.appendChild(card);

      setTimeout(() => card.classList.add("show"), index * 100);
    });

    searchContainer.classList.add("glow");
    setTimeout(() => searchContainer.classList.remove("glow"), 1000);
  }

  function showTip() {
    if (!tipBox) return;
    const tips = [
      "Always enable Two-Factor Authentication for extra protection.",
      "Use long, unique passwords with letters, numbers, and symbols.",
      "Check for HTTPS before entering sensitive information.",
      "Never click suspicious links in emails or messages.",
      "Update your apps and operating system regularly."
    ];
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    tipBox.innerHTML = `<h2>Safe Surfing Secret</h2><p>${randomTip}</p>`;
    tipBox.classList.remove("animate");
    void tipBox.offsetWidth; // force reflow
    tipBox.classList.add("animate");
  }

  /* =========================
     Event Listeners
     ========================= */
  // Auth form toggles
  showSignup.addEventListener("click", () => {
    loginForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    signupForm.classList.add("show");
  });

  showLogin.addEventListener("click", () => {
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });

  signupBtn.addEventListener("click", () => {
    alert("Sign-Up is disabled. Please use the official credentials.");
    signupForm.classList.add("hidden");
    loginForm.classList.remove("hidden");
  });

  // Login
  loginBtn.addEventListener("click", () => {
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (username === "STI COLLEGE CARMONA CYBER HUB" && password === "PR TEST WEBSITE") {
      loginForm.classList.add("hidden");
      signupForm.classList.add("hidden");
      mainApp.classList.remove("hidden");
      userProfile.classList.remove("hidden");
      scrollTopBtn.classList.remove("hidden");
      errorMessage.textContent = "";

      const welcomeBox = document.querySelector(".welcome-box");
      if (welcomeBox) {
        setTimeout(() => {
          welcomeBox.classList.add("fade-out");
          setTimeout(() => { welcomeBox.style.display = "none"; }, 1000);
        }, 3000);
      }
    } else {
      errorMessage.textContent = "Invalid credentials. Please try again.";
      document.getElementById("login-username").value = "";
      document.getElementById("login-password").value = "";
    }
  });

  // Search
  searchBtn.addEventListener("click", searchTopics);
  document.querySelectorAll(".suggestions li").forEach(item => {
    item.addEventListener("click", () => {
      searchInput.value = item.textContent;
      searchTopics();
      topicsContainer.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Topic card click
  topicsContainer.addEventListener("click", (e) => {
    const topicEl = e.target.closest(".topic-card");
    if (!topicEl) return;

    const topicId = topicEl.getAttribute("data-topic-id");
    const topic = topicsData.find(t => t.id === topicId);

    if (topic) {
      topicDetailsContent.innerHTML = `
        <h2 class="topic-details-title">${topic.title}</h2>
        <div class="topic-details-category"><span>${topic.category}</span></div>
        <div class="topic-details-description">
          <h3>Description</h3>
          <p>${topic.description}</p>
        </div>
        ${ topic.link ? `<a href="${topic.link}" target="_blank" class="learn-more-link"><i class="fas fa-shield-alt"></i> Learn More</a>` : "" }
      `;
      topicDetails.classList.remove("hidden");
      topicDetails.scrollIntoView({ behavior: "smooth" });
    }
  });

  backBtn.addEventListener("click", () => {
    topicDetails.classList.add("hidden");
  });

  // Tips
  showTip();
  setInterval(showTip, 30000);

  // Scroll-to-top visibility
window.addEventListener("scroll", () => {
  const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 20; // adjust "-20" if you want a stricter or looser threshold

  if (atBottom) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

// Smooth scroll back to top
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
});
