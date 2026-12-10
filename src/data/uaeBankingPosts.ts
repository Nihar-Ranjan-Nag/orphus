import type { BlogPost } from "./blogPosts";

/**
 * UAE business banking series (SiliconBlizz spec, December 2026).
 * If the go-live date changes, update PUBLISHED / PUBLISHED_LABEL here
 * and the matching <lastmod> entries in public/sitemap.xml.
 */
const PUBLISHED = "2026-12-07";
const PUBLISHED_LABEL = "7 December 2026";

const SITE = "https://orpheusfinancial.co";
const AUTHOR_URL = "https://ae.linkedin.com/in/rachit-yadav-96a3951b9";

const BLOG = {
  nonResidents: "/blog/uae-business-bank-account-for-non-residents",
  noEmiratesId: "/blog/uae-business-bank-account-without-emirates-id",
  requirements: "/blog/company-bank-account-opening-uae-requirements",
  rejection: "/blog/business-bank-account-rejection-uae-solutions",
};

const SRC = {
  enbdFaq: { text: "Emirates NBD: Business Banking digital account FAQ", href: "https://www.emiratesnbd.com/-/media/enbd/files/bub/faq-dao-new.pdf" },
  mashreqKfs: { text: "Mashreq: NEO BIZ key facts statement", href: "https://www.mashreq.com/en/uae/neobiz/-/jssmedia/pdfs/neobiz/NEOBiz_KFS.ashx" },
  mashreqGuidelines: { text: "Mashreq business banking account opening guidelines, via Dubai Chambers", href: "https://dubaichambers.com/documents/d/dubai-chambers-1/mashreq-business-banking-account-opening-guidelines_v1-2" },
  fab: { text: "FAB: business accounts", href: "https://www.bankfab.com/en-ae/v1/ccib/commercial-banking/accounts" },
  cmsSme: { text: "CMS: the new SME Customer Protection Regulation", href: "https://cms.law/en/are/legal-updates/new-sme-customer-protection-regulation-marks-a-shift-in-uae-central-bank-approach" },
  pinsent: { text: "Pinsent Masons: CBUAE SME customer protection framework", href: "https://www.pinsentmasons.com/out-law/news/uae-central-bank-sme-customer-protection-framework" },
  hsf: { text: "Herbert Smith Freehills Kramer: the UAE's new AML law", href: "https://www.hsfkramer.com/zh/notes/middle-east/2026-posts/the-uae-introduces-landmark-new-aml-and-cft-law" },
  cmsAml: { text: "CMS: the 2025 AML executive regulations", href: "https://cms.law/en/are/legal-updates/operationalising-the-new-uae-aml-law-a-deep-dive-into-the-new-2025-executive-regulations" },
  wio: { text: "Wio Business: onboarding", href: "https://wio.io/easy-onboarding" },
  wioWiki: { text: "Private Law Wiki: Wio Bank eligibility", href: "https://wiki.private.law/en/wio-bank" },
  ymvCollect: { text: "You and Me Ventures: what a UAE bank must collect, with article references", href: "https://youandmeventures.com/insights/uae-corporate-bank-account" },
  ymvCircular: { text: "You and Me Ventures: Circular C 2/2026 clauses on opening and written reasons", href: "https://youandmeventures.com/insights/uae-corporate-bank-account" },
  tamimi: { text: "Al Tamimi: how the UAE is redefining SME banking protection", href: "https://www.tamimi.com/law-update/the-financial-services-edition/articles/raising-the-bar-how-the-uae-is-redefining-sme-banking-protection/" },
  sanadak: { text: "Sanadak: make a complaint", href: "https://sanadak.gov.ae/en/make-a-complaint/" },
  mashreqRights: { text: "Mashreq: know your rights and the Sanadak process", href: "https://www.mashreq.com/uae/customer-care/know-your-rights" },
};

const DISCLAIMER =
  "This article is for general information only and is not legal, tax or financial advice. Bank policies change, so confirm current requirements with the bank before you apply.";

type Link = { text: string; href: string };
type Section = BlogPost["body"][number];
type Faq = { q: string; a: string };

const bullets = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

function faqSection(faqs: Faq[]): Section {
  return {
    heading: "Frequently asked questions",
    paragraphs: [...faqs.map(({ q, a }) => `**${q}** ${a}`), DISCLAIMER],
    italicParagraphs: [faqs.length],
  };
}

function sourcesSection(sources: (Link & { suffix?: string })[]): Section {
  return {
    heading: "Sources",
    paragraphs: [bullets(sources.map((source) => source.text + (source.suffix ?? "")))],
    links: sources.map(({ text, href }) => ({ text, href })),
  };
}

function seriesPost(input: {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  readTime: string;
  intro: string[];
  body: Section[];
  faqs: Faq[];
  sources: (Link & { suffix?: string })[];
}): BlogPost {
  const url = `${SITE}/blog/${input.slug}`;
  const image = `/images/blog/${input.slug}.jpg`;
  return {
    slug: input.slug,
    title: input.title,
    excerpt: input.seoDescription,
    category: "Insights",
    date: PUBLISHED_LABEL,
    lastUpdated: PUBLISHED_LABEL,
    readTime: input.readTime,
    author: { name: "Rachit Yadav", role: "Founder and CEO", initials: "RY" },
    authorUrl: AUTHOR_URL,
    publishedAt: PUBLISHED,
    seoTitle: input.seoTitle,
    seoDescription: input.seoDescription,
    featuredImage: image,
    shortAnswerByline: true,
    bylineIntroCount: 2,
    intro: input.intro,
    body: [...input.body, faqSection(input.faqs), sourcesSection(input.sources)],
    articleSchema: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: input.title,
          description: input.seoDescription,
          datePublished: PUBLISHED,
          dateModified: PUBLISHED,
          inLanguage: "en",
          mainEntityOfPage: url,
          author: {
            "@type": "Person",
            name: "Rachit Yadav",
            jobTitle: "Founder and CEO",
            worksFor: { "@id": `${SITE}/#organization` },
            sameAs: [AUTHOR_URL],
          },
          publisher: { "@id": `${SITE}/#organization` },
          image: `${SITE}${image}`,
        },
        {
          "@type": "Organization",
          "@id": `${SITE}/#organization`,
          name: "Orpheus Financial",
          url: `${SITE}/`,
          logo: `${SITE}/og-image.jpg`,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
            { "@type": "ListItem", position: 3, name: input.title, item: url },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: input.faqs.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        },
      ],
    },
  };
}

/* ==========================================================
   01 · Non residents
========================================================== */

const nonResidents = seriesPost({
  slug: "uae-business-bank-account-for-non-residents",
  title: "UAE Business Bank Account for Non Residents: Eligibility, Documents and Process",
  seoTitle: "UAE Business Bank Account for Non Residents (2026 Guide)",
  seoDescription:
    "Can non residents open a UAE business bank account? Eligibility, the documents banks ask for, step-by-step process, costs and which banks accept non residents.",
  readTime: "7 min read",
  intro: [
    "**TL;DR:** Non residents can open a UAE business bank account, but only for a company licensed in the UAE, and usually only with extra checks. Most mainstream banks want at least one UAE resident signatory. Without one, your realistic options are a bank that publishes non resident acceptance, a resident manager or co-signatory, or getting a residence visa through the company first.",
    "**Short answer:** Yes. A UAE-licensed company owned and run by non residents can hold a UAE business bank account. The bank opens the account in the company's name, so it judges the company's licence, ownership, source of funds and real activity, not only your residency. At Orpheus Financial we see the same pattern: the file that explains itself gets opened, and the file that leaves questions gets declined.",
    "This guide covers who qualifies, the documents banks ask non residents for, the steps from licence to live account, and what changed in 2026.",
  ],
  body: [
    {
      heading: "Can a non resident open a business bank account in the UAE?",
      paragraphs: [
        "Yes, but the account belongs to a UAE-registered company, not to you personally. You need a mainland or free zone trade licence first. A foreign company with no UAE licence generally cannot open a UAE business account on its own.",
        "The catch is the signatory rule. Several large banks publish it plainly:",
        bullets([
          "**Emirates NBD** says its digital business banking application is open to registered UAE businesses provided at least one signatory is a UAE resident.",
          "**Mashreq** states in its NEO BIZ key facts that at least one partner or power of attorney holder on the account should be a UAE resident.",
          "**FAB** lists a Business Call Account that is available to both residents and non residents, with multi-currency options for non resident SMEs.",
        ]),
        'So the question is rarely "can I?" It is "which bank, and who signs?"',
      ],
    },
    {
      heading: "Who counts as a non resident to a UAE bank?",
      paragraphs: [
        "In practice, a bank treats the file as non resident when none of the shareholders or authorised signatories holds a valid UAE residence visa and Emirates ID. A company with one resident manager on the mandate is a different file from one where every person lives abroad, even if the ownership is the same.",
      ],
    },
    {
      heading: "Eligibility: what the bank needs to be comfortable with",
      paragraphs: [
        "Every bank sets its own risk appetite, but the core checks come from UAE law. Under the executive regulations of the 2025 AML law (Cabinet Resolution No. 134 of 2025), a beneficial owner is any natural person who owns or controls 25% or more of the company, and the bank must identify and verify them.",
        "Expect the bank to confirm five things:",
        [
          "1. **A valid UAE licence** whose activity matches what you will actually do.",
          "2. **Clear ownership** traced to the real people behind it, with no gaps in the chain.",
          "3. **A believable source of funds** for the money going into the account.",
          "4. **Real business activity**, with named customers, suppliers or contracts.",
          "5. **An authorised signatory** the bank can verify and, at many banks, a UAE resident on the mandate.",
        ].join("\n"),
      ],
    },
    {
      heading: "Documents non residents should prepare",
      paragraphs: [""],
      tables: [
        {
          afterParagraph: 0,
          headers: ["Document", "Why the bank wants it", "Non resident note"],
          rows: [
            ["Trade licence", "Confirms the company exists and what it may do", "Activity must match the business plan"],
            ["Memorandum and Articles of Association", "Shows ownership and who can sign", "A board resolution may be needed if the MOA does not grant banking powers"],
            ["Passports of all shareholders, directors and signatories", "Identity verification", "Some banks ask for certified copies"],
            ["Proof of residential address abroad", "Confirms where each person lives", "Recent utility bill or bank statement"],
            ["Company address proof", "Shows a real UAE presence", "Tenancy contract or flexi-desk agreement"],
            ["Bank statements for source of funds", "Explains where the money comes from", "Mashreq, for example, asks for the latest three months"],
            ["CVs or profiles of signatories and shareholders", "Shows the people know the business", "Keep them consistent with the licence"],
            ["Business plan and expected transactions", "Lets the bank predict normal account activity", "Name countries, currencies and counterparties"],
            ["Corporate shareholder documents", "Needed when a company owns the company", "Certificate of incorporation, incumbency, and attestation for foreign entities"],
          ],
        },
      ],
    },
    {
      heading: "Step by step: from licence to live account",
      paragraphs: [
        [
          "1. **Set up the right entity.** Choose a free zone or mainland licence whose activity matches your real business. A mismatch here causes more rejections later than almost anything else.",
          "2. **Decide who signs.** If nobody is resident, either appoint a resident manager or co-signatory, or plan for a residence visa through the company.",
          "3. **Shortlist two or three banks** whose published rules fit your profile. Applying everywhere at once rarely helps.",
          "4. **Build one consistent file.** Every name, address and number should match across the licence, MOA, passports and forms.",
          "5. **Prepare the source of funds story.** Show statements, dividend records, a sale agreement or contracts that explain the opening deposit.",
          "6. **Submit and answer quickly.** Compliance questions are normal. Fast, specific answers keep the file moving.",
          "7. **Fund and activate.** Some banks give you a window to deposit. Emirates NBD, for example, does not require an initial deposit but asks for funds within the first 30 days before you transact.",
        ].join("\n"),
      ],
    },
    {
      heading: "How long does it take?",
      paragraphs: [
        "For small businesses, the Central Bank's SME Customer Protection Regulation (Circular C 2/2026), in force since September 2026, expects banks to open accounts for low risk SMEs within three business days of receiving a complete file. Non resident files usually attract enhanced due diligence, so the three day standard often does not apply, and several weeks is common.",
      ],
    },
    {
      heading: "Costs and minimum balances",
      paragraphs: [
        "Balances vary by bank and package. As published examples, FAB's Business Basic account carries a minimum average monthly balance of 10,000, and its Business Call Account a minimum of 10,000 or the foreign currency equivalent. Emirates NBD's Connect package has no minimum monthly average balance, but a flat monthly fee applies. Always check the current key facts statement before you apply.",
      ],
    },
    {
      heading: "What changed in 2026",
      paragraphs: [
        bullets([
          "**New AML law.** Federal Decree-Law No. 10 of 2025 replaced the 2018 law in October 2025, and its executive regulations took effect on 14 December 2025. Banks now verify ownership and source of funds in more depth.",
          "**New SME rules.** Under Circular C 2/2026, banks must disclose their minimum document requirements and give written reasons for a rejection, except where the reason relates to financial crime.",
        ]),
      ],
    },
    {
      heading: "Our view",
      paragraphs: [
        "Non resident banking in the UAE works when the bank can see a real business, real people and a clear money trail. If your file shows all three, the residency question becomes much smaller. If it does not, no bank will be fixed by a better covering letter.",
        "Orpheus Financial structures UAE companies and prepares bank-ready files for founders based abroad. No firm can guarantee that a bank will open an account, and you should be wary of anyone who promises one. Request a private review of your file.",
        "Related reading: Can you open a UAE business bank account without an Emirates ID? · What banks actually check · Why UAE banks freeze accounts",
      ],
      links: [
        { text: "Request a private review of your file", href: "/contact" },
        { text: "Can you open a UAE business bank account without an Emirates ID?", href: BLOG.noEmiratesId },
        { text: "What banks actually check", href: BLOG.requirements },
      ],
    },
  ],
  faqs: [
    { q: "Can a non resident open a UAE business bank account online?", a: "You can usually start online, but most banks still verify signatories in person or by a regulated video process, and many digital business apps require an Emirates ID." },
    { q: "Do I need a UAE residence visa to open a company bank account?", a: "Not by law, but many banks require at least one UAE resident signatory. Emirates NBD and Mashreq both publish this requirement for their digital business accounts." },
    { q: "Which UAE bank accepts non residents for business accounts?", a: "Policies change, so check each bank's current terms. FAB publicly lists a business call account available to non residents, with multi-currency options for non resident SMEs." },
    { q: "How much do I need to open a UAE business account as a non resident?", a: "It depends on the bank and package. Published examples range from no minimum balance with a monthly fee to 10,000 or more in average balance." },
    { q: "Can a foreign company without a UAE licence open a UAE business account?", a: "Generally no. Set up a UAE-licensed entity first, then open the account in its name." },
  ],
  sources: [
    SRC.enbdFaq,
    { ...SRC.mashreqKfs, suffix: " (September 2026)" },
    SRC.mashreqGuidelines,
    SRC.fab,
    SRC.cmsSme,
    SRC.pinsent,
    SRC.hsf,
    SRC.cmsAml,
  ],
});

/* ==========================================================
   02 · Without an Emirates ID
========================================================== */

const noEmiratesId = seriesPost({
  slug: "uae-business-bank-account-without-emirates-id",
  title: "Can You Get a UAE Business Bank Account Without an Emirates ID? What Banks Accept",
  seoTitle: "UAE Business Bank Account Without Emirates ID: What Banks Accept",
  seoDescription:
    "No Emirates ID yet? What UAE banks accept instead, four routes to a company account, and the mistakes that get founders declined.",
  readTime: "6 min read",
  intro: [
    "**TL;DR:** It is possible, but harder. Most UAE banks want at least one signatory with a UAE residence visa and Emirates ID on a company account. Without one, you have four routes: add a resident signatory, apply while your Emirates ID is being processed, choose a bank that accepts non residents, or get residency through your company first.",
    "**Short answer:** Some UAE banks will open a business account when no signatory has an Emirates ID yet, but the mainstream digital accounts usually will not. Emirates NBD and Mashreq both publish a rule that at least one signatory or partner on the account must be a UAE resident. At Orpheus Financial, we treat the Emirates ID question as a sequencing problem: decide who signs before you choose the bank.",
    "Here is what banks accept in place of an Emirates ID, which routes work, and the mistakes that slow founders down.",
  ],
  body: [
    {
      heading: "Why do UAE banks ask for an Emirates ID?",
      paragraphs: [
        "The Emirates ID is how a bank confirms that a person lives in the UAE and can be verified against government records. For a company account, it tells the bank that at least one person controlling the money is reachable, resident and identifiable in the country. That is why digital business accounts lean on it so heavily: Wio's onboarding, for example, is built around scanning an ID, and its business account is generally described as needing an Emirates ID.",
      ],
    },
    {
      heading: "What banks accept without an Emirates ID",
      paragraphs: [
        "A passport is the core identity document for anyone without an Emirates ID. Expect the bank to ask non resident shareholders and signatories for:",
        bullets([
          "A valid passport, often a certified copy",
          "Proof of residential address in their home country",
          "Bank statements that show where the funds come from",
          "A CV or profile that links them to the business",
        ]),
        "These documents can satisfy identity checks. They do not, on their own, satisfy a bank whose policy requires a UAE resident on the mandate.",
      ],
    },
    {
      heading: "Four routes when nobody has an Emirates ID",
      paragraphs: [
        "",
        "**1. Add a resident signatory or power of attorney**",
        "Mashreq's NEO BIZ key facts say at least one partner or power of attorney holder on the account should be a UAE resident. A resident general manager or attorney, with clearly limited powers, can meet that rule while you stay abroad.",
        "**2. Apply while your Emirates ID is being processed**",
        "Some banks accept a pending ID. Mashreq's published guidelines allow the company's authorised signatory to apply with a declaration to provide the Emirates ID within 90 days. Have your visa paperwork ready to show the process has genuinely started.",
        "**3. Pick a bank with a non resident offer**",
        "FAB lists a Business Call Account available to residents and non residents, with multi-currency options for non resident SMEs and a minimum balance of 10,000 or the foreign currency equivalent. Expect enhanced due diligence and a slower review.",
        "**4. Become a resident first**",
        "For many founders this is the most reliable path. Once your UAE company sponsors your residence visa and you receive your Emirates ID, far more banks, including the fast digital ones, become available.",
      ],
      tables: [
        {
          afterParagraph: 0,
          headers: ["Route", "What you need", "Best for", "Trade-off"],
          rows: [
            ["Add a resident signatory", "A UAE resident manager or power of attorney holder with an Emirates ID", "Founders who have a trusted person in the UAE", "You share signing authority, so set clear limits"],
            ["Apply while your Emirates ID is in process", "Proof the visa and ID application has started", "New residents finishing their visa", "Only some banks allow it, with a deadline"],
            ["Choose a bank that accepts non residents", "A bank whose published terms cover non residents", "Companies with no UAE resident at all", "Fewer options and higher minimum balances"],
            ["Get residency through the company", "An investor or partner visa sponsored by your UAE company", "Founders planning to spend time in the UAE", "Takes time before you can apply"],
          ],
        },
      ],
    },
    {
      heading: "Mistakes that slow founders down",
      paragraphs: [
        bullets([
          "**Applying to digital-only banks without an Emirates ID.** Their onboarding usually starts with an ID scan.",
          "**Appointing a resident signatory with unclear powers.** Banks and shareholders both want limits in writing.",
          "**Sending different addresses or names across documents.** Inconsistency is one of the fastest routes to a decline.",
          "**Treating the Emirates ID as the only issue.** Banks still check ownership, source of funds and real activity.",
        ]),
      ],
    },
    {
      heading: "Our view",
      paragraphs: [
        "An Emirates ID makes UAE banking easier, but it does not make a weak file strong. Decide who will sign and where you will live, then match the bank to that plan.",
        "Orpheus Financial helps founders structure the company and the signing arrangement before the bank application, so the file fits the bank's published rules. No firm can guarantee an account opening. Request a private review.",
        "Related reading: UAE business bank accounts for non residents · What to do after a rejection",
      ],
      links: [
        { text: "Request a private review", href: "/contact" },
        { text: "UAE business bank accounts for non residents", href: BLOG.nonResidents },
        { text: "What to do after a rejection", href: BLOG.rejection },
      ],
    },
  ],
  faqs: [
    { q: "Can I open a UAE business bank account with just a passport?", a: "Sometimes, at banks that accept non residents, but many banks also require at least one UAE resident signatory with an Emirates ID." },
    { q: "Which banks accept a company account without an Emirates ID?", a: "Policies change. FAB publicly lists a business call account for non residents. Emirates NBD and Mashreq publish a UAE resident signatory requirement for their digital business accounts." },
    { q: "Can I open the account while my Emirates ID is being processed?", a: "At some banks, yes. Mashreq's guidelines allow the signatory to apply with a declaration to provide the Emirates ID within 90 days." },
    { q: "Can Wio open a business account without an Emirates ID?", a: "Wio's onboarding is built around an ID scan, and its business account is generally described as requiring an Emirates ID." },
    { q: "Is an Emirates ID enough to get approved?", a: "No. The bank still checks your licence, ownership, source of funds and business activity." },
  ],
  sources: [
    SRC.enbdFaq,
    { ...SRC.mashreqKfs, suffix: " (September 2026)" },
    SRC.mashreqGuidelines,
    SRC.fab,
    SRC.wio,
    SRC.wioWiki,
  ],
});

/* ==========================================================
   03 · Requirements banks check
========================================================== */

const requirements = seriesPost({
  slug: "company-bank-account-opening-uae-requirements",
  title: "Company Bank Account Opening in UAE: Requirements Banks Actually Check",
  seoTitle: "Company Bank Account Opening in UAE: Requirements (2026)",
  seoDescription:
    "The documents UAE banks ask for, the seven checks behind them, what the 2025 AML rules require, and your rights as an SME applicant.",
  readTime: "7 min read",
  intro: [
    "**TL;DR:** To open a company bank account in the UAE you need a valid trade licence, constitutional documents, identity documents for every owner and signatory, proof of a UAE address and evidence of where your money comes from. Behind the checklist, banks test seven things: licence fit, ownership, source of funds, substance, expected transactions, counterparties and the people involved.",
    "**Short answer:** UAE law sets a baseline. Under the 2025 AML executive regulations, a bank must collect the company's name, legal form, memorandum and articles, registered office and senior management, and identify every person who owns or controls 25% or more. Each bank then adds its own risk checks on top. At Orpheus Financial, we prepare files against both layers, because most rejections happen in the second one.",
  ],
  body: [
    {
      heading: "What does UAE law require a bank to collect?",
      paragraphs: [
        "Article 9 of Cabinet Resolution No. 134 of 2025, the executive regulations of the 2025 AML law, lists the company information a bank must obtain: its name, legal form, memorandum and articles of association, tax registration number where applicable, registered office or principal place of business, and the names of senior management. The bank must also verify that the person applying is authorised to act for the company.",
        "Article 10 defines the beneficial owner as a natural person who owns or controls 25% or more of the company. If no one meets that test, the bank looks at who controls the company by other means, and then at senior management.",
        "The UAE's beneficial owner rules (Cabinet Decision No. 109 of 2023) also require companies to keep their own register up to date, with changes recorded within 15 days. Banks expect what you tell them to match that register.",
      ],
    },
    {
      heading: "The seven checks banks actually run",
      paragraphs: [
        "**1. Does the licence match the business?**",
        "The bank compares your licensed activity with your business plan, website and expected transactions. A consultancy licence paired with a trading business plan is a common reason for a decline.",
        "**2. Can the bank see who owns and controls the company?**",
        "Every layer of ownership must lead to real people. Where a company owns your company, Mashreq's published guidelines, for example, ask for constitutional documents up to the beneficial owner, an incumbency certificate and passports of all beneficial owners.",
        "**3. Where does the money come from?**",
        "Banks want evidence, not a sentence. Mashreq asks for the latest three months of bank statements from the company, another company owned by the beneficial owner, or a shareholder. Dividend records, sale agreements or contracts strengthen the file.",
        "**4. Is there real substance in the UAE?**",
        'A tenancy contract or flexi-desk agreement shows a physical presence. Mashreq says the address proof is "evidence of its physical existence" and accepts shared offices in some cases, with conditions.',
        "**5. What will the account be used for?**",
        "State expected monthly volumes, currencies, countries and the type of payments. The bank uses this to decide what normal activity looks like later.",
        "**6. Who will you pay and get paid by?**",
        "Name your main customers and suppliers and the countries involved. Counterparties in higher risk jurisdictions or sectors draw more questions.",
        "**7. Are the people credible for this business?**",
        "CVs and profiles of signatories and shareholders should show experience that fits the business. Every name and address must match across documents.",
      ],
    },
    {
      heading: "Document checklist by company type",
      paragraphs: [
        "",
        "Based on Mashreq's published account opening guidelines. Other banks use similar lists, so check your chosen bank's current version.",
      ],
      tables: [
        {
          afterParagraph: 0,
          headers: ["Document", "Sole establishment", "LLC", "Company with corporate shareholders"],
          rows: [
            ["Trade licence", "Yes", "Yes", "Yes"],
            ["Memorandum of Association and amendments", "Yes", "Yes", "Yes"],
            ["Board resolution for banking", "No", "If the MOA does not grant banking powers", "Yes, notarised"],
            ["Passports of shareholders and signatories", "Yes", "Yes", "Yes, up to every beneficial owner"],
            ["Emirates ID of resident shareholders and signatories", "Yes", "Yes", "Yes"],
            ["UAE address proof", "Yes", "Yes", "Yes"],
            ["Source of funds bank statements", "Yes", "Yes", "Yes"],
            ["CVs or profiles", "Yes", "Yes", "Yes"],
            ["Certificate of incorporation and incumbency of the parent", "No", "No", "Yes"],
            ["Attestation of foreign corporate documents", "No", "No", "Usually, for parents outside the UAE"],
          ],
        },
      ],
    },
    {
      heading: "Your rights as a small business applicant",
      paragraphs: [
        "The Central Bank's SME Customer Protection Regulation (Circular C 2/2026), in force since September 2026, gives SMEs clearer protections with CBUAE-licensed banks:",
        bullets([
          "**Clear document lists.** Banks must disclose their minimum documentary requirements.",
          "**A three day standard.** For low risk SMEs, opening should be completed within three business days of a complete file.",
          "**Blocked funds explained.** Money received before opening is blocked until requirements are met, and you must be told in writing.",
          "**Written reasons.** A rejection must be explained in writing, unless the reason relates to financial crime or disclosure is prohibited by law.",
        ]),
      ],
    },
    {
      heading: "Before you apply: a ten minute self-check",
      paragraphs: [
        bullets([
          "[ ] Licensed activity matches the business plan and website",
          "[ ] Ownership traced to real people at 25% and above",
          "[ ] Source of funds backed by statements or agreements",
          "[ ] UAE address proof in the company's name",
          "[ ] Expected volumes, currencies and countries written down",
          "[ ] Main customers and suppliers named",
          "[ ] Every name and address identical across documents",
          "[ ] Signatory meets the bank's residency rule",
        ]),
      ],
    },
    {
      heading: "Our view",
      paragraphs: [
        "The checklist gets your file read. The seven checks get it approved. Prepare for the questions the compliance team will ask, not just the documents on the form.",
        "Orpheus Financial prepares bank-ready company files and matches them to banks whose published rules fit the profile. No firm can guarantee an approval. Request a private review.",
        "Related reading: UAE business bank accounts for non residents · Solutions after a rejection · Why UAE banks freeze accounts",
      ],
      links: [
        { text: "Request a private review.", href: "/contact" },
        { text: "UAE business bank accounts for non residents", href: BLOG.nonResidents },
        { text: "Solutions after a rejection", href: BLOG.rejection },
      ],
    },
  ],
  faqs: [
    { q: "What documents do I need to open a company bank account in the UAE?", a: "A trade licence, memorandum and articles of association, passports and Emirates IDs of owners and signatories, UAE address proof, source of funds evidence and a business profile." },
    { q: "Who counts as a beneficial owner for a UAE bank?", a: "Any natural person who owns or controls 25% or more of the company, under the executive regulations of the 2025 AML law." },
    { q: "Do UAE banks need a physical office?", a: "Most want proof of a UAE address. Some accept flexi-desks or shared offices under conditions." },
    { q: "How long does UAE company bank account opening take?", a: "For low risk SMEs with a complete file, the Central Bank's standard is three business days. Higher risk or complex files take longer." },
    { q: "Can a bank refuse without telling me why?", a: "Under Circular C 2/2026, CBUAE-licensed banks must give written reasons, except where the reason relates to financial crime or disclosure is prohibited by law." },
  ],
  sources: [SRC.cmsAml, SRC.ymvCollect, SRC.mashreqGuidelines, SRC.cmsSme, SRC.tamimi, SRC.pinsent],
});

/* ==========================================================
   04 · After a rejection
========================================================== */

const rejection = seriesPost({
  slug: "business-bank-account-rejection-uae-solutions",
  title: "Solutions for Business Bank Account Rejection in the UAE: How to Reapply Successfully",
  seoTitle: "Business Bank Account Rejected in the UAE? How to Reapply",
  seoDescription:
    "Why UAE banks reject business accounts, how to get the reason in writing, fix the cause and reapply, and where to complain if rules were not followed.",
  readTime: "7 min read",
  intro: [
    "**TL;DR:** A rejected business bank account in the UAE is usually a verdict on the file, not on the business. Find out the reason, fix the root cause, choose a bank whose rules fit your profile, and reapply with a complete, consistent file. Small businesses dealing with CBUAE-licensed banks can now ask for the reason in writing.",
    "**Short answer:** Most UAE business account rejections come down to one of a few causes: the licence does not match the business, ownership is unclear, the source of funds is weak, the company shows little real presence, or the profile sits outside that bank's risk appetite. Fix the cause before you apply again. At Orpheus Financial, we review rejected files before anyone reapplies, because a second rejection for the same reason makes the third application harder.",
  ],
  body: [
    {
      heading: "Step 1: Find out why you were rejected",
      paragraphs: [
        "Since September 2026, the Central Bank's SME Customer Protection Regulation (Circular C 2/2026) requires CBUAE-licensed banks to give SMEs written reasons for a rejection, unless the reason relates to financial crime risk or disclosure is prohibited by law. Ask for the reason in writing. If the bank cites financial crime grounds, it may not explain further, and that itself tells you to look hard at ownership, source of funds and counterparties.",
        "Banks licensed in the DIFC or ADGM are regulated by their own financial centre regulators, so check which rules apply to the bank you used.",
      ],
    },
    {
      heading: "The common reasons, and the fix for each",
      paragraphs: [""],
      tables: [
        {
          afterParagraph: 0,
          headers: ["Rejection reason", "What the bank saw", "How to fix it"],
          rows: [
            ["Licence does not match the business", "Licensed activity says one thing, the business plan another", "Amend the licence or rewrite the plan so they agree"],
            ["Unclear ownership", "A chain of companies with no clear person at the end", "Trace every owner of 25% or more to a natural person, with documents"],
            ["Weak source of funds", '"Personal savings" with no evidence', "Add statements, dividend records, sale agreements or contracts"],
            ["Little real presence", "An address the bank could not verify, no contracts", "Show a tenancy or flexi-desk agreement, named clients and suppliers"],
            ["Higher risk sector or countries", "Activity or counterparties outside the bank's appetite", "Choose a bank that serves your sector, and explain your controls"],
            ["Inconsistent documents", "Different names, spellings or addresses across forms", "Make every document match before resubmitting"],
            ["Signatory rule not met", "No UAE resident on the mandate", "Add a resident signatory or get residency first"],
            ["Wrong bank for the profile", "A bank whose published rules never fit you", "Shortlist banks by their published eligibility, not by brand"],
          ],
        },
      ],
    },
    {
      heading: "Step 2: Fix the root cause, not the covering letter",
      paragraphs: [
        "A new covering letter rarely changes a compliance decision. Changing the facts in the file does. If the activity is wrong, amend the licence. If ownership is unclear, restructure or document it. If the money trail is thin, gather the evidence first.",
        "The 2025 AML law and its executive regulations raised the bar on beneficial ownership and source of funds checks, so a file that might have passed in 2024 can fall short now.",
      ],
    },
    {
      heading: "Step 3: Choose the next bank carefully",
      paragraphs: [
        "Pick two or three banks whose published rules fit your profile. Emirates NBD and Mashreq, for example, publish a UAE resident signatory rule for their digital business accounts, while FAB lists a business call account for non residents. Applying to many banks at once usually spreads the same weak file further.",
        "Answer every question honestly, including any question about previous rejections. Hiding a rejection that the bank later discovers is far more damaging than the rejection itself.",
      ],
    },
    {
      heading: "Step 4: Reapply with a complete file",
      paragraphs: [
        [
          "1. **Write a one page business summary** covering what you do, who you serve, and where money comes from and goes.",
          "2. **Attach the evidence** for every claim: contracts, invoices, statements.",
          "3. **Map the ownership** in a simple chart down to every beneficial owner.",
          "4. **State expected activity:** monthly volumes, currencies, countries.",
          "5. **Check consistency** of every name, number and address.",
          "6. **Respond fast** to follow-up questions, with documents, not explanations.",
        ].join("\n"),
        "For low risk SMEs with a complete file, the Central Bank's standard is three business days to open. A file that needs enhanced due diligence will take longer.",
      ],
    },
    {
      heading: "If you think the bank did not follow the rules",
      paragraphs: [
        "Complain to the bank first. If it does not resolve the complaint within 30 calendar days, or you are unhappy with the answer, you can take it to Sanadak, the independent ombudsman unit set up by the Central Bank, which handles complaints from consumers and SMEs against CBUAE-licensed institutions.",
      ],
    },
    {
      heading: "Red flags when you look for help",
      paragraphs: [
        bullets([
          "Anyone who guarantees an account opening",
          "Large upfront fees before the file has even been reviewed",
          "Advice to leave out facts, change the stated activity on paper only, or borrow someone else's statements",
        ]),
      ],
    },
    {
      heading: "Our view",
      paragraphs: [
        "A rejection is information. Read it, fix what it points to, and come back with a file that answers the question before it is asked.",
        "Orpheus Financial reviews rejected files, fixes the structure and documents, and matches the business to banks whose published rules fit. No firm can guarantee an approval, and we will tell you plainly if a file is not ready. Request a private review.",
        "Related reading: What banks actually check · Without an Emirates ID · Why UAE banks freeze accounts",
      ],
      links: [
        { text: "Request a private review", href: "/contact" },
        { text: "What banks actually check", href: BLOG.requirements },
        { text: "Without an Emirates ID", href: BLOG.noEmiratesId },
      ],
    },
  ],
  faqs: [
    { q: "Why was my UAE business bank account rejected?", a: "The most common causes are a licence that does not match the business, unclear ownership, a weak source of funds, little real presence, inconsistent documents or a profile outside the bank's risk appetite." },
    { q: "Will the bank tell me why it rejected my account?", a: "Under Circular C 2/2026, CBUAE-licensed banks must give SMEs written reasons, except where the reason relates to financial crime or disclosure is prohibited by law." },
    { q: "How soon can I reapply after a rejection?", a: "The Central Bank rules we reviewed do not set a waiting period. Reapply once you have fixed the cause, not before." },
    { q: "Can I apply to another bank after being rejected?", a: "Yes. Choose a bank whose published rules fit your profile, and answer honestly if asked about previous applications." },
    { q: "Can I complain about a rejection?", a: "Complain to the bank first. After 30 calendar days without a satisfactory answer, you can escalate to Sanadak, the Central Bank's ombudsman unit." },
  ],
  sources: [
    SRC.cmsSme,
    SRC.ymvCircular,
    SRC.pinsent,
    SRC.hsf,
    SRC.sanadak,
    SRC.mashreqRights,
    SRC.enbdFaq,
    SRC.fab,
  ],
});

export const uaeBankingPosts: BlogPost[] = [nonResidents, noEmiratesId, requirements, rejection];
