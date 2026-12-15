/* ------------------------------------------------------------------
   Site settings. Everything a non-developer may need to change.
   Empty strings ("") switch the matching feature off cleanly:
   nothing on the site will look clickable but do nothing.
------------------------------------------------------------------- */
window.IAM_CONFIG = {
  email: "contact@iammarketing.in",

  // TODO: WhatsApp number with country code, digits only, e.g. "919876543210".
  // While empty, WhatsApp buttons are hidden (the mobile bar shows "Email us" instead).
  whatsapp: "",
  whatsappMessage: "Hi I am Marketing, I'd like to talk about a project.",

  // Google Apps Script web app that saves each enquiry as a row in the leads Google Sheet.
  // Setup steps are at the top of integrations/google-sheets.gs. Ends in /exec.
  sheetsEndpoint: "https://script.google.com/macros/s/AKfycbwfcmGpc1Wm3qPg_KtTzW1Mp_kcorB-8dfNyuxXwdIhwzkOfZdC9MLHVrdTVh4guBnn2A/exec",

  showreel: {
    // TODO: YouTube, Vimeo or .mp4 URL. While empty, the showreel block is not shown.
    video: "",
    poster: "assets/placeholders/showreel-poster.svg"
  },

  // Only profiles with a real URL are shown. Leave a value "" to hide that icon.
  socials: {
    instagram: "https://www.instagram.com/iam_marketing_/",
    facebook: "https://www.facebook.com/share/1FcDeiw8Qu/?mibextid=wwXIfr",
    x: "https://x.com/IAM_Marketing_",
    linkedin: "https://www.linkedin.com/company/iammarketing-01/",
    youtube: "https://www.youtube.com/@I_AM_Marketing"
  }
};
