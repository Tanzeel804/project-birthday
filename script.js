// Premium Birthday Celebration - Main JavaScript File
class PremiumBirthdayApp {
  constructor() {
    this.init();
  }

  // ===== INITIALIZATION =====
  init() {
    // Language content
    this.content = {
      en: {
        // Titles & Messages
        title: "Happy Birthday!",
        subtitle: "Today is your special day! Let's celebrate in style!",
        messageTitle: "Birthday Wishes",
        message:
          "Wishing you a day filled with love, laughter, and all the happiness in the world!",
        likeTitle: "Love Meter",
        likeDescription: "How much do you love this celebration?",
        addMore: "More",
        selectLess: "Less",
        lowPercentage: "Please select more, I want to be loved more! 😢",
        mediumPercentage: "Good, but I deserve more love! 😊",
        highPercentage: "Aww, thanks for all the love! 😍",
        fullPercentage: "I'm so happy! You love me completely! 💖",
        notification: {
          celebration: "🎉 Celebration Started!",
          likeAdded: "❤️ Love increased!",
          likeRemoved: "💔 Love decreased!",
          surprise: "🎁 Surprise activated!",
          languageChanged: "🌍 Language changed!",
          themeChanged: "🎨 Theme updated!",
        },
      },
      ur: {
        // Urdu content
        title: "Janam Din Mubarak!",
        subtitle: "Aaj aap ka khaas din hai! Aao shaan se manaen!",
        messageTitle: "Janam Din Ki Duaein",
        message:
          "Aap ke liye pyaar, hansi aur dunya bhar ki khushiyon se bhara din!",
        likeTitle: "Pyaar Meter",
        likeDescription: "Aap ko yeh jashn kitna pasand hai?",
        addMore: "Zyada",
        selectLess: "Kam",
        lowPercentage:
          "Meharbani kar ke aur select karen, main aur pyaar chahta hoon! 😢",
        mediumPercentage: "Acha hai, lekin main zyada pyaar ka haqdar hoon! 😊",
        highPercentage: "Aww, itnay pyaar ka shukriya! 😍",
        fullPercentage:
          "Main bahut khush hoon! Aap mujhay bilkul pyaar karte hain! 💖",
        notification: {
          celebration: "🎉 Jashn Shuru Ho Gaya!",
          likeAdded: "❤️ Pyaar barh gaya!",
          likeRemoved: "💔 Pyaar kam ho gaya!",
          surprise: "🎁 Surprise activate ho gaya!",
          languageChanged: "🌍 Zaban tabdeel ho gayi!",
          themeChanged: "🎨 Theme update ho gaya!",
        },
      },
      es: {
        // Spanish content
        title: "¡Feliz Cumpleaños!",
        subtitle: "¡Hoy es tu día especial! ¡Celebremos con estilo!",
        messageTitle: "Deseos de Cumpleaños",
        message:
          "¡Te deseo un día lleno de amor, risas y toda la felicidad del mundo!",
        likeTitle: "Medidor de Amor",
        likeDescription: "¿Cuánto te gusta esta celebración?",
        addMore: "Más",
        selectLess: "Menos",
        lowPercentage: "¡Por favor selecciona más, quiero ser amado más! 😢",
        mediumPercentage: "¡Bien, pero merezco más amor! 😊",
        highPercentage: "¡Aww, gracias por todo el amor! 😍",
        fullPercentage: "¡Estoy tan feliz! ¡Me amas completamente! 💖",
        notification: {
          celebration: "🎉 ¡Comenzó la celebración!",
          likeAdded: "❤️ ¡Amor incrementado!",
          likeRemoved: "💔 ¡Amor disminuido!",
          surprise: "🎁 ¡Sorpresa activada!",
          languageChanged: "🌍 ¡Idioma cambiado!",
          themeChanged: "🎨 ¡Tema actualizado!",
        },
      },
    };

    // Application state
    this.state = {
      language: localStorage.getItem("birthdayLang") || "en",
      theme: localStorage.getItem("birthdayTheme") || "premium",
      likePercentage: parseInt(localStorage.getItem("birthdayLike") || "0"),
      musicPlaying: false,
      celebrationActive: false,
      currentAnimation: null,
    };

    // Initialize DOM elements
    this.initializeElements();

    // Set up event listeners
    this.setupEventListeners();

    // Initialize features
    this.initializeFeatures();

    // Load saved preferences
    this.loadPreferences();

    console.log("🎂 Premium Birthday App initialized!");
  }

  // ===== DOM ELEMENTS INITIALIZATION =====
  initializeElements() {
    // Language elements
    this.languageModal = document.getElementById("language-modal");
    this.confirmLanguageBtn = document.getElementById("confirm-language");
    this.languageToggle = document.getElementById("language-toggle");
    this.languageDropdown = document.getElementById("language-dropdown");
    this.currentLangSpan = document.querySelector(".current-lang");

    // Theme elements
    this.themeToggle = document.getElementById("theme-toggle");
    this.colorOptions = document.querySelectorAll(".color-option");

    // Music elements
    this.musicToggle = document.getElementById("music-toggle");
    this.musicPlayBtn = document.getElementById("music-play");
    this.musicPrevBtn = document.getElementById("music-prev");
    this.musicNextBtn = document.getElementById("music-next");

    // Mobile menu elements
    this.mobileMenuBtn = document.getElementById("mobile-menu");
    this.mobileMenu = document.getElementById("mobile-menu-content");
    this.closeMenuBtn = document.getElementById("close-menu");

    // Content elements
    this.birthdayTitle = document.getElementById("birthday-title");
    this.birthdaySubtitle = document.getElementById("birthday-subtitle");
    this.messageTitle = document.getElementById("message-title");
    this.birthdayMessage = document.getElementById("birthday-message");
    this.likeMeterTitle = document.getElementById("like-meter-title");
    this.likeMeterDescription = document.querySelector(
      "#like-meter-card .feature-description"
    );

    // Like meter elements
    this.likeMeterBtn = document.getElementById("like-meter-btn");
    this.likeMeterFill = document.getElementById("like-meter-fill");
    this.likePercentage = document.getElementById("like-percentage");
    this.likeIncreaseBtn = document.getElementById("like-increase");
    this.likeDecreaseBtn = document.getElementById("like-decrease");
    this.likeMessage = document.getElementById("like-message");
    this.levelButtons = document.querySelectorAll(".level");

    // Action buttons
    this.surpriseBtn = document.getElementById("surprise-btn");
    this.celebrateBtn = document.getElementById("celebrate-btn");

    // Animation buttons
    this.animationButtons = document.querySelectorAll(".animation-btn");

    // Countdown elements
    this.countdownDays = document.getElementById("countdown-days");
    this.countdownHours = document.getElementById("countdown-hours");
    this.countdownMinutes = document.getElementById("countdown-minutes");
    this.countdownSeconds = document.getElementById("countdown-seconds");

    // Wishes elements
    this.wishInput = document.getElementById("wish-input");
    this.sendWishBtn = document.getElementById("send-wish");
    this.wishesList = document.getElementById("wishes-list");

    // Gallery elements
    this.viewGalleryBtn = document.getElementById("view-gallery");

    // Canvas elements
    this.confettiCanvas = document.getElementById("confetti-canvas");
    this.fireworksCanvas = document.getElementById("fireworks-canvas");
    this.heartsContainer = document.getElementById("hearts-container");

    // Notification container
    this.notificationContainer = document.getElementById(
      "notification-container"
    );

    // Initialize canvases
    this.initializeCanvases();
  }

  // ===== CANVAS INITIALIZATION =====
  initializeCanvases() {
    // Set canvas dimensions
    this.confettiCanvas.width = window.innerWidth;
    this.confettiCanvas.height = window.innerHeight;
    this.fireworksCanvas.width = window.innerWidth;
    this.fireworksCanvas.height = window.innerHeight;

    // Store contexts
    this.confettiCtx = this.confettiCanvas.getContext("2d");
    this.fireworksCtx = this.fireworksCanvas.getContext("2d");

    // Initialize particle systems
    this.confettiParticles = [];
    this.fireworksParticles = [];
    this.hearts = [];
  }

  // ===== EVENT LISTENERS =====
  setupEventListeners() {
    // Language events
    document
      .querySelectorAll(".language-option, .lang-option")
      .forEach((option) => {
        option.addEventListener("click", (e) => {
          const lang = e.currentTarget.dataset.lang;
          this.setLanguage(lang);
          localStorage.setItem("birthdayLang", lang);
          this.showNotification(
            this.content[this.state.language].notification.languageChanged
          );
        });
      });

    this.confirmLanguageBtn?.addEventListener("click", () => {
      this.hideLanguageModal();
      this.showNotification(
        this.content[this.state.language].notification.celebration
      );
    });

    this.languageToggle?.addEventListener("click", () => {
      this.languageDropdown.classList.toggle("active");
    });

    // Theme events
    this.themeToggle?.addEventListener("click", () => {
      this.toggleTheme();
    });

    this.colorOptions.forEach((option) => {
      option.addEventListener("click", (e) => {
        const theme = e.currentTarget.dataset.theme;
        this.setTheme(theme);
        this.showNotification(
          this.content[this.state.language].notification.themeChanged
        );
      });
    });

    // Music events
    this.musicToggle?.addEventListener("click", () => {
      this.toggleMusic();
    });

    this.musicPlayBtn?.addEventListener("click", () => {
      this.toggleMusic();
    });

    // Mobile menu events
    this.mobileMenuBtn?.addEventListener("click", () => {
      this.mobileMenu.classList.add("active");
    });

    this.closeMenuBtn?.addEventListener("click", () => {
      this.mobileMenu.classList.remove("active");
    });

    // Like meter events
    this.likeMeterBtn?.addEventListener("click", () => {
      document
        .getElementById("like-meter-card")
        .scrollIntoView({ behavior: "smooth" });
    });

    this.likeIncreaseBtn?.addEventListener("click", () => {
      this.increaseLike();
      this.showNotification(
        this.content[this.state.language].notification.likeAdded
      );
    });

    this.likeDecreaseBtn?.addEventListener("click", () => {
      this.decreaseLike();
      this.showNotification(
        this.content[this.state.language].notification.likeRemoved
      );
    });

    this.levelButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const value = parseInt(e.currentTarget.dataset.value);
        this.setLikePercentage(value);
        this.updateLevelButtons();
      });
    });

    // Action button events
    this.surpriseBtn?.addEventListener("click", () => {
      this.startSurprise();
      this.showNotification(
        this.content[this.state.language].notification.surprise
      );
    });

    this.celebrateBtn?.addEventListener("click", () => {
      this.startCelebration();
      this.showNotification(
        this.content[this.state.language].notification.celebration
      );
    });

    // Animation events
    this.animationButtons.forEach((button) => {
      button.addEventListener("click", (e) => {
        const animation = e.currentTarget.dataset.animation;
        this.startAnimation(animation);
      });
    });

    // Wishes events
    this.sendWishBtn?.addEventListener("click", () => {
      this.addWish();
    });

    this.wishInput?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.addWish();
      }
    });

    // Gallery event
    this.viewGalleryBtn?.addEventListener("click", () => {
      this.showPhotoGallery();
    });

    // Window resize event
    window.addEventListener("resize", () => {
      this.handleResize();
    });

    // Close dropdowns when clicking outside
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".control-group")) {
        this.languageDropdown.classList.remove("active");
      }
    });
  }

  // ===== LANGUAGE MANAGEMENT =====
  setLanguage(lang) {
    this.state.language = lang;
    document.documentElement.setAttribute("data-language", lang);

    // Update current language display
    this.currentLangSpan.textContent = lang.toUpperCase();

    // Update all content
    this.updateContent();

    // Update like message
    this.updateLikeMessage();
  }

  updateContent() {
    const content = this.content[this.state.language];

    // Update titles and messages
    if (this.birthdayTitle) {
      this.birthdayTitle.innerHTML = `
                <span class="title-line-1">${content.title.split(" ")[0]}</span>
                <span class="title-line-2">${content.title
                  .split(" ")
                  .slice(1)
                  .join(" ")}</span>
            `;
    }

    if (this.birthdaySubtitle)
      this.birthdaySubtitle.textContent = content.subtitle;
    if (this.messageTitle) this.messageTitle.textContent = content.messageTitle;
    if (this.birthdayMessage)
      this.birthdayMessage.textContent = content.message;
    if (this.likeMeterTitle)
      this.likeMeterTitle.textContent = content.likeTitle;
    if (this.likeMeterDescription)
      this.likeMeterDescription.textContent = content.likeDescription;
    if (this.likeIncreaseBtn)
      this.likeIncreaseBtn.innerHTML = `<i class="fas fa-plus"></i>${content.addMore}`;
    if (this.likeDecreaseBtn)
      this.likeDecreaseBtn.innerHTML = `<i class="fas fa-minus"></i>${content.selectLess}`;
  }

  hideLanguageModal() {
    if (this.languageModal) {
      this.languageModal.classList.remove("active");
      // Start initial animations
      this.startInitialAnimations();
    }
  }

  // ===== THEME MANAGEMENT =====
  setTheme(theme) {
    this.state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("birthdayTheme", theme);

    // Update active color option
    this.colorOptions.forEach((option) => {
      option.classList.remove("active");
      if (option.dataset.theme === theme) {
        option.classList.add("active");
      }
    });
  }

  toggleTheme() {
    const themes = ["premium", "elegant", "vibrant", "golden"];
    const currentIndex = themes.indexOf(this.state.theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    this.setTheme(themes[nextIndex]);
  }

  // ===== LIKE METER FUNCTIONS =====
  increaseLike() {
    if (this.state.likePercentage < 100) {
      this.state.likePercentage += 10;
      if (this.state.likePercentage > 100) this.state.likePercentage = 100;
      this.updateLikeMeter();
      this.saveLikePercentage();
    }
  }

  decreaseLike() {
    if (this.state.likePercentage > 0) {
      this.state.likePercentage -= 10;
      if (this.state.likePercentage < 0) this.state.likePercentage = 0;
      this.updateLikeMeter();
      this.saveLikePercentage();
    }
  }

  setLikePercentage(percentage) {
    this.state.likePercentage = percentage;
    this.updateLikeMeter();
    this.saveLikePercentage();
  }

  updateLikeMeter() {
    // Update fill width
    if (this.likeMeterFill) {
      this.likeMeterFill.style.width = `${this.state.likePercentage}%`;
    }

    // Update percentage text
    if (this.likePercentage) {
      this.likePercentage.textContent = `${this.state.likePercentage}%`;
    }

    // Update like message
    this.updateLikeMessage();

    // Trigger special effects if 100%
    if (this.state.likePercentage === 100) {
      this.triggerFullLoveCelebration();
    }

    // Update level buttons
    this.updateLevelButtons();
  }

  updateLikeMessage() {
    if (!this.likeMessage) return;

    const content = this.content[this.state.language];

    if (this.state.likePercentage < 30) {
      this.likeMessage.textContent = content.lowPercentage;
      this.likeMessage.style.color = "#FF6B6B";
    } else if (this.state.likePercentage < 70) {
      this.likeMessage.textContent = content.mediumPercentage;
      this.likeMessage.style.color = "#FFBE0B";
    } else if (this.state.likePercentage < 100) {
      this.likeMessage.textContent = content.highPercentage;
      this.likeMessage.style.color = "#4ECDC4";
    } else {
      this.likeMessage.textContent = content.fullPercentage;
      this.likeMessage.style.color = "#FF6B6B";
      this.likeMessage.style.textShadow = "0 0 10px rgba(255, 107, 107, 0.5)";
    }
  }

  updateLevelButtons() {
    this.levelButtons.forEach((button) => {
      const value = parseInt(button.dataset.value);
      button.classList.remove("active");

      if (this.state.likePercentage >= value) {
        button.classList.add("active");
      }
    });
  }

  saveLikePercentage() {
    localStorage.setItem("birthdayLike", this.state.likePercentage.toString());
  }

  // ===== ANIMATIONS =====
  startAnimation(animationType) {
    // Stop current animation
    if (this.state.currentAnimation) {
      this.stopAnimation(this.state.currentAnimation);
    }

    this.state.currentAnimation = animationType;

    switch (animationType) {
      case "confetti":
        this.startConfetti();
        break;
      case "hearts":
        this.startHearts();
        break;
      case "stars":
        this.startStars();
        break;
      case "fireworks":
        this.startFireworks();
        break;
    }
  }

  stopAnimation(animationType) {
    switch (animationType) {
      case "confetti":
        this.stopConfetti();
        break;
      case "hearts":
        this.stopHearts();
        break;
      case "stars":
        this.stopStars();
        break;
      case "fireworks":
        this.stopFireworks();
        break;
    }

    this.state.currentAnimation = null;
  }

  startInitialAnimations() {
    // Animate balloons
    this.animateBalloons();

    // Start subtle confetti
    this.startSubtleConfetti();

    // Create floating hearts
    this.createFloatingHearts();
  }

  animateBalloons() {
    const balloons = document.querySelectorAll(".balloon");
    balloons.forEach((balloon, index) => {
      const speed = parseFloat(balloon.dataset.speed) || 1;
      const delay = index * 0.5;

      balloon.style.animation = `floatBalloon ${
        15 / speed
      }s infinite ease-in-out ${delay}s`;
    });
  }

  // ===== CONFETTI SYSTEM =====
  startConfetti() {
    this.confettiParticles = [];
    const particleCount = 200;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      this.confettiParticles.push({
        x: Math.random() * this.confettiCanvas.width,
        y: -Math.random() * this.confettiCanvas.height,
        size: Math.random() * 10 + 5,
        speedX: Math.random() * 4 - 2,
        speedY: Math.random() * 3 + 2,
        color: this.getRandomColor(),
        shape: Math.random() > 0.5 ? "circle" : "rect",
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 5 - 2.5,
        opacity: Math.random() * 0.5 + 0.5,
      });
    }

    // Start animation loop
    this.confettiAnimationId = requestAnimationFrame(() =>
      this.animateConfetti()
    );
  }

  startSubtleConfetti() {
    this.confettiParticles = [];
    const particleCount = 50;

    // Create subtle particles
    for (let i = 0; i < particleCount; i++) {
      this.confettiParticles.push({
        x: Math.random() * this.confettiCanvas.width,
        y: -Math.random() * this.confettiCanvas.height,
        size: Math.random() * 5 + 2,
        speedX: Math.random() * 2 - 1,
        speedY: Math.random() * 1 + 0.5,
        color: this.getRandomColor(),
        shape: Math.random() > 0.5 ? "circle" : "rect",
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 2 - 1,
        opacity: Math.random() * 0.3 + 0.2,
      });
    }

    // Start subtle animation
    this.confettiAnimationId = requestAnimationFrame(() =>
      this.animateConfetti()
    );
  }

  animateConfetti() {
    this.confettiCtx.clearRect(
      0,
      0,
      this.confettiCanvas.width,
      this.confettiCanvas.height
    );

    this.confettiParticles.forEach((particle) => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.rotation += particle.rotationSpeed;

      // Apply gravity
      particle.speedY += 0.05;

      // Reset if out of bounds
      if (particle.y > this.confettiCanvas.height) {
        particle.y = -10;
        particle.x = Math.random() * this.confettiCanvas.width;
        particle.speedY = Math.random() * 1 + 0.5;
      }

      // Draw particle
      this.confettiCtx.save();
      this.confettiCtx.translate(particle.x, particle.y);
      this.confettiCtx.rotate((particle.rotation * Math.PI) / 180);
      this.confettiCtx.globalAlpha = particle.opacity;

      this.confettiCtx.fillStyle = particle.color;

      if (particle.shape === "circle") {
        this.confettiCtx.beginPath();
        this.confettiCtx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        this.confettiCtx.fill();
      } else {
        this.confettiCtx.fillRect(
          -particle.size / 2,
          -particle.size / 2,
          particle.size,
          particle.size
        );
      }

      this.confettiCtx.restore();
    });

    this.confettiAnimationId = requestAnimationFrame(() =>
      this.animateConfetti()
    );
  }

  stopConfetti() {
    if (this.confettiAnimationId) {
      cancelAnimationFrame(this.confettiAnimationId);
      this.confettiCtx.clearRect(
        0,
        0,
        this.confettiCanvas.width,
        this.confettiCanvas.height
      );
    }
  }

  // ===== HEARTS ANIMATION =====
  startHearts() {
    // Create initial hearts
    for (let i = 0; i < 30; i++) {
      this.createHeart();
    }

    // Start heart generation interval
    this.heartInterval = setInterval(() => {
      if (this.hearts.length < 50) {
        this.createHeart();
      }
    }, 500);
  }

  createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    // Random properties
    const startX = Math.random() * 100;
    const endX = Math.random() * 200 - 50;

    heart.style.setProperty("--x-start", startX);
    heart.style.setProperty("--x-end", endX);
    heart.style.left = `calc(${Math.random() * 100}% - 10px)`;
    heart.style.fontSize = `${Math.random() * 20 + 15}px`;
    heart.style.color = this.getRandomHeartColor();
    heart.style.animationDelay = `${Math.random() * 5}s`;
    heart.style.animationDuration = `${Math.random() * 5 + 5}s`;

    this.heartsContainer.appendChild(heart);
    this.hearts.push(heart);

    // Remove heart after animation
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
        this.hearts = this.hearts.filter((h) => h !== heart);
      }
    }, 10000);
  }

  createFloatingHearts() {
    // Create initial floating hearts
    for (let i = 0; i < 15; i++) {
      setTimeout(() => this.createHeart(), i * 300);
    }
  }

  stopHearts() {
    if (this.heartInterval) {
      clearInterval(this.heartInterval);
    }

    // Remove all hearts
    this.hearts.forEach((heart) => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    });
    this.hearts = [];
  }

  // ===== FIREWORKS =====
  startFireworks() {
    this.fireworksParticles = [];

    // Create initial fireworks
    for (let i = 0; i < 5; i++) {
      setTimeout(() => this.createFirework(), i * 500);
    }

    // Start fireworks interval
    this.fireworkInterval = setInterval(() => {
      this.createFirework();
    }, 1500);

    // Start animation loop
    this.fireworksAnimationId = requestAnimationFrame(() =>
      this.animateFireworks()
    );
  }

  createFirework() {
    const x = Math.random() * this.fireworksCanvas.width;
    const y = Math.random() * this.fireworksCanvas.height * 0.5;
    const color = this.getRandomColor();
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 2;

      this.fireworksParticles.push({
        x: x,
        y: y,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1,
        color: color,
        life: 100,
        decay: Math.random() * 2 + 1,
      });
    }
  }

  animateFireworks() {
    this.fireworksCtx.clearRect(
      0,
      0,
      this.fireworksCanvas.width,
      this.fireworksCanvas.height
    );

    // Update and draw particles
    this.fireworksParticles = this.fireworksParticles.filter((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.life -= particle.decay;

      // Apply gravity
      particle.speedY += 0.05;

      // Draw particle
      if (particle.life > 0) {
        this.fireworksCtx.globalAlpha = particle.life / 100;
        this.fireworksCtx.fillStyle = particle.color;
        this.fireworksCtx.beginPath();
        this.fireworksCtx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );
        this.fireworksCtx.fill();

        return true;
      }
      return false;
    });

    this.fireworksAnimationId = requestAnimationFrame(() =>
      this.animateFireworks()
    );
  }

  stopFireworks() {
    if (this.fireworkInterval) {
      clearInterval(this.fireworkInterval);
    }

    if (this.fireworksAnimationId) {
      cancelAnimationFrame(this.fireworksAnimationId);
      this.fireworksCtx.clearRect(
        0,
        0,
        this.fireworksCanvas.width,
        this.fireworksCanvas.height
      );
    }
  }

  // ===== STARS ANIMATION =====
  startStars() {
    // Similar to hearts but with stars
    this.stopHearts(); // Clear existing hearts

    for (let i = 0; i < 30; i++) {
      this.createStar();
    }

    this.starInterval = setInterval(() => {
      if (this.hearts.length < 50) {
        this.createStar();
      }
    }, 500);
  }

  createStar() {
    const star = document.createElement("div");
    star.className = "heart"; // Reuse heart class
    star.innerHTML = "⭐";

    // Random properties
    const startX = Math.random() * 100;
    const endX = Math.random() * 200 - 50;

    star.style.setProperty("--x-start", startX);
    star.style.setProperty("--x-end", endX);
    star.style.left = `calc(${Math.random() * 100}% - 10px)`;
    star.style.fontSize = `${Math.random() * 20 + 15}px`;
    star.style.animationDelay = `${Math.random() * 5}s`;
    star.style.animationDuration = `${Math.random() * 5 + 5}s`;

    this.heartsContainer.appendChild(star);
    this.hearts.push(star);

    // Remove star after animation
    setTimeout(() => {
      if (star.parentNode) {
        star.parentNode.removeChild(star);
        this.hearts = this.hearts.filter((s) => s !== star);
      }
    }, 10000);
  }

  stopStars() {
    this.stopHearts(); // Reuse stopHearts logic
  }

  // ===== SPECIAL CELEBRATIONS =====
  startSurprise() {
    // Create surprise effect
    this.startConfetti();
    this.startHearts();

    // Change message
    const surprises = [
      "🎁 Surprise! You're amazing!",
      "✨ Magic happens when you believe!",
      "🌟 You shine brighter than stars!",
      "💖 Special surprises for special people!",
      "🎂 Birthday magic activated!",
    ];

    const surprise = surprises[Math.floor(Math.random() * surprises.length)];
    this.birthdayMessage.textContent = surprise;

    // Add sparkle effect to message
    this.birthdayMessage.style.animation = "none";
    setTimeout(() => {
      this.birthdayMessage.style.animation =
        "colorChange 2s infinite alternate";
    }, 10);

    // Stop after 5 seconds
    setTimeout(() => {
      this.stopConfetti();
      this.stopHearts();
      this.updateContent(); // Restore original message
    }, 5000);
  }

  startCelebration() {
    if (this.state.celebrationActive) return;

    this.state.celebrationActive = true;

    // Start all animations
    this.startConfetti();
    this.startHearts();
    this.startFireworks();

    // Cake animation
    this.animateCake();

    // Update message
    this.birthdayMessage.textContent = "🎉 Celebration Time! Let's Party! 🎊";
    this.birthdayMessage.style.color = "#FFBE0B";
    this.birthdayMessage.style.textShadow = "0 0 10px rgba(255, 190, 11, 0.5)";

    // Play celebration sound (if implemented)
    this.playCelebrationSound();

    // Stop after 10 seconds
    setTimeout(() => {
      this.stopCelebration();
    }, 10000);
  }

  stopCelebration() {
    this.state.celebrationActive = false;

    // Stop all animations
    this.stopConfetti();
    this.stopHearts();
    this.stopFireworks();

    // Restore original message
    this.updateContent();
  }

  triggerFullLoveCelebration() {
    // Special celebration for 100% love
    this.startCelebration();

    // Extra hearts
    for (let i = 0; i < 50; i++) {
      setTimeout(() => this.createHeart(), i * 100);
    }

    // Special message
    this.showNotification("💖 MAXIMUM LOVE ACHIEVED! 💖");

    // Cake party animation
    this.animateCakeParty();
  }

  // ===== CAKE ANIMATIONS =====
  animateCake() {
    const cake = document.querySelector(".premium-cake");
    const candles = document.querySelectorAll(".candle-flame");

    // Bounce animation
    cake.style.animation = "cakeFloat 0.5s ease-in-out infinite";

    // Candle flicker
    candles.forEach((candle) => {
      candle.style.animation = "flameFlicker 0.2s infinite alternate";
    });

    // Stop after 3 seconds
    setTimeout(() => {
      cake.style.animation = "cakeFloat 4s ease-in-out infinite";
      candles.forEach((candle) => {
        candle.style.animation = "flameFlicker 0.5s infinite alternate";
      });
    }, 3000);
  }

  animateCakeParty() {
    const cake = document.querySelector(".premium-cake");
    const decorations = document.querySelectorAll(".decoration");

    // Crazy animation
    cake.style.animation = "cakeFloat 0.3s ease-in-out infinite";

    // Decoration dance
    decorations.forEach((decoration, index) => {
      decoration.style.animation = `float 1s ease-in-out ${
        index * 0.1
      }s infinite alternate`;
    });

    // Stop after 5 seconds
    setTimeout(() => {
      cake.style.animation = "cakeFloat 4s ease-in-out infinite";
      decorations.forEach((decoration) => {
        decoration.style.animation = "";
      });
    }, 5000);
  }

  // ===== WISHES SYSTEM =====
  addWish() {
    const wishText = this.wishInput.value.trim();
    if (!wishText) return;

    const wishElement = document.createElement("div");
    wishElement.className = "wish-item";
    wishElement.innerHTML = `
            <div class="wish-avatar">🎂</div>
            <div class="wish-content">
                <div class="wish-text">${this.escapeHtml(wishText)}</div>
                <div class="wish-time">${this.getCurrentTime()}</div>
            </div>
        `;

    this.wishesList.insertBefore(wishElement, this.wishesList.firstChild);
    this.wishInput.value = "";

    // Animate new wish
    wishElement.style.animation = "slideInRight 0.3s ease";

    // Save wish to localStorage
    this.saveWish(wishText);
  }

  saveWish(wishText) {
    const wishes = JSON.parse(localStorage.getItem("birthdayWishes") || "[]");
    wishes.push({
      text: wishText,
      time: new Date().toISOString(),
    });

    // Keep only last 50 wishes
    if (wishes.length > 50) {
      wishes.shift();
    }

    localStorage.setItem("birthdayWishes", JSON.stringify(wishes));
  }

  loadWishes() {
    const wishes = JSON.parse(localStorage.getItem("birthdayWishes") || "[]");
    this.wishesList.innerHTML = "";

    wishes.reverse().forEach((wish) => {
      const wishElement = document.createElement("div");
      wishElement.className = "wish-item";
      wishElement.innerHTML = `
                <div class="wish-avatar">🎂</div>
                <div class="wish-content">
                    <div class="wish-text">${this.escapeHtml(wish.text)}</div>
                    <div class="wish-time">${this.formatTime(wish.time)}</div>
                </div>
            `;
      this.wishesList.appendChild(wishElement);
    });
  }

  // ===== PHOTO GALLERY =====
  showPhotoGallery() {
    // In a real app, this would open a modal with photo gallery
    alert(
      "🎨 Photo gallery feature would open here in a complete implementation!"
    );

    // For now, show a notification
    this.showNotification("📸 Photo gallery coming soon!");
  }

  // ===== COUNTDOWN TIMER =====
  startCountdown() {
    // Set next birthday (for demo, set to next year)
    const now = new Date();
    const nextBirthday = new Date(
      now.getFullYear() + 1,
      now.getMonth(),
      now.getDate()
    );

    this.updateCountdown(nextBirthday);

    // Update every second
    this.countdownInterval = setInterval(() => {
      this.updateCountdown(nextBirthday);
    }, 1000);
  }

  updateCountdown(targetDate) {
    const now = new Date();
    const timeDiff = targetDate - now;

    if (timeDiff <= 0) {
      // Birthday has arrived!
      this.countdownDays.textContent = "00";
      this.countdownHours.textContent = "00";
      this.countdownMinutes.textContent = "00";
      this.countdownSeconds.textContent = "00";
      clearInterval(this.countdownInterval);
      return;
    }

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

    this.countdownDays.textContent = days.toString().padStart(2, "0");
    this.countdownHours.textContent = hours.toString().padStart(2, "0");
    this.countdownMinutes.textContent = minutes.toString().padStart(2, "0");
    this.countdownSeconds.textContent = seconds.toString().padStart(2, "0");
  }

  // ===== MUSIC PLAYER =====
  toggleMusic() {
    this.state.musicPlaying = !this.state.musicPlaying;

    const musicIcon = this.musicToggle.querySelector("i");
    const playIcon = this.musicPlayBtn.querySelector("i");

    if (this.state.musicPlaying) {
      musicIcon.className = "fas fa-volume-up";
      playIcon.className = "fas fa-pause";
      // In a real app, play audio here
      this.showNotification("🎵 Music started!");
    } else {
      musicIcon.className = "fas fa-volume-mute";
      playIcon.className = "fas fa-play";
      // In a real app, pause audio here
      this.showNotification("🎵 Music paused!");
    }
  }

  playCelebrationSound() {
    // In a real app, play celebration sound
    // For now, just show notification
    this.showNotification("🎵 Celebration music playing!");
  }

  // ===== NOTIFICATION SYSTEM =====
  showNotification(message) {
    const notification = document.createElement("div");
    notification.className = "notification";
    notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-bell"></i>
                <span>${message}</span>
            </div>
        `;

    this.notificationContainer.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = "slideInRight 0.3s ease reverse";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 3000);
  }

  // ===== UTILITY FUNCTIONS =====
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  formatTime(isoString) {
    const date = new Date(isoString);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  }

  getRandomColor() {
    const colors = [
      "#FF6B6B",
      "#4ECDC4",
      "#FFBE0B",
      "#6C63FF",
      "#FF6B9D",
      "#36D1DC",
      "#FF8E8E",
      "#7CE8E0",
      "#FFD95C",
      "#918BFF",
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  getRandomHeartColor() {
    const colors = ["#FF6B6B", "#FF8E8E", "#FF6B9D", "#FF1493", "#FF69B4"];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  handleResize() {
    // Update canvas dimensions
    this.confettiCanvas.width = window.innerWidth;
    this.confettiCanvas.height = window.innerHeight;
    this.fireworksCanvas.width = window.innerWidth;
    this.fireworksCanvas.height = window.innerHeight;
  }

  // ===== INITIALIZE FEATURES =====
  initializeFeatures() {
    // Start countdown
    this.startCountdown();

    // Load saved wishes
    this.loadWishes();

    // Set initial like percentage
    this.updateLikeMeter();

    // Set initial theme
    this.setTheme(this.state.theme);

    // Set initial language
    this.setLanguage(this.state.language);
  }

  // ===== LOAD PREFERENCES =====
  loadPreferences() {
    // Language was already loaded in init
    // Theme was already loaded in init
    // Like percentage was already loaded in init

    // Update UI based on loaded preferences
    this.updateLikeMeter();
    this.updateLevelButtons();
  }
}

// ===== START APPLICATION =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize the premium birthday app
  window.birthdayApp = new PremiumBirthdayApp();

  // Add some initial fun
  setTimeout(() => {
    if (window.birthdayApp) {
      window.birthdayApp.createFloatingHearts();
      window.birthdayApp.startSubtleConfetti();
    }
  }, 1000);

  console.log("✨ Premium Birthday Experience Loaded!");
});
