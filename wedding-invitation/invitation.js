// Update these details for your invitation before building the container image.
const invitation = {
  names: "Partner One & Partner Two",
  date: "Your wedding date",
  venue: "Your venue name",
  address: "City, Country",
  rsvpEmail: ""
};

document.title = `${invitation.names} | Wedding Invitation`;
document.getElementById("invitation-title").textContent = invitation.names;
document.getElementById("wedding-date").textContent = invitation.date;
document.getElementById("venue-name").textContent = invitation.venue;
document.getElementById("venue-address").textContent = invitation.address;

if (invitation.rsvpEmail) {
  const rsvpLink = document.getElementById("rsvp-link");
  rsvpLink.href = `mailto:${encodeURIComponent(invitation.rsvpEmail)}`;
  rsvpLink.hidden = false;
}
