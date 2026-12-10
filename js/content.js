/* ------------------------------------------------------------------
   Selected work: cards on the home page + case-study pages.
   All four projects come from the I AM Marketing case-study decks.
   Add a project: copy one object and give it a unique slug.

   cover:    card + case-study cover, 1600×1200 (4:3)
   results:  [number, label]. results[0] is the line shown on the home-page card.
   steps:    [title, description] for "The work".
   gallery:  rows of images. Images in one row are shown at the same height,
             so mix freely: [src, width, height, caption].
   note:     source / scope footnote shown under the results.
------------------------------------------------------------------- */
(() => {
  const W = s => `assets/work/${s}/`;

  window.IAM_PROJECTS = [
    {
      slug: "jan-suraaj",
      name: "Jan Suraaj",
      category: "Political campaign",
      period: "2025 · 7 months",
      place: "Bihar",
      services: ["Meta", "Google and YouTube", "Programmatic", "WhatsApp automation", "Influencers"],
      cover: W("jan-suraaj") + "cover.webp",
      summary: "Positioning and a 30,000-strong volunteer network, built in seven months of Hindi-first digital campaigning across Bihar.",
      briefLabel: "The objective",
      brief: "Build sustained digital visibility across Bihar, and a large-scale volunteer network.",
      work: "Four programmes ran side by side, each feeding the next: ads found people, WhatsApp kept the conversation going, and volunteers were given a reason to stay active.",
      steps: [
        ["Digital Yoddha", "A gamified WhatsApp volunteer programme: recruitment ads, onboarding in chat, daily tasks with points, and four levels with training and leaderboards. 30K+ volunteers joined."],
        ["WhatsApp automation", "Branching chat journeys, audience segments and broadcast follow-ups. 39 broadcasts in 30 days sent 70.6K messages at a 72.49% read rate."],
        ["Influencer awareness and registration", "Influencers, beneficiaries and leadership explained the card, then dedicated Meta and Google campaigns drove 7 lakh+ registrations."],
        ["Digital media ads", "Always-on, Hindi-first media on Meta, Google, YouTube and programmatic, with engager and lookalike audiences."]
      ],
      gallery: [
        [[W("jan-suraaj") + "meta-placements.webp", 1600, 494, "Meta placements: feed, stories, video and explore"]],
        [[W("jan-suraaj") + "recruitment-ad.webp", 238, 405, "Digital Yoddha recruitment ad"],
         [W("jan-suraaj") + "clarification-video.webp", 282, 532, "Clarification video"],
         [W("jan-suraaj") + "beneficiary-testimonial.webp", 285, 530, "Beneficiary testimonial"],
         [W("jan-suraaj") + "apply-now.webp", 302, 545, "Apply Now static"]],
        [[W("jan-suraaj") + "yoddha-landing.webp", 1600, 776, "Digital Yoddha landing page"]],
        [[W("jan-suraaj") + "whatsapp-flow.webp", 1388, 678, "Automated WhatsApp onboarding flow"],
         [W("jan-suraaj") + "website-analytics.webp", 1413, 618, "Website: 172K active users, 185K sessions"]],
        [[W("jan-suraaj") + "broadcasts.webp", 996, 289, "Broadcasts: 70.6K messages, 72.49% read"]]
      ],
      results: [["30K+", "volunteers in the community"], ["7L+", "card registrations"], ["25L", "unique WhatsApp conversations"], ["2B+", "campaign reach"], ["22Cr+", "video views"], ["4.9L", "leads generated"]],
      outcome: "Seven months across Meta, Google, programmatic and WhatsApp, built for reach, conversations and participation.",
      note: "Headline figures are portfolio-reported totals with different scopes and are not added together. 7L+ comes from the dedicated card registration campaigns."
    },
    {
      slug: "casagrand",
      name: "Casagrand",
      category: "Real estate",
      period: "2 years",
      place: "Chennai",
      services: ["Lead generation", "NRI campaigns", "CRM automation on Wati"],
      cover: W("casagrand") + "cover.webp",
      summary: "5,789 high-intent leads at ₹1,780 each, across domestic and NRI launches that beat the in-house team.",
      briefLabel: "The challenge",
      brief: "As a real estate developer in Chennai, Casagrand had to reach the right buyers with specific messaging, while balancing lead quality, acquisition cost and sales conversion across domestic and NRI markets.",
      work: "We ran the full process for two years, from the first ad to automated follow-up.",
      steps: [
        ["Creative as targeting", "Separate ads for metro access, entry price, schools and amenities, so each buyer saw the reason that mattered to them."],
        ["Dedicated NRI campaigns", "Their own creative and messaging for buyers abroad, such as the Selenia villas launch."],
        ["CRM automation on Wati", "Every qualified lead that showed interest was followed up automatically with messages and notifications."]
      ],
      gallery: [
        [[W("casagrand") + "firstcity.webp", 544, 769, "Domestic: Firstcity, price and location-led"],
         [W("casagrand") + "metro-villa-plots.webp", 331, 488, "Metro villa plots"],
         [W("casagrand") + "nri-selenia-ad.webp", 430, 613, "NRI campaign: Selenia villas"]],
        [[W("casagrand") + "nri-selenia.webp", 869, 613, "NRI campaign: Selenia villas, feed placements"]]
      ],
      results: [["5,789", "high-intent leads"], ["₹1,780", "cost per lead"], ["₹20Cr+", "managed spend over two years"], ["₹89L", "peak single-day ad budget"]],
      outcome: "29% of leads were passed to sales by pre-sales, and launches outperformed the in-house team.",
      note: "Portfolio-reported figures over two years."
    },
    {
      slug: "coverfox",
      name: "Coverfox",
      category: "SEO · Insurance",
      period: "Oct 2024 – Oct 2026",
      place: "Car, bike and health insurance",
      services: ["On-page SEO", "Topical authority", "Technical SEO"],
      cover: W("coverfox") + "cover.webp",
      summary: "Organic traffic more than doubled across car, bike and health insurance in two years.",
      briefLabel: "The challenge",
      brief: "In October 2024 only 3,321 keywords ranked in Google’s top 20. Traffic leaned on a few head pages, topical authority was weak, and health had the widest keyword footprint but the lowest traffic.",
      work: "Two parts, run in parallel across all three categories for two years.",
      steps: [
        ["On-page optimisation", "200+ page titles, metas and H1–H3s reworked so existing category pages rank for how people actually search."],
        ["Topical authority", "Six topic clusters under every category (brands and models, coverage types, add-ons, claims, renewals and comparisons), each linked back to its parent page."],
        ["Technical fixes", "10,000+ pages audited and their technical issues fixed."]
      ],
      gallery: [
        [[W("coverfox") + "traffic-chart.webp", 1600, 720, "Organic traffic by category, Oct 2024 vs Oct 2026"]],
        [[W("coverfox") + "keywords-chart.webp", 1600, 720, "Keywords in Google’s top 20, Oct 2024 vs Oct 2026"]]
      ],
      results: [["+109%", "organic traffic, 33,551 to 70,138"], ["2.3x", "top-20 keywords, 3,321 to 7,630"], ["+157%", "bike insurance traffic"], ["10,000+", "pages audited and fixed"]],
      outcome: "Health shows the payoff of on-page work: keywords grew 20%, yet traffic rose 59% as existing pages ranked higher.",
      note: "October 2024 vs October 2026. Traffic is organic visits per category; keywords rank in Google’s top 20. Sources: Google Analytics, SEMrush."
    },
    {
      slug: "quiclo",
      name: "Quiclo",
      category: "App growth",
      period: "",
      place: "Premium laundry app",
      services: ["Creator-led UGC", "Facebook and Instagram ads"],
      cover: W("quiclo") + "cover.webp",
      summary: "90% lower cost per install for a premium laundry app, with creator-led UGC built for every placement.",
      briefLabel: "The objective",
      brief: "Scale installs for a premium laundry app, and make sure they turn into registrations, first orders and repeat use.",
      work: "One UGC idea, cut for every place people would see it.",
      steps: [
        ["Creator-led UGC", "Real people showing the service and why it’s convenient."],
        ["Built for every placement", "Each video adapted for Feed, Stories, Reels and Explore."],
        ["Offer-led messaging", "Easy booking, 48-hour delivery and a first-order discount."]
      ],
      gallery: [
        [[W("quiclo") + "instagram-feed.webp", 262, 510, "Instagram feed"],
         [W("quiclo") + "instagram-stories.webp", 262, 510, "Instagram stories"],
         [W("quiclo") + "instagram-explore.webp", 262, 510, "Instagram explore"],
         [W("quiclo") + "facebook-feed.webp", 262, 510, "Facebook feed"]]
      ],
      results: [["90%", "lower cost per install and registration"]],
      outcome: "UGC and placement-based ads drove the drop in cost and improved conversions.",
      note: "90% reduction is a portfolio-reported figure."
    }
  ];
})();
