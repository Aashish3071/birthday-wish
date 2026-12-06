// ============================================================
//  ✏️  EDIT THIS FILE TO PERSONALISE THE CARD
// ============================================================
window.CARD_CONFIG = {
  // Her name (shown big on the card)
  name: "Bhawna",

  // Who the card is from
  from: "With all my love, Abhishek",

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
    { src: "photos/01.jpg", caption: "My favourite mood is any moment with you ❤️" },
    { src: "photos/02.jpg", caption: "Same table, same smile, a new reason to adore you every time" },
    { src: "photos/03.jpg", caption: "You glow brighter than every light in this city" },
    { src: "photos/04.jpg", caption: "Some people find home in places, I found mine in you" },
    { src: "photos/05.jpg", caption: "Cafés change, but you'll always be my favourite company" },
    { src: "photos/06.jpg", caption: "Even the ordinary rides feel magical with you beside me" },
    { src: "photos/07.jpg", caption: "That smile could brighten a thousand dull days" },
    { src: "photos/08.jpg", caption: "Little dates, big memories" },
    { src: "photos/09.jpg", caption: "Every walk with you turns into a little adventure" },
    { src: "photos/10.jpg", caption: "Laughing with you is my favourite thing to do" },
    { src: "photos/11.jpg", caption: "Even in the dimmest light, you shine the most" },
    { src: "photos/12.jpg", caption: "Golden hour has nothing on your glow ✨" },
    { src: "photos/13.jpg", caption: "Side by side, that's where I always want to be" },
    { src: "photos/14.jpg", caption: "Silly selfies, priceless moments" },
    { src: "photos/15.jpg", caption: "You are my every day, not just my special day" },
    { src: "photos/16.jpg", caption: "Here's to a lifetime of memories together, Bhawna 🎂" },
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
