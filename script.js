// GLOBAL SCRIPT START
function updateLiveDateTime() {
  const dateTimeEl = document.getElementById("live-datetime");
  if (!dateTimeEl) return;

  const now = new Date();
  dateTimeEl.textContent = now.toLocaleString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

document.addEventListener("DOMContentLoaded", function () {
  updateLiveDateTime();
  setInterval(updateLiveDateTime, 1000);

  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");
    });
  }
});

// QUIZ LOGIC START

const quizForm = document.getElementById("plant-quiz-form");
  const quizResult = document.getElementById("quiz-result");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const light = document.getElementById("quiz-light").value;
      const care = document.getElementById("quiz-care").value;
      const pet = document.getElementById("quiz-pet").value;

      let matchTitle = "Parlor Palm";
      let matchNote = "Great for beginners, gentle on pets, and adaptable to indoor light.";

      if (pet === "yes" && light === "bright") {
        matchTitle = "Calathea Orbifolia";
        matchNote = "Pet-safe with patterned leaves; enjoys bright indirect light and steady moisture.";
      } else if (pet === "yes" && care === "easy") {
        matchTitle = "Spider Plant";
        matchNote = "Pet-friendly, forgiving if you miss a watering, and easy to grow anywhere.";
      } else if (pet === "no" && light === "bright") {
        matchTitle = "Monstera Deliciosa";
        matchNote = "Bold fenestrated leaves that thrive in bright indirect light. (Toxic to pets if chewed.)";
      } else if (pet === "no" && light === "low") {
        matchTitle = "ZZ Plant";
        matchNote = "Handles low light and sparse watering effortlessly. Keep away from pets.";
      }

      quizResult.innerHTML =
        "<strong>Recommended Match: " +
        matchTitle +
        "</strong> — " +
        matchNote;
    });
  }
// Future Phase 2 code will be added here
// QUIZ LOGIC END

// PRODUCT INTERACTION START

const sizeSelect = document.getElementById("plant-size");
  const addonCheckboxes = document.querySelectorAll(".addon-checkbox");
  const totalPriceEl = document.getElementById("product-total-price");
  const addToCartBtn = document.getElementById("add-to-cart-btn");
  const cartFeedback = document.getElementById("cart-feedback");

  function calculateMonsteraTotal() {
    if (!sizeSelect || !totalPriceEl) return 0;
    let total = Number(sizeSelect.value);
    addonCheckboxes.forEach(function (box) {
      if (box.checked) {
        total += Number(box.value);
      }
    });
    totalPriceEl.textContent = total;
    return total;
  }

  if (sizeSelect) {
    sizeSelect.addEventListener("change", calculateMonsteraTotal);
    addonCheckboxes.forEach(function (box) {
      box.addEventListener("change", calculateMonsteraTotal);
    });
  }

  if (addToCartBtn && cartFeedback && sizeSelect) {
    addToCartBtn.addEventListener("click", function () {
      const total = calculateMonsteraTotal();
      const selectedOption = sizeSelect.options[sizeSelect.selectedIndex];
      const sizeLabel = selectedOption.getAttribute("data-label");

      const selectedAddons = [];
      addonCheckboxes.forEach(function (box) {
        if (box.checked) {
          selectedAddons.push(box.getAttribute("data-name"));
        }
      });

      const addonText =
        selectedAddons.length > 0 ? " + " + selectedAddons.join(", ") : "";

      cartFeedback.classList.remove("hidden");
      cartFeedback.innerHTML =
        "<strong>Added to cart:</strong> Monstera Deliciosa (" +
        sizeLabel +
        addonText +
        ") — <strong>$" +
        total +
        ".00</strong>";
    });
  }

  const tipForm = document.getElementById("parent-tip-form");
  const tipsList = document.getElementById("parent-tips-list");

  if (tipForm && tipsList) {
    tipForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const authorInput = document.getElementById("tip-author");
      const textInput = document.getElementById("tip-text");
      const photoInput = document.getElementById("tip-photo");

      let imgSrc = "https://placehold.co/400x240/2f5d46/ffffff?text=New+Plant+Photo";
      if (photoInput && photoInput.files && photoInput.files[0]) {
        imgSrc = URL.createObjectURL(photoInput.files[0]);
      }

      const card = document.createElement("article");
      card.className = "bg-white border border-forest/15 rounded-xl p-4 space-y-3";
      card.innerHTML =
        '<img src="' +
        imgSrc +
        '" alt="Customer shared plant" class="w-full h-36 object-cover rounded-lg" />' +
        '<div><h3 class="font-semibold text-sm text-forest-dark">' +
        authorInput.value +
        '</h3><p class="text-xs text-ink/75 mt-1">"' +
        textInput.value +
        '"</p></div>';

      tipsList.prepend(card);
      tipForm.reset();
    });
  }
// Future Phase 3 code will be added here
// PRODUCT INTERACTION END

// CONTACT & CHAT LOGIC START


const contactForm = document.getElementById("contact-form");
  const contactModal = document.getElementById("contact-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalSummary = document.getElementById("modal-summary");

  if (contactForm && contactModal) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const senderName = document.getElementById("contact-name").value;
      const topic = document.getElementById("contact-subject").value;

      if (modalSummary) {
        modalSummary.textContent =
          "Thank you, " +
          senderName +
          "! We received your message regarding '" +
          topic +
          "' and will reply to your email soon.";
      }

      contactModal.classList.remove("hidden");
      contactForm.reset();
    });
  }

  if (closeModalBtn && contactModal) {
    closeModalBtn.addEventListener("click", function () {
      contactModal.classList.add("hidden");
    });
  }

  const chatForm = document.getElementById("specialist-chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (chatForm && chatInput && chatMessages) {
    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const userText = chatInput.value.trim();
      if (!userText) return;

      const userBubble = document.createElement("div");
      userBubble.className = "bg-forest text-white rounded-lg p-3 max-w-[85%] ml-auto";
      userBubble.textContent = userText;
      chatMessages.appendChild(userBubble);

      const lower = userText.toLowerCase();
      let reply = "Great question! Keep your plant in bright indirect light and check soil moisture before watering.";

      if (lower.includes("water") || lower.includes("yellow")) {
        reply = "Yellow leaves often mean overwatering. Let the top 2 inches of soil dry out before watering again.";
      } else if (lower.includes("pet") || lower.includes("cat") || lower.includes("dog")) {
        reply = "For pet-friendly homes, try Spider Plants, Calatheas, or Parlor Palms—they are non-toxic!";
      } else if (lower.includes("light") || lower.includes("sun")) {
        reply = "Most tropical houseplants love bright, filtered sunlight near an east or south-facing window.";
      }

      setTimeout(function () {
        const botBubble = document.createElement("div");
        botBubble.className = "bg-sage text-forest-dark rounded-lg p-3 max-w-[85%]";
        botBubble.innerHTML =
          '<span class="block text-xs font-bold mb-0.5">Hana (Plant Specialist)</span>' + reply;
        chatMessages.appendChild(botBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 400);

      chatInput.value = "";
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  }
// Future Phase 5 code will be added here
// CONTACT & CHAT LOGIC END
// GLOBAL SCRIPT END