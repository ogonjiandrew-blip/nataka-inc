import type { ServicePage } from "./services";

/**
 * Pages built from the 26 Oct 2026 keyword map (seo/KEYWORD-MAP-2026-10-26.md): the two phrases Kenya searches
 * for most that the site had no page for. "marketing agencies in Kenya" (100-1K/mo) and "SEO services Kenya"
 * (100-1K/mo). Each page says its phrase in the title and H1, publishes a range, and promises no ranking or result.
 */
export const searchServicePages: ServicePage[] = [
  {
    slug: "marketing-agency-kenya",
    relatedServices: ["digital-marketing-nairobi", "social-media-marketing-kenya", "seo-services-kenya", "brand-promotion-kenya", "video-production-nairobi", "influencer-marketing-kenya"],
    metaTitle: "Marketing Agency in Kenya: Nataka Inc, Nairobi | Digital, Social, SEO & Video",
    metaDescription:
      "Looking for marketing agencies in Kenya? Nataka Inc is a Nairobi marketing agency for companies across Kenya: digital marketing, social media, SEO, brand films and paid campaigns. Published packages from KES 150K a month.",
    label: "Marketing Agency",
    headline: "Marketing Agency",
    headlineAccent: "in Kenya.",
    heroImage: "/stills/nataka-on-set/nataka-inc-camera-crew-content-shoot.jpg",
    heroSummary:
      "One Nairobi team for digital marketing, social media, SEO, brand films and paid campaigns. Published package ranges, a written scope before work starts, and enquiries routed to your sales team.",
    packageName: "Social Content Engine",
    work: ["maxus", "sarit"],
    intro:
      "Nataka Inc is a marketing agency in Nairobi, Kenya, working with companies across the country. Most searches for marketing agencies in Kenya end on a list of names with no way to compare them. This page does the comparison for you: what a marketing agency should actually do, what Nataka does, what it costs, and the questions to ask any agency you shortlist, including us.",
    audience: [
      { title: "Companies hiring their first agency", description: "You have a product or service that sells, and you need marketing handled properly without building an in-house team. We scope the work around your buyer and your budget." },
      { title: "Marketing managers adding capacity", description: "Production, campaign management or SEO alongside the work your team already owns, with clear responsibilities and approval points." },
      { title: "Brands comparing agencies in Kenya", description: "Use the checklist on this page with every agency you talk to. If another agency fits better, that is the right outcome." },
    ],
    deliverables: [
      { title: "Digital Marketing", description: "Campaign strategy, paid campaigns on Meta and Google, landing pages and the enquiry journey to WhatsApp or your sales team. Media spend is identified separately from our fee." },
      { title: "Social Media Marketing", description: "Monthly shoot days, 8-20 short videos, captions, a content calendar and a performance review. Published at KES 150K-700K a month depending on scope." },
      { title: "SEO & AI Search", description: "Keyword research from real Kenya search data, service pages built for the phrases buyers type, technical fixes and schema so Google and AI assistants can read your site. Rankings are not guaranteed by anyone." },
      { title: "Brand Films & Video", description: "Brand films, commercials, corporate video and music videos, shot by our own crew. Our published films are on this site to inspect before you talk to us." },
      { title: "Influencer & Creator Campaigns", description: "Creator selection, briefs, usage rights and measurement, scoped only when creators actually suit the objective." },
      { title: "Brand Strategy", description: "Positioning, messaging and identity so every ad, post and film says the same thing." },
    ],
    whyUs: [
      "Our work is public: watch the films and campaigns on this site before you book a call.",
      "Published package ranges, so you can budget before the first conversation.",
      "A written scope with deliverables, responsibilities and approval points before any work starts.",
      "We separate attention from business results in reporting. Views are views; enquiries and sales need their own evidence.",
    ],
    process: [
      { step: "01", title: "Brief", description: "Tell us your company, buyer, the problem, start date and budget for agency services." },
      { step: "02", title: "Scope", description: "A written proposal: deliverables, timeline, responsibilities, costs and what counts as success." },
      { step: "03", title: "Produce & Launch", description: "Content, campaigns and pages built and launched under the agreed responsibilities." },
      { step: "04", title: "Review", description: "A monthly record of activity, enquiries and lead quality, used to decide the next improvement." },
    ],
    faqs: [
      { question: "How do I choose between marketing agencies in Kenya?", answer: "Compare them on the same brief. Ask each agency what it has actually produced, who will do your work, how it will measure progress and what is excluded from the quote. Prefer agencies that show complete work and publish ranges. Our full selection guide is linked below.", link: { href: "/blog/how-to-choose-digital-marketing-agency-kenya", label: "Read the agency selection guide" } },
      { question: "How much does a marketing agency cost in Kenya?", answer: "At Nataka, monthly social content runs KES 150K-700K, launch campaigns KES 500K-2M+, brand films KES 300K-1.5M+. Those are published ranges, not a market average. Advertising spend is a separate budget line from the agency fee.", link: { href: "/work-with-us#packages", label: "See all packages and ranges" } },
      { question: "Do you work with companies outside Nairobi?", answer: "Yes. We are based in Westlands, Nairobi and work with companies across Kenya. Shoot locations and travel are scoped in the proposal." },
      { question: "What is the difference between a marketing agency and a digital marketing agency?", answer: "A marketing agency covers the full scope: strategy, brand, film, content, campaigns and distribution. A digital marketing agency focuses on online channels. Nataka does both; the scope depends on the problem you are hiring for." },
      { question: "Can you guarantee leads, sales or rankings?", answer: "No agency honestly can. We agree the objective, deliverables and measurement before launch, report what the data supports and use it to decide what to improve next." },
      { question: "What do you need to send a proposal?", answer: "Your company and website, who buys from you, the marketing problem, the intended start date and your budget for agency services. One short WhatsApp message is enough to start." },
    ],
    relatedPosts: ["how-to-choose-digital-marketing-agency-kenya", "social-media-marketing-cost-kenya", "digital-marketing-vs-social-media-marketing-kenya"],
    keywords: ["marketing agency Kenya", "marketing agencies in Kenya", "marketing firms in Kenya", "marketing agencies in Nairobi", "best marketing agencies in Kenya", "marketing companies in Nairobi", "marketing agency Nairobi"],
    cta: { headline: "Talk to a marketing agency that shows its work.", text: "Send your company, your buyer, the problem and your start date. We reply with the scope that fits, or tell you if we are not the right agency for it.", whatsappMessage: "Hi Nataka, I'm comparing marketing agencies in Kenya. My company, what we sell, the problem and our start date: ", button: "Get a quote" },
  },
  {
    slug: "seo-services-kenya",
    relatedServices: ["digital-marketing-nairobi", "marketing-agency-kenya", "social-media-marketing-kenya", "ai-video-production-kenya"],
    metaTitle: "SEO Services in Kenya from KES 60,000 a Month | Nataka Inc, Nairobi",
    metaDescription:
      "SEO services in Kenya for companies that want to be found on Google and in AI search. Keyword research from real Kenya data, service pages, technical SEO and schema. From KES 60,000 a month, scope quoted. No ranking guarantees.",
    label: "SEO Services",
    headline: "SEO Services",
    headlineAccent: "in Kenya.",
    heroImage: "/stills/nataka-on-set/nataka-inc-marketing-video-presenter.jpg",
    heroSummary:
      "Be found for what your customers actually type. Keyword research from Kenya search data, pages built for those phrases, technical fixes and structured data for Google and AI assistants. From KES 60,000 a month.",
    work: ["maxus", "sarit"],
    intro:
      "SEO services in Kenya should start with one question: what do your customers type into Google, and what do they ask ChatGPT and Gemini, when they need what you sell? Nataka builds your site around the real answers. We pull the search terms from Google's own Kenya data, map each one to a page, write the pages, fix what stops Google reading your site, and add the structured data that AI search uses to cite businesses. We run this same process on natakainc.com, and we show you the map before we write a word.",
    audience: [
      { title: "Service companies in Kenya", description: "Law, finance, health, education, logistics, construction, hospitality: businesses whose customers search before they call." },
      { title: "Businesses with a site that gets no enquiries", description: "A website that exists but does not appear. Usually a structure problem, not a content problem." },
      { title: "Brands preparing for AI search", description: "ChatGPT, Gemini and Google's AI Overviews now answer buyers directly. Sites with clear pages, schema and a machine-readable summary get cited; the rest do not." },
    ],
    deliverables: [
      { title: "Keyword Research from Kenya Data", description: "Search terms and volumes from Google's Kenya data, grouped by what the searcher wants: a supplier, a price, a comparison. You see the full list and the map before any writing." },
      { title: "Keyword Map & Page Plan", description: "One primary phrase per page, no two pages competing for the same term, and a plan for the pages you are missing." },
      { title: "Service Pages & Guides", description: "Pages that say the phrase in the title and heading, answer the buyer's questions, show real work and end in one clear enquiry action. Written for the buyer first, Google second." },
      { title: "Technical SEO", description: "Canonicals, sitemaps, indexing, page speed, mobile layout and the crawl errors that silently de-index pages. We fixed exactly this on our own site." },
      { title: "Schema & AI Search Readiness", description: "Organization, Service, FAQ and video structured data, plus an llms.txt summary, so Google and AI assistants can read who you are, what you do and where." },
      { title: "Monthly Report", description: "Search Console impressions, clicks, positions and enquiries by page, with the next month's changes decided from the data. Rankings are Google's decision; we report them honestly." },
    ],
    whyUs: [
      "We run this process on natakainc.com and publish the keyword map; you can inspect the method before you buy it.",
      "Pages are written for a Kenyan buyer with a budget, not for a word count.",
      "SEO, content and video from one team: the page that ranks can carry a film that converts.",
      "No ranking guarantees, no reports that hide behind vanity metrics. Enquiries per page is the number we work to.",
    ],
    process: [
      { step: "01", title: "Audit", description: "Where your site stands today: indexing, structure, speed, what it ranks for and what it should." },
      { step: "02", title: "Keyword Map", description: "Real Kenya search data mapped to the pages you have and the pages you need. You approve the map." },
      { step: "03", title: "Build", description: "New pages, rewritten titles and headings, technical fixes and schema, shipped in order of search demand." },
      { step: "04", title: "Measure", description: "Search Console and enquiries reviewed monthly; the next changes are chosen from the data." },
    ],
    faqs: [
      { question: "How much do SEO services cost in Kenya?", answer: "Nataka's SEO retainer starts at KES 60,000 a month for a focused site (audit, keyword map, two to four pages or rewrites a month, technical fixes, schema and a monthly report). Larger sites and content programmes are quoted on scope. One-off audits with a keyword map are also available. That is our published range, not a market average." },
      { question: "How long does SEO take to work?", answer: "Technical fixes and new pages are usually indexed within days to weeks. Positions move over two to six months depending on competition and how long the site has existed. Anyone promising a first-page ranking in 30 days is selling something else." },
      { question: "Can you get my business on ChatGPT, Gemini or Google's AI answers?", answer: "We can make your site readable and citable by them: clear service pages, structured data, an llms.txt summary and consistent business details across Google and your profiles. Whether an AI assistant cites you is its decision; we build the conditions and report what appears." },
      { question: "Do you guarantee first-page rankings?", answer: "No. Google decides rankings and the honest answer from every real SEO provider is the same. We agree the pages, the phrases and the measurement, and report Search Console data openly." },
      { question: "Do I need SEO if I already run Facebook ads?", answer: "Ads stop when the budget stops. Search demand continues every month from people who already want what you sell. Most companies need both: ads for speed, search for compounding enquiries. Our qualified-leads guide explains how the two work together.", link: { href: "/blog/qualified-leads-facebook-ads-kenya", label: "Read the qualified leads guide" } },
      { question: "What do you need to start?", answer: "Access to your website and, ideally, Google Search Console and Google Business Profile. If you have neither, we set them up in week one." },
    ],
    relatedPosts: ["how-to-choose-digital-marketing-agency-kenya", "qualified-leads-facebook-ads-kenya", "marketing-reporting-qualified-leads-kenya"],
    keywords: ["SEO services Kenya", "SEO services in Kenya", "SEO company in Kenya", "SEO agency Kenya", "SEO in Kenya", "SEO Nairobi", "SEO cost in Kenya", "SEO consulting Kenya", "AI search optimisation Kenya"],
    cta: { headline: "Find out what your customers type.", text: "Send your website and what you sell. We reply with the first ten search terms your buyers use in Kenya and whether your site has a page for any of them.", whatsappMessage: "Hi Nataka, I'd like to discuss SEO services. My website, what we sell and our target customers: ", button: "Get a quote" },
  },
];
