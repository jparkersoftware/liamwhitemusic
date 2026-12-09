/* =====================================================================
   SITE CONTENT — this is the only file Liam normally needs to edit.
   Add gigs, videos and reviews here; the pages update themselves.
   Past gigs disappear automatically the day after they happen.
   ===================================================================== */

window.SITE = {
  email: "liamwhitemusic@hotmail.com",
  phone: "07469 930412",
  phoneIntl: "+447469930412",
  // Paste a Formspree (https://formspree.io) form URL here to receive
  // enquiries straight to your inbox. Left empty, the form opens the
  // visitor's email app with everything filled in instead.
  formEndpoint: "",
  store: "https://liam-white-music.sumup.link/",
  albumLink: "https://liam-white-music.sumup.link/product/coming-home-to-you-liam-white-c-d",
  social: {
    facebook: "https://www.facebook.com/liamwhitemusicuk/",
    instagram: "https://www.instagram.com/liam_white_music/",
    youtube: "https://www.youtube.com/watch?v=Rnyz9EGGw3E",
    x: "https://twitter.com/liamwhite_music"
  }
};

/* ---------------------------------------------------------------------
   GIGS — date as YYYY-MM-DD. Optional: title, time, tickets (URL), price,
   featured: true (gets the big spotlight on the home page while upcoming).
   type is one of: band, buble, diamond, piano, quiz, private
   --------------------------------------------------------------------- */
window.GIGS = [
  { date: "2026-11-20", title: "Piano Set", venue: "The Red Lion", town: "Milford on Sea", type: "piano" },
  { date: "2026-11-21", title: "Christmas Lights Switch-On", venue: "Romsey Town Centre", town: "Romsey", type: "private" },
  { date: "2026-11-21", title: "Bublé & Diamond Show", venue: "The Lighthouse", town: "Milford on Sea", type: "diamond" },
  { date: "2026-11-24", time: "8pm", title: "Monthly Music Quiz", venue: "The Pilgrim Inn", town: "Marchwood", type: "quiz" },
  { date: "2026-11-25", time: "7.30pm", title: "Monthly Music Quiz", venue: "The Bear of Burton", town: "Christchurch", type: "quiz" },
  { date: "2026-11-27", title: "Bublé Show", venue: "The Oaks", town: "Highcliffe", type: "buble" },
  { date: "2026-11-28", time: "5pm", title: "Christmas Lights Switch-On", venue: "Lyndhurst High Street", town: "Lyndhurst", type: "private" },
  { date: "2026-11-28", time: "8–10pm", title: "Three-Piece Band", venue: "The Fox & Hounds", town: "Lyndhurst", type: "band" },
  { date: "2026-11-29", time: "1–3pm", title: "Sunday Piano Session", venue: "Colin Nash Restaurant", town: "Christchurch", type: "piano" },

  { date: "2026-12-03", title: "Christmas Piano Session", venue: "The Bear of Burton", town: "Christchurch", type: "piano" },
  { date: "2026-12-04", time: "8pm", title: "Liam & Tony's Christmas Spectacular", venue: "Hanger Farm Arts Centre", town: "Totton", type: "diamond", price: "£16",
    tickets: "https://hangerfarm.ticketsolve.com/ticketbooth/shows/1173603063/events/428704138/seats?zone=Cabaret", featured: true },
  { date: "2026-12-05", venue: "British Legion Club", town: "Blackfield", type: "private" },
  { date: "2026-12-11", title: "Bublé & Diamond Show", venue: "Pebble Beach", town: "Barton on Sea", type: "diamond" },
  { date: "2026-12-12", venue: "Exbury Club", town: "Exbury", type: "private" },
  { date: "2026-12-13", venue: "New Milton Hub", town: "New Milton", type: "buble" },
  { date: "2026-12-16", title: "Bublé & Diamond Show", venue: "Woodmancote", town: "Emsworth", type: "diamond" },
  { date: "2026-12-17", venue: "Jehangirs", town: "Southampton", type: "private" },
  { date: "2026-12-18", title: "Bublé at Christmas", venue: "Colin Nash Restaurant", town: "Christchurch", type: "buble" },
  { date: "2026-12-19", title: "Christmas Jive", venue: "Richer Moves Jive Club, Romsey Town Hall", town: "Romsey", type: "band" },
  { date: "2026-12-20", venue: "Botley Market Hall", town: "Botley", type: "buble" },
  { date: "2026-12-21", time: "8pm", title: "Christmas Quiz Night", venue: "The Fox & Hounds", town: "Lyndhurst", type: "quiz" },
  { date: "2026-12-22", time: "8pm", title: "Christmas Quiz Night", venue: "The Pilgrim Inn", town: "Marchwood", type: "quiz" },
  { date: "2026-12-23", time: "7.30pm", title: "Christmas Quiz Night", venue: "The Bear of Burton", town: "Christchurch", type: "quiz" },
  { date: "2026-12-24", time: "12–3pm", title: "Christmas Eve Lunch · Five-Piece Band", venue: "The Concorde Club", town: "Eastleigh", type: "band" },
  { date: "2026-12-24", time: "8–10pm", title: "Christmas Eve · Four-Piece Band", venue: "The Fox & Hounds", town: "Lyndhurst", type: "band" },
  { date: "2026-12-30", venue: "Regginas", town: "Botley", type: "buble" },
  { date: "2026-12-31", title: "New Year's Eve", venue: "Chilworth Manor Hotel", town: "Southampton", type: "band" }
];

/* ---------------------------------------------------------------------
   VIDEOS — YouTube IDs (the bit after watch?v= in the link)
   --------------------------------------------------------------------- */
window.VIDEOS = [
  { id: "Rnyz9EGGw3E", title: "Show Reel 2026", tag: "Bublé · Swing · Soul & Motown" },
  { id: "3ukt3QHnK5I", title: "The Little Big Band", tag: "Seven-piece boogie woogie party band" },
  { id: "bIDxXIh6SHg", title: "L.O.V.E.", tag: "Live with the Little Big Band" },
  { id: "fOfyfOO6Ir4", title: "When I Need You", tag: "Live, 2023" },
  { id: "1kl89uUL-n8", title: "To Love Somebody", tag: "Cover" },
  { id: "8vnw7qcftFE", title: "Carnival", tag: "Original, 2020" }
];

/* ---------------------------------------------------------------------
   REVIEWS — paste real quotes word-for-word from the old site or from
   emails/Facebook. The section stays hidden until at least one is added.
   Example:
   { quote: "Paste the review here…", name: "Sarah & Tom", event: "Wedding, Rhinefield House" },
   --------------------------------------------------------------------- */
window.TESTIMONIALS = [
];
