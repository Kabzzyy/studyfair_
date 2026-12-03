/* Study Flair settings. Keep it next to index.html. */
window.SF_CONFIG = {
  price: 100,                    // price of one term pass
  currency: "KES",
  payTo: "0757364644",           // the M-PESA number learners send the money to
  whatsapp: "254757364644",      // WhatsApp number for payment proof, in international format with no + or spaces

  // The key that checks codes. Already set up for you. Do not change it, or every code stops working.
  publicKey: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAETxZwpwgg/9+6XAjm4+hH4EFLTEuHY3wRO+TyEYAH16+GXqvf1lkrfu/bdQnzDkxsgP6klKnz9UnEDxDMmOFjkw==",

  // true  = the entry screen has a "Continue with the free version" button.
  // false = nobody gets in without a valid pass.
  allowFree: true,

  // What the free version allows, in total, on one device. 0 = locked.
  free: {
    notes: 1,          // notes sets that can be generated
    cards: 1,          // flashcard decks
    quiz: 2,           // practice rounds
    quizQuestions: 5,  // questions per free round (a pass allows up to 20)
    ask: 5,            // tutor messages
    exam: 0,           // mock exams (0 = term pass only)
    subjects: 1        // saved subjects
  },

  // ---- Owner login (inside the app: tap the pay screen's "Owner login" link) ----
  // Term dates for pass codes. Replace the 2027 placeholders with the official calendar and add next year's before it is needed.
  // A code lasts until the end of the term plus graceDays.
  graceDays: 7,
  terms: [
    { label: "Term 1 2027", end: "2027-04-02" },
    { label: "Term 2 2027", end: "2027-08-06" },
    { label: "Term 3 2027", end: "2027-10-29" }
  ],

  // Your locked owner key. It is encrypted with your owner password. The "Change password" button in the owner panel
  // downloads a new copy of this file; upload it over this one. Don't edit this line by hand.
  vault: {"s":"Aeuqo3WEyqFAYRhHEpWsSQ==","i":"ONMfBPuMb5g2QBV/","c":"cTcdM86xNS5yjqS+K/FcBGeyTZGt19pPQTLOEye21AVnFK/CY9JlAuGy0Llq3c9TvBNbRzRYCaEDwB6QbX5p3cF2aZoWgPTzCyc/ogDRKd4akGGBcSP/trcnjoVRR8lRItmuL1GVIoDVCPRCT9jd0W928AqciABTTuOf6undztqiXt7d0FzWT5E02ShMzZvzWJ1tQOxFDFy+wA=="}
};
