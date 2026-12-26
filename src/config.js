// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE ONLY. Everything the guests see comes from here.
//  The names, places and dates below are samples.
// ─────────────────────────────────────────────────────────────
const config = {
  groom: { name: 'Aarav', relation: 'Son of', parents: 'Mr. Rajesh Sharma & Mrs. Sunita Sharma' },
  bride: { name: 'Ananya', relation: 'Daughter of', parents: 'Mr. Vikram Mehta & Mrs. Kavita Mehta' },

  wedding: {
    // Date + time with the UTC offset (+05:30 is India). Drives the date, countdown and calendar.
    start: '2027-02-12T19:00:00+05:30',
    end: '2027-02-12T23:30:00+05:30',
    timeZone: 'Asia/Kolkata',
    revealLine: 'Pheras at 10:30 pm · Raj Vilas Palace',
  },

  venue: {
    name: 'Raj Vilas Palace',
    address: 'Amer Road, near Jal Mahal, Jaipur 302002',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Jal+Mahal+Jaipur',
  },

  // Delete any function you don't have, or add more.
  // scene: 'pujan' | 'haldi' | 'mehendi' | 'sangeet' | 'pheras'
  // colors: one or two colours for the dress-code swatch
  functions: [
    { name: 'Mata Pujan', scene: 'pujan', when: 'Wed · 10 Feb · 10:00 am', place: 'Sharma Residence, Malviya Nagar', dress: 'Traditional wear', colors: ['#e2d2a8'] },
    { name: 'Haldi', scene: 'haldi', when: 'Wed · 10 Feb · 3:00 pm', place: 'Garden Lawns, Raj Vilas Palace', dress: 'Wear yellow', colors: ['#f0b91f'] },
    { name: 'Mehendi', scene: 'mehendi', when: 'Thu · 11 Feb · 12:00 noon', place: 'The Courtyard, Raj Vilas Palace', dress: 'Wear green', colors: ['#7a9a5f'] },
    { name: 'Sangeet', scene: 'sangeet', when: 'Thu · 11 Feb · 7:30 pm', place: 'Darbar Hall, Raj Vilas Palace', dress: 'Indo-western, purple & pink', colors: ['#9b5fd0', '#e0509a'] },
    { name: 'Baraat & Pheras', scene: 'pheras', when: 'Fri · 12 Feb · 7:00 pm', place: 'The Mandap, Raj Vilas Palace', dress: 'Festive red & gold', colors: ['#a3152c', '#d6a748'] },
  ],

  // Set to null to hide the reception card.
  reception: {
    date: 'Saturday, 13 February 2027',
    time: '8:00 pm onwards · Dinner & dance',
    place: 'Sheesh Mahal, Raj Vilas Palace',
    dress: 'Black tie & sarees',
  },

  // Put your photos in public/photos and list them here. Portrait works best.
  photos: [
    { src: 'photos/photo1.svg', caption: 'Where it all began' },
    { src: 'photos/photo2.svg', caption: 'A thousand sunsets' },
    { src: 'photos/photo3.svg', caption: 'The day we said yes' },
    { src: 'photos/photo4.svg', caption: 'Forever starts here' },
  ],
  heroPhoto: 1, // which photo (1, 2, 3…) sits softly behind the names

  // mp3: put the file in public/ and write its name, e.g. 'song.mp3'.
  // No mp3? Fill youtube instead and an "Our song" button opens it.
  music: { mp3: '', youtube: '' },

  // WhatsApp number for RSVPs, digits only with country code, e.g. '919876543210'.
  // The RSVP section stays hidden while this is empty.
  rsvp: { whatsapp: '', message: 'We would love to join your wedding celebrations!' },

  // All other wording. Translate here for Telugu, Tenglish, Hindi…
  text: {
    bookTitle: 'Shubh Vivaah',
    bookSubtitle: 'A wedding invitation',
    loading: 'Preparing your invitation',
    tapToOpen: 'Tap the book to open',
    together: 'Together with their families',
    inviteLine: 'request the pleasure of your company at their wedding',
    scroll: 'Scroll',
    saveTheDate: 'Save the date',
    pullToReveal: 'Pull to Reveal',
    dragHint: 'Drag the tassel down',
    seeYou: 'See you on',
    units: ['days', 'hrs', 'min', 'sec'],
    dayArrived: 'The celebrations have begun!',
    addToCalendar: 'Add to calendar',
    festivitiesKicker: 'Join us for the',
    festivities: 'Wedding Festivities',
    dressCode: 'Dress code',
    storyKicker: 'A few moments',
    story: 'Our Story',
    receptionKicker: 'You are invited to the',
    reception: 'Grand Reception',
    locationKicker: 'Location',
    location: 'How to Reach',
    tapMap: 'Tap to open in Maps',
    directions: 'Get directions',
    copyAddress: 'Copy address',
    copied: 'Address copied',
    rsvpKicker: 'Kindly respond',
    rsvp: 'Will You Join Us?',
    rsvpButton: 'Reply on WhatsApp',
    closing: "We can't wait to celebrate with you",
    families: 'With love, the Sharma & Mehta families',
    ourSong: 'Our song',
  },
}

export default config
