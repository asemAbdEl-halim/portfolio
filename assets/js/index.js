// ================= color themes ================
var html = document.querySelector("html"); // color themes
var buttonThemes = document.querySelector("nav .nav-links button"); // color themes
buttonThemes.addEventListener("click", function () {
  if (html.classList.contains("dark")) {
    html.classList.add("light");
    html.classList.remove("dark");
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
  }
});

// ================= Navs && Tabs ================
var buttons = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    var filter = e.target.getAttribute("data-filter");
    for (let j = 0; j < items.length; j++) {
      var category = items[j].getAttribute("data-category");
      if (filter == "all" || filter == category) {
        items[j].style.display = "block";
      } else {
        items[j].style.display = "none";
      }
    }
  });
}

// ================= Slider ================
var carousel = document.getElementById("testimonials-carousel");
var cards = document.getElementsByClassName("testimonial-card");
var prevBtn = document.getElementById("prev-testimonial");
var nextBtn = document.getElementById("next-testimonial");
var dots = document.getElementsByClassName("carousel-indicator");

var currentIndex = 0;

function updateSlider() {
  var cardWidth = cards[0].offsetWidth;
  var moveAmount = currentIndex * cardWidth;

  carousel.style.transform = "translateX(" + moveAmount + "px)";

  for (var i = 0; i < dots.length; i++) {
    if (i == currentIndex) {
      dots[i].style.backgroundColor = "#6366f1";
      dots[i].style.transform = "scale(1.2)";
    } else {
      dots[i].style.backgroundColor = "#94a3b8";
      dots[i].style.transform = "scale(1)";
    }
  }
}

nextBtn.addEventListener("click", function () {
  // Check arrive end card
  if (currentIndex < cards.length - 1) {
    currentIndex = currentIndex + 1;
  } else {
    currentIndex = 0;
  }
  updateSlider();
});

prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex = currentIndex - 1;
  } else {
    currentIndex = cards.length - 1;
  }
  updateSlider();
});

for (var i = 0; i < dots.length; i++) {
  dots[i].addEventListener(
    "click",
    (function (index) {
      return function () {
        currentIndex = index;
        updateSlider();
      };
    })(i)
  );
}

// ================= validation ================
var sendMsg = document.getElementById("sendMsg");
var inputName = document.getElementById("full-name");
var inputEmail = document.getElementById("email");
var inputProjectDetails = document.getElementById("project-details");
inputName.addEventListener("input", validationName);
inputEmail.addEventListener("input", validationEmail);
inputProjectDetails.addEventListener("input", validationNotes);
sendMsg.addEventListener("click", function () {
  if (validationName() && validationEmail() && validationNotes()) {
    sucsess();
  } else {
    fail();
  }
});
function fail() {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Please Input Your Data",
    footer: '<a href="#">Why do I have this issue?</a>',
  });
}
function sucsess() {
  Swal.fire({
    title: "تم إرسال رسالتك بنجاح!",
    icon: "success",
    draggable: true,
  });
}
function validationName() {
  var regex = /^[A-Za-z][A-Za-z0-9 _-]{2,50}$/g;
  var text = inputName.value;
  var msgName = document.getElementById("msgName");
  if (regex.test(text)) {
    msgName.classList.add("hidden");
    return true;
  } else {
    msgName.classList.remove("hidden");
    return false;
  }
}
function validationEmail() {
  var regex = /^\w{1,}@\w{1,}\.[A-Za-z]{2,10}$/;
  var text = inputEmail.value;
  var msgEmail = document.getElementById("msgEmail");
  if (regex.test(text)) {
    msgEmail.classList.add("hidden");
    return true;
  } else {
    msgEmail.classList.remove("hidden");
    return false;
  }
}
function validationNotes() {
  var regex = /^\w{2,100}$/;
  var text = inputProjectDetails.value;
  var detailsMsg = document.getElementById("detailsMsg");
  if (regex.test(text)) {
    detailsMsg.classList.add("hidden");
    return true;
  } else {
    detailsMsg.classList.remove("hidden");
    return false;
  }
}

// =========== Scroll to Top Button ============
var scrollBtn = document.getElementById("scroll-to-top");
document.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
    scrollBtn.classList.add("opacity-100", "visible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
    scrollBtn.classList.remove("opacity-100", "visible");
  }
});
scrollBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
// =========== Settings Toggle Button ============
var toggleBtn = document.getElementById("settings-toggle");
var sideBar = document.getElementById("settings-sidebar");
var closeBtn = document.getElementById("close-settings");
toggleBtn.addEventListener("click", function (e) {
  sideBar.classList.remove("translate-x-full");
  sideBar.classList.add("translate-x-0");
  sideBar.classList.add("opacity-100");
  sideBar.setAttribute("aria-hidden", "false");
});
closeBtn.addEventListener("click", function () {
  sideBar.classList.remove("translate-x-0");
  sideBar.classList.add("translate-x-full");
  sideBar.setAttribute("aria-hidden", "true");
});

var buttons = document.querySelectorAll(".color-btn");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].style.backgroundColor = buttons[i].getAttribute("data-color");
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    // remove active
    for (let j = 0; j < buttons.length; j++) {
      buttons[j].classList.remove("active");
    }

    buttons[i].classList.add("active");
    document.documentElement.style.cssText +=
      "--color-primary:" + buttons[i].getAttribute("data-color") + ";";
    localStorage.setItem("themeColor", buttons[i].getAttribute("data-color"));
  });
}

let savedColor = localStorage.getItem("themeColor");
if (savedColor !== null) {
  document.documentElement.style.cssText +=
    "--color-primary:" + savedColor + ";";

  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute("data-color") === savedColor) {
      buttons[i].classList.add("active");
    }
  }
}
// ======== reset the color
var resetBtn = document.getElementById("reset-settings");
resetBtn.addEventListener("click", function () {
  setColor();
  sideBar.classList.remove("translate-x-0");
  sideBar.classList.add("translate-x-full");
  sideBar.setAttribute("aria-hidden", "true");
});
function setColor() {
  for (let j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove("active");
  }
  document.documentElement.style.cssText =
    "--color-primary: var(--color-blue-500);";
  localStorage.removeItem("themeColor");
}
// ======== Set Font
var fontsBtn = document.querySelectorAll(".font-option");
for (let i = 0; i < fontsBtn.length; i++) {
  fontsBtn[i].addEventListener("click", function () {
    // remove active
    for (let j = 0; j < fontsBtn.length; j++) {
      fontsBtn[j].classList.remove("active");
    }
    fontsBtn[i].classList.add("active");
    let fontName = fontsBtn[i].getAttribute("data-font");
    document.body.classList.remove(
      "font-alexandria",
      "font-tajawal",
      "font-cairo"
    );
    document.body.classList.add("font-" + fontName);
    localStorage.setItem("themeFont", fontName);
  });
}
var savedFont = localStorage.getItem("themeFont");
if (savedFont !== null) {
  document.body.classList.remove(
    "font-alexandria",
    "font-tajawal",
    "font-cairo"
  );
  document.body.classList.add("font-" + savedFont);
  for (let i = 0; i < fontsBtn.length; i++) {
    if (fontsBtn[i].getAttribute("data-font") === savedFont) {
      fontsBtn[i].classList.add("active");
    }
  }
}
