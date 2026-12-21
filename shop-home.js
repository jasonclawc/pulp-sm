// Preserve links and bookmarks from when the Mail Club occupied the homepage.
const mailClubAnchors = ['#membership', '#archive', '#inside', '#questions', '#collage'];

if (mailClubAnchors.includes(window.location.hash)) {
  const mailClub = new URL('mail-club.html', window.location.href);
  mailClub.search = window.location.search;
  mailClub.hash = window.location.hash;
  window.location.replace(mailClub.href);
}
