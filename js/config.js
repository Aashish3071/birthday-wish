// ============================================================
//  ✏️  EDIT THIS FILE TO PERSONALISE THE CARD
// ============================================================
window.CARD_CONFIG = {
  // Her name (shown big on the card)
  name: "Bhawna",

  // Who the card is from
  from: "With love, from all of us",

  // Short line shown on the opening envelope
  envelopeText: "Someone special has a surprise for you…",

  // The message, one paragraph per line. It types itself out.
  message: [
    "Happy Birthday! 🎂",
    "Today is all about you — your laugh that lights up every room, your kindness, and the way you make everyone around you feel at home.",
    "May this year bring you endless smiles, wild adventures, cozy evenings and every dream you've been quietly holding on to.",
    "Thank you for being you. Have the most magical day! ✨",
  ],

  // Photos for the carousel. Put your images in the /photos folder
  // (jpg / png / webp all work) and list them here with a caption.
  photos: [
    { src: "photos/photo1.svg", caption: "That smile ☺️" },
    { src: "photos/photo2.svg", caption: "Best memories" },
    { src: "photos/photo3.svg", caption: "Adventures together" },
    { src: "photos/photo4.svg", caption: "Sunshine in human form" },
    { src: "photos/photo5.svg", caption: "Always glowing" },
    { src: "photos/photo6.svg", caption: "Here's to many more!" },
  ],

  // Seconds each photo stays before the carousel moves on
  slideSeconds: 3.5,

  // Song, played through YouTube's embedded player: the video id
  // is the part after "watch?v=" in the link.
  youtubeId: "", // using the mp3 below instead
  youtubeStartSeconds: 0, // start the song partway in, if you like

  // Alternatively, drop an mp3 into /music, set youtubeId to "" and
  // put the mp3 path here. If neither works, a soft music-box
  // "Happy Birthday" melody plays so the card is never silent.
  song: "music/song.mp3",
};
