// ===========================
// INTERACTIVE ELEMENT #1: Random Miami fact button
// ===========================

const facts = [
  "Miami is the only major U.S. city founded by a woman, Julia Tuttle.",
  "Miami Beach has one of the largest collections of Art Deco buildings in the world.",
  "The Metromover in Downtown Miami is completely free to ride.",
  "Miami is often called the 'Magic City' because it grew so fast.",
  "More than half of Miami's residents were born outside the United States."
];

const factButton = document.getElementById("fact-btn");
const factText = document.getElementById("fact-text");

factButton.addEventListener("click", function () {
  const randomNumber = Math.floor(Math.random() * facts.length);
  factText.textContent = facts[randomNumber];
});


// ===========================
// INTERACTIVE ELEMENT #2: Tabs
// ===========================

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Remove "active" from every button and every tab
    tabButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    tabContents.forEach(function (content) {
      content.classList.remove("active");
    });

    // Add "active" to the clicked button and its matching tab
    button.classList.add("active");
    const tabId = button.getAttribute("data-tab");
    document.getElementById(tabId).classList.add("active");
  });
});


// ===========================
// INTERACTIVE ELEMENT #3: Gallery lightbox (click to enlarge)
// ===========================

const galleryImages = document.querySelectorAll(".gallery-img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

galleryImages.forEach(function (image) {
  image.addEventListener("click", function () {
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;
    lightbox.classList.remove("hidden");
  });
});

// Close the lightbox when it is clicked
lightbox.addEventListener("click", function () {
  lightbox.classList.add("hidden");
});
