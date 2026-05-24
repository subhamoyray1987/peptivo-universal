// Sticky Header on Scroll

window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// HAMBURGER TOGGLE
const hamburger = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");

if (hamburger && navMenu) {

  navMenu.addEventListener("show.bs.collapse", function () {
    hamburger.classList.add("active");
  });

  navMenu.addEventListener("hide.bs.collapse", function () {
    hamburger.classList.remove("active");
  });

}


// SCROLLSPY (HERO EXCLUDED)

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });

});

// Existing Play Button (keep this)

document.getElementById("openVideoBtn")?.addEventListener("click", function () {
  const videoURL = "https://d34xic2nofw0vx.cloudfront.net/assets/images/-21cc-41d4-90b6-d445726f552d.mp4";
  window.open(videoURL, "_blank");
});



// BEFORE AFTER SLIDER

const slider = document.getElementById("imageSlider");
const afterImage = document.querySelector(".after-img");
const sliderLine = document.getElementById("sliderLine");

if (slider && afterImage && sliderLine) {
  slider.addEventListener("input", function () {
    const value = this.value;

    // Reveal using clip-path
    // afterImage.style.clipPath = `inset(0 ${100 - value}% 0 0)`;

    afterImage.style.clipPath = `inset(0 0 0 ${value}%)`;

    // Move center divider
    sliderLine.style.left = value + "%";
  });
}

// WEIGHT CALCULATOR

const weightSlider = document.getElementById("weightSlider");
const weightInput = document.getElementById("weightInput");
const lossValue = document.getElementById("lossValue");

function calculateLoss(weight) {
  const estimatedLoss = Math.round(weight * 0.2);
  if (lossValue) {
    lossValue.textContent = estimatedLoss + " lbs";
  }
}

if (weightSlider && weightInput) {

  weightSlider.addEventListener("input", function () {
    weightInput.value = this.value;
    calculateLoss(parseInt(this.value));
  });

  weightInput.addEventListener("input", function () {
    let weight = parseInt(this.value) || 0;
    weightSlider.value = weight;
    calculateLoss(weight);
  });

  // Initial calculation
  calculateLoss(parseInt(weightSlider.value));
}

// EQUAL HEIGHT FOR HOW CARDS IN HOW IT WORKS SECTION.
function equalizeHowCards() {
  const cards = document.querySelectorAll(".how-card");

  if (!cards.length) return;

  let maxHeight = 0;

  // Reset height first
  cards.forEach(card => {
    card.style.height = "auto";
  });

  // Find tallest
  cards.forEach(card => {
    if (card.offsetHeight > maxHeight) {
      maxHeight = card.offsetHeight;
    }
  });

  // Apply tallest height
  cards.forEach(card => {
    card.style.height = maxHeight + "px";
  });
}

// Run on load
window.addEventListener("load", equalizeHowCards);

// Run on resize
window.addEventListener("resize", equalizeHowCards);



// PRODUCT SPOTLIGHT SLIDER

(function () {

  var $slider    = $('.product-slider');
  var $current   = $('.pspot-current');
  var $total     = $('.pspot-total');
  var $bar       = $('.pspot-progress-bar');
  var $section   = $('.products-section');

  // Count slides and set total
  var totalSlides = $slider.children('.pspot-slide').length;
  $total.text(String(totalSlides).padStart(2, '0'));

  // Update counter + progress bar + background tint
  function updateSpotlight(slick, currentIndex) {
    var slideNum = currentIndex + 1;
    $current.text(String(slideNum).padStart(2, '0'));

    // Progress bar width
    var pct = (slideNum / totalSlides) * 100;
    $bar.css('width', pct + '%');

    // Background color tint from data-color attribute
    var $activeSlide = $(slick.$slides[currentIndex]);
    var color = $activeSlide.data('color') || '#25618b';
    $section.css('--pspot-accent', color);
  }

  $slider.slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    centerMode: false,
    arrows: true,
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3200,
    speed: 650,
    pauseOnHover: true,
    pauseOnFocus: false,
    adaptiveHeight: false,
    prevArrow: '<button type="button" class="slick-prev custom-arrow"><span>→</span></button>',
    nextArrow: '<button type="button" class="slick-next custom-arrow"><span>→</span></button>',
    responsive: [
      { breakpoint: 99999, settings: { slidesToShow: 1 } }
    ]
  });

  // Init on load
  $slider.on('init', function (event, slick) {
    updateSpotlight(slick, 0);
  });

  // On every slide change
  $slider.on('afterChange', function (event, slick, currentSlide) {
    updateSpotlight(slick, currentSlide);
  });

  // Re-trigger init manually since slick fires init before listener in some cases
  var slickObj = $slider[0] ? $slider[0].slick : null;
  if (slickObj) {
    updateSpotlight(slickObj, slickObj.currentSlide || 0);
  } else {
    // Fallback: run after slick ready
    setTimeout(function () {
      var s = $slider.slick('getSlick');
      if (s) updateSpotlight(s, s.currentSlide || 0);
    }, 100);
  }

})();


// DOCTOR CLINIC PANEL — interactive thumbnail switcher

(function () {

  var AUTOPLAY_DELAY = 4000;
  var autoplayTimer  = null;
  var currentIndex   = 0;

  var thumbs     = document.querySelectorAll('.dcp-thumb');
  var portrait   = document.getElementById('dcpPortrait');
  var specTag    = document.getElementById('dcpSpecTag');
  var specText   = document.getElementById('dcpSpecText');
  var expBadge   = document.getElementById('dcpExpBadge');
  var expYrs     = document.getElementById('dcpExpYrs');
  var nameEl     = document.getElementById('dcpName');
  var titleEl    = document.getElementById('dcpTitle');
  var quoteEl    = document.getElementById('dcpQuote');
  var credsEl    = document.getElementById('dcpCreds');
  var featured   = document.querySelector('.dcp-featured');

  if (!thumbs.length || !portrait) return;

  function switchDoctor(index, animate) {
    if (index === currentIndex && animate === false) return;
    currentIndex = index;

    var thumb = thumbs[index];
    var img   = thumb.getAttribute('data-img');
    var name  = thumb.getAttribute('data-name');
    var title = thumb.getAttribute('data-title');
    var spec  = thumb.getAttribute('data-spec');
    var exp   = thumb.getAttribute('data-exp');
    var quote = thumb.getAttribute('data-quote');
    var creds = JSON.parse(thumb.getAttribute('data-creds') || '[]');

    // Highlight active thumb
    thumbs.forEach(function (t) { t.classList.remove('active'); });
    thumb.classList.add('active');

    if (!animate) {
      // No transition on first load
      updateContent(img, name, title, spec, exp, quote, creds);
      return;
    }

    // Fade-out transition
    featured.classList.add('is-transitioning');

    setTimeout(function () {
      updateContent(img, name, title, spec, exp, quote, creds);
      // Small delay before fade-in
      setTimeout(function () {
        featured.classList.remove('is-transitioning');
      }, 80);
    }, 300);
  }

  function updateContent(img, name, title, spec, exp, quote, creds) {
    portrait.src     = img;
    portrait.alt     = name;
    specText.textContent = spec;
    expYrs.textContent   = exp;
    nameEl.textContent   = name;
    titleEl.textContent  = title;
    quoteEl.textContent  = '"' + quote + '"';

    // Rebuild cred pills
    var icons = ['bi-mortarboard-fill', 'bi-hospital-fill', 'bi-people-fill'];
    credsEl.innerHTML = '';
    creds.forEach(function (cred, i) {
      var span = document.createElement('span');
      span.innerHTML = '<i class="bi ' + (icons[i] || 'bi-check-circle-fill') + '"></i> ' + cred;
      credsEl.appendChild(span);
    });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(function () {
      var next = (currentIndex + 1) % thumbs.length;
      switchDoctor(next, true);
    }, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  // Click handlers
  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () {
      stopAutoplay();
      switchDoctor(i, true);
      startAutoplay(); // restart timer after manual click
    });
  });

  // Pause autoplay on hover over featured panel
  if (featured) {
    featured.addEventListener('mouseenter', stopAutoplay);
    featured.addEventListener('mouseleave', startAutoplay);
  }

  // Init — no animation on first load
  switchDoctor(0, false);
  startAutoplay();

})();


// BENEFITS SLIDER
$('.benefits-slider').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 3000,
  speed: 800,

  prevArrow: '<button type="button" class="slick-prev custom-arrow"><span>→</span></button>',
  nextArrow: '<button type="button" class="slick-next custom-arrow"><span>→</span></button>',

  responsive: [
    {
      breakpoint: 992,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 768,
      settings: { slidesToShow: 1 }
    }
  ]
});



// FAQ ACCORDION

document.querySelectorAll(".faq-item").forEach(item => {
  item.addEventListener("click", function () {

    document.querySelectorAll(".faq-item").forEach(el => {
      if (el !== item) el.classList.remove("active");
    });

    item.classList.toggle("active");
  });
});


// SCIENCE SECTION SCOREBOARD COUNTER

function animateCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const suffix = counter.getAttribute("data-suffix") || "";
    let current = 0;

    const increment = target / 60; // smoothness

    function updateCounter() {
      current += increment;

      if (current < target) {
        counter.textContent = Math.ceil(current) + suffix;
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + suffix;
      }
    }

    updateCounter();
  });
}

// SCIENCE SECTION REPEATABLE SCOREBOARD COUNTER

function animateCounters(section) {
  const counters = section.querySelectorAll(".counter");

  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const suffix = counter.getAttribute("data-suffix") || "";

    counter.textContent = "0" + suffix;

    let current = 0;
    const duration = 1200; // total animation time (ms)
    const frameRate = 16;
    const totalFrames = duration / frameRate;
    const increment = target / totalFrames;

    function updateCounter() {
      current += increment;

      if (current < target) {
        counter.textContent = Math.ceil(current) + suffix;
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

const scienceSection = document.querySelector("#science");

if (scienceSection) {

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

      if (entry.isIntersecting) {
        animateCounters(entry.target);
      } else {
        // Reset when out of view so it can replay
        const counters = entry.target.querySelectorAll(".counter");
        counters.forEach(counter => {
          const suffix = counter.getAttribute("data-suffix") || "";
          counter.textContent = "0" + suffix;
        });
      }

    });
  }, {
    threshold: 0.5   // triggers when 50% visible
  });

  observer.observe(scienceSection);
}