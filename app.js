const SAFAR_YATRI_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxzypOHAsU0QL8j9hFBatAU6TRgYWTB30k2vGnOlyLPJniTDXFggGgGlNF8Dn1ZRh_ZOA/exec";

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

// Tour Category Filter Tabs
const filterTabs = document.querySelectorAll(".tour-tab");
const tourCards = document.querySelectorAll(".tour-card");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => {
      t.classList.remove("bg-teal", "text-white", "shadow-md");
      t.classList.add("bg-cream-card", "text-navy", "border", "border-navy/15");
    });
    tab.classList.add("bg-teal", "text-white", "shadow-md");
    tab.classList.remove("bg-cream-card", "text-navy", "border", "border-navy/15");

    const filter = tab.getAttribute("data-filter");
    tourCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// Interactive Community Trip Poll
const pollVotes = [42, 58, 36, 29];
const pollNames = [
  "Mount Abu Hill Retreat",
  "Jaipur Heritage Forts",
  "Pushkar & Ajmer Temple Tour",
  "Shimla Adventure Trip"
];
let hasVoted = false;

function updatePollUI() {
  const total = pollVotes.reduce((sum, v) => sum + v, 0);
  pollVotes.forEach((count, i) => {
    const pct = total === 0 ? 0 : Math.round((count / total) * 100);
    const pctEl = document.getElementById(`poll-pct-${i}`);
    const barEl = document.getElementById(`poll-bar-${i}`);
    const countEl = document.getElementById(`poll-count-${i}`);
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (countEl) countEl.textContent = `${count} votes`;
  });
}

window.castVote = function (index) {
  const feedback = document.getElementById("pollFeedback");
  const feedbackText = document.getElementById("pollFeedbackText");
  if (hasVoted) {
    if (feedbackText) {
      feedbackText.textContent =
        "You have already voted in this session. Thank you for helping shape our next trip!";
    }
    if (feedback) feedback.classList.remove("hidden");
    return;
  }
  pollVotes[index]++;
  hasVoted = true;
  updatePollUI();
  if (feedbackText) {
    feedbackText.textContent = `Vote recorded for "${pollNames[index]}"! Live results updated.`;
  }
  if (feedback) feedback.classList.remove("hidden");
};

updatePollUI();

// Booking Inquiry Form Submission -> Google Sheets
const bookingForm = document.getElementById("bookingForm");
const bookingSuccess = document.getElementById("bookingSuccess");

if (bookingForm) {
  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const inputs = bookingForm.querySelectorAll("input, select, textarea");
    const submitBtn = bookingForm.querySelector('button[type="submit"]');

    const payload = {
      name: (inputs[0]?.value || "").trim(),
      phone: (inputs[1]?.value || "").trim(),
      tourType: (inputs[2]?.value || "").trim(),
      packageType: (inputs[3]?.value || "").trim(),
      message: "Pickup Locality: " + (inputs[4]?.value || "").trim()
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting...";
    }

    try {
      await fetch(SAFAR_YATRI_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      bookingForm.reset();
      if (bookingSuccess) {
        bookingSuccess.classList.remove("hidden");
        bookingSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } catch (err) {
      alert("Submission mein dikkat aayi. Kripya dobara try karein.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<i class="fa-solid fa-paper-plane"></i> Submit Booking Inquiry';
      }
    }
  });
}