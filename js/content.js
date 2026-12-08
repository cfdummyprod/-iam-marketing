/* ------------------------------------------------------------------
   Selected work: cards on the home page + case-study pages.
   Add a project: copy one object and give it a unique slug.
   cover:  card + case-study cover, 1600×1200 (4:3)
   images: case-study gallery, [wide 1600×800, portrait 1200×1500, portrait 1200×1500]
   results[0] is the one-line result shown on the home-page card.

   NOTE: Jan Suraaj uses real numbers (surjithkumar.live). The other five
   projects are SAMPLE copy: replace them with real clients before launch.
------------------------------------------------------------------- */
(() => {
  const P = "assets/placeholders/";
  const gallery = [P + "gallery-wide.svg", P + "gallery-portrait-1.svg", P + "gallery-portrait-2.svg"];

  window.IAM_PROJECTS = [
    {
      slug: "jan-suraaj",
      name: "Jan Suraaj",
      category: "Political campaign",
      services: ["Paid Social", "Video", "WhatsApp", "Lead generation"],
      year: "2025",
      cover: P + "work-jan-suraaj.svg",
      images: gallery,
      summary: "A seven-month digital campaign across Bihar that reached more than two billion impressions.",
      brief: "Take a new political movement to voters across Bihar during a seven-month election campaign, and turn attention into conversations and volunteers.",
      work: "Always-on video and paid social built for reach, with lead generation and WhatsApp conversations to turn viewers into supporters the ground team could follow up.",
      results: [["2B+", "campaign reach"], ["22Cr+", "video views"], ["4.9L", "leads generated"], ["25L", "WhatsApp conversations"]]
    },
    {
      slug: "northwind-coffee",
      name: "Northwind Coffee",
      category: "Branding",
      services: ["Brand Strategy", "Identity", "Packaging"],
      year: "2026",
      cover: P + "work-northwind-coffee.svg",
      images: gallery,
      summary: "A neighbourhood roaster rebuilt as a national shelf-stopper.",
      brief: "Northwind had loyal locals but looked like every other kraft-paper coffee brand on the shelf. They needed to stand out at three metres and still feel handmade up close.",
      work: "We kept the craft story and gave it a loud, graphic voice: a bold stamp mark, one hero colour per roast and copy that talks like the barista, not the brochure.",
      results: [["+212%", "retail sell-through"], ["38", "new stockists"], ["4.6M", "organic reach"]]
    },
    {
      slug: "pulse-fitness",
      name: "Pulse Fitness",
      category: "Performance",
      services: ["Paid Social", "Funnels", "CRO"],
      year: "2026",
      cover: P + "work-pulse-fitness.svg",
      images: gallery,
      summary: "Always-on paid social that filled 14 studios in one quarter.",
      brief: "Membership growth had stalled and cost per lead had doubled in a year. Every studio was running its own ads with its own message.",
      work: "One creative system, local audiences and a test-and-learn engine shipping 40 ad variations a week, with landing pages rebuilt for speed.",
      results: [["4.8x", "return on ad spend"], ["-46%", "cost per lead"], ["9,400", "new members"]]
    },
    {
      slug: "atlas-finance",
      name: "Atlas Finance",
      category: "Web",
      services: ["UX", "Web Design", "Development"],
      year: "2025",
      cover: P + "work-atlas-finance.svg",
      images: gallery,
      summary: "Making a fintech app feel as calm as a savings account should.",
      brief: "A powerful product hidden behind a website full of jargon. Visitors left before they understood what Atlas actually did.",
      work: "Plain-language messaging, an interactive savings calculator and a design system built on whitespace and confidence.",
      results: [["+71%", "sign-up conversion"], ["2.1s", "faster load time"], ["-33%", "bounce rate"]]
    },
    {
      slug: "maison-lune",
      name: "Maison Lune",
      category: "Social",
      services: ["Content", "Social", "Creators"],
      year: "2025",
      cover: P + "work-maison-lune.svg",
      images: gallery,
      summary: "A skincare launch that sold out its first drop in 72 hours.",
      brief: "Launch a premium skincare line into the most crowded category on Instagram, with no existing audience.",
      work: "A six-week teaser story told through texture, sound and creator partnerships, ending in a waitlist-only drop.",
      results: [["72h", "to sell out"], ["120K", "waitlist sign-ups"], ["31%", "engagement rate"]]
    },
    {
      slug: "kiln-and-co",
      name: "Kiln & Co.",
      category: "Branding",
      services: ["Naming", "Identity", "Retail"],
      year: "2025",
      cover: P + "work-kiln-and-co.svg",
      images: gallery,
      summary: "A ceramics studio turned lifestyle brand, from name to shopfront.",
      brief: "Two founders, one kiln and a plan to open a flagship store under a name nobody could pronounce.",
      work: "A new name, a warm modular identity built from glaze drips, and a retail space that doubles as a workshop.",
      results: [["3", "stores opened"], ["+180%", "online revenue"], ["#1", "local press pick"]]
    }
  ];
})();
