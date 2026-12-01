// Update these details and add the teaser video before publishing.
const invitation = {
  groomName: "Manoj",
  brideName: "Alekhya",
  date: "21st DEC 2026",
  venue: "5th Lane, Cloughpet",
  address: "East Kammapalem, Ongole, Andhra Pradesh 523001",
  mapUrl: "",
  teaserVideo: "",
  groomParents: "",
  brideParents: ""
};

const invitationTitle = `${invitation.groomName} weds ${invitation.brideName}`;
document.title = `${invitationTitle} | Wedding Invitation`;
document.getElementById("cover-title").textContent = invitationTitle;
document.getElementById("cover-date").textContent = invitation.date;
document.getElementById("venue-name").textContent = invitation.venue;
document.getElementById("venue-address").textContent = invitation.address;
document.getElementById("groom-parents").textContent = invitation.groomParents || "Parent names to be added";
document.getElementById("bride-parents").textContent = invitation.brideParents || "Parent names to be added";

const mapLink = document.getElementById("map-link");
const mapQuery = encodeURIComponent(`${invitation.venue}, ${invitation.address}`);
mapLink.href = invitation.mapUrl || `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

if (invitation.teaserVideo) {
  const teaserVideo = document.getElementById("teaser-video");
  teaserVideo.src = invitation.teaserVideo;
  teaserVideo.hidden = false;
  document.getElementById("teaser-placeholder").hidden = true;
}

const openingStage = document.getElementById("opening-stage");
const coupleScene = document.getElementById("couple-scene");
const openInvitationButton = document.getElementById("open-invitation");
let cardOpened = false;

openInvitationButton.addEventListener("click", () => {
  if (!cardOpened) {
    cardOpened = true;
    openingStage.classList.add("is-open");
    coupleScene.setAttribute("aria-label", "Manoj and Alekhya standing together.");
    openInvitationButton.setAttribute("aria-expanded", "true");
    openInvitationButton.textContent = "Continue to wedding teaser";
    return;
  }

  showStep(1);
});

function showStep(stepIndex) {
  const steps = document.querySelectorAll(".invitation-step");
  const nextStep = steps[stepIndex];
  if (!nextStep) {
    return;
  }

  steps.forEach((step, index) => {
    step.hidden = index !== stepIndex;
  });

  const heading = nextStep.querySelector("h1, h2");
  if (heading) {
    heading.focus();
  }
}

document.querySelectorAll("[data-show-step]").forEach((button) => {
  button.addEventListener("click", () => {
    showStep(Number(button.dataset.showStep));
  });
});
