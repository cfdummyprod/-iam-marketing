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

  // TODO (optional): a form service URL that accepts JSON POSTs (Formspree, Getform, Basin…).
  // While empty, the contact form opens the visitor's email app with their message filled in.
  formEndpoint: "",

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
