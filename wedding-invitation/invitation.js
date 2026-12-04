// Update invitation details before publishing.
const invitation = {
  groomName: "Manoj",
  brideName: "Alekhya",
  date: "21st DEC 2026",
  countdownDate: "2026-12-21T00:00:00",
  venue: "5th Lane, Cloughpet",
  address: "East Kammapalem, Ongole, Andhra Pradesh 523001",
  mapUrl: "",
  teaserVideo: "wedding-teaser.mp4?v=clean-teaser-2026-12-04",
  groomParents: ["Mudda Sumalatha", "Mudda Farncis"],
  brideParents: ["Jadi Suvarna", "Jadi Nagaraju"],
  specialInviters: ["Gutti Balaji", "Gutti Sujatha"]
};

const invitationTitle = `${invitation.groomName} weds ${invitation.brideName}`;
document.title = `Mudda’s Wedding Invitation | ${invitationTitle}`;
document.getElementById("cover-groom-name").textContent = invitation.groomName;
document.getElementById("cover-bride-name").textContent = invitation.brideName;
document.getElementById("cover-couple").textContent = invitationTitle;
document.getElementById("wedding-date").textContent = invitation.date;
document.getElementById("venue-name").textContent = invitation.venue;
document.getElementById("venue-address").textContent = invitation.address;
document.getElementById("map-venue-label").textContent = invitation.venue;
document.getElementById("groom-parents").textContent = invitation.groomParents.join("\n");
document.getElementById("bride-parents").textContent = invitation.brideParents.join("\n");
document.getElementById("special-inviters").textContent = invitation.specialInviters.join("\n");

const mapLink = document.getElementById("map-link");
const mapPreview = document.getElementById("map-preview");
const fullAddress = `${invitation.venue}, ${invitation.address}`;
const mapQuery = encodeURIComponent(fullAddress);
const mapDestination = invitation.mapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
mapLink.href = mapDestination;
mapPreview.href = mapDestination;
mapPreview.setAttribute("aria-label", `Open directions to ${invitation.venue} in Maps`);

const copyAddressButton = document.getElementById("copy-address");
const copyStatus = document.getElementById("copy-status");
copyAddressButton.addEventListener("click", async () => {
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    copyStatus.textContent = "Copy is unavailable here. Please select the address above.";
    return;
  }

  try {
    await navigator.clipboard.writeText(fullAddress);
    copyStatus.textContent = "Address copied.";
  } catch (error) {
    console.error("Could not copy the wedding address.", error);
    copyStatus.textContent = "Unable to copy. Please select the address above.";
  }
});

if (invitation.teaserVideo) {
  const teaserVideo = document.getElementById("teaser-video");
  teaserVideo.src = invitation.teaserVideo;
  teaserVideo.hidden = false;
  document.getElementById("teaser-placeholder").hidden = true;
}

const countdownTarget = new Date(invitation.countdownDate).getTime();
const countdownFields = {
  days: document.getElementById("countdown-days"),
  hours: document.getElementById("countdown-hours"),
  minutes: document.getElementById("countdown-minutes"),
  seconds: document.getElementById("countdown-seconds")
};
const countdownMessage = document.getElementById("countdown-message");
const countdownGrid = document.getElementById("countdown-grid");

function updateCountdown() {
  const remaining = Math.max(0, countdownTarget - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);
  countdownFields.days.textContent = String(Math.floor(totalSeconds / 86400));
  countdownFields.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
  countdownFields.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  countdownFields.seconds.textContent = String(totalSeconds % 60).padStart(2, "0");

  if (remaining === 0) {
    countdownMessage.textContent = "Today is our special day!";
  }
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const openInvitationButton = document.getElementById("open-invitation");
const coverStep = document.getElementById("cover-step");
const invitationContent = document.getElementById("invitation-content");
const revealDateButton = document.getElementById("reveal-date-button");
const weddingDate = document.getElementById("wedding-date");
let cardOpened = false;
let weddingDateRevealed = false;

function revealInvitation() {
  if (cardOpened) {
    return;
  }

  cardOpened = true;
  invitationContent.hidden = false;
  coverStep.hidden = true;
  openInvitationButton.setAttribute("aria-expanded", "true");
  document.getElementById("couple-step").scrollIntoView({ behavior: "smooth", block: "start" });
}

function revealWeddingDate() {
  if (weddingDateRevealed) {
    return;
  }

  weddingDateRevealed = true;
  revealDateButton.disabled = true;
  revealDateButton.textContent = "Date revealed";
  revealDateButton.setAttribute("aria-expanded", "true");
  weddingDate.hidden = false;
  countdownGrid.hidden = false;
  countdownMessage.hidden = false;
}

revealDateButton.addEventListener("click", revealWeddingDate);

openInvitationButton.addEventListener("click", () => {
  revealInvitation();
});
