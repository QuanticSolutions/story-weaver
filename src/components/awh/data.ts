// Content for the American Writers Hub public website.
// Images live in /public/img and are served from the site root.

export const PHONE_DISPLAY = "+1 (251) 279-7481";
export const PHONE_HREF = "tel:+12512797481";
export const EMAIL = "info@americanwritershub.com";
export const ADDRESS_LINE_1 = "1500 N Grant St, Ste R";
export const ADDRESS_LINE_2 = "Denver, CO 80203, USA";
export const FACEBOOK_URL = "https://www.facebook.com/share/1FPwJqeBXS/";
export const INSTAGRAM_URL = "https://instagram.com/americanwritershub06";
export const LOGO_SRC = "/img/logo.png";

export type Book = { t: string; a: string; g: string; img: string; wrap: string };

const RAW_BOOKS: Omit<Book, "img" | "wrap">[] = [
  { t: "Let's Potty! (Boy Edition)", a: "S.C. Koontz", g: "Children's" },
  { t: "Let's Potty! (Girl Edition)", a: "Samantha Carro Koontz", g: "Children's" },
  { t: "Watch Your Step", a: "Alaina Jeffery", g: "Fiction & Thriller" },
  { t: "Steel Strings", a: "G.M. Swint", g: "Fiction & Thriller" },
  { t: "A Supreme Racket", a: "Phil Smith", g: "Nonfiction & Memoir" },
  { t: "The Living Painting", a: "Jane Bauman", g: "Children's" },
  { t: "For Safe Keeping", a: "Brooke Pearce", g: "Faith & Poetry" },
  { t: "Sarah Visits a Veteran's Memorial", a: "Bryant Sutherland", g: "Children's" },
  { t: "The Troubled Little Engine", a: "Clark Sloan", g: "Children's" },
  { t: "Emma and Lucas and the Magical Unicorn", a: "Ann Saunders", g: "Children's" },
  { t: "Simple People but Strong Defenders", a: "Don Morgan", g: "Fiction & Thriller" },
  { t: "When I Get Bigger", a: "Geneva Krueger", g: "Children's" },
  { t: "Unstoppable", a: "Gigi Celeste", g: "Nonfiction & Memoir" },
  { t: "Family Land of the Empire", a: "John Wynne", g: "Fiction & Thriller" },
  { t: "Sovereignty Rising", a: "Deep Kaur", g: "Nonfiction & Memoir" },
  { t: "Summer Solstice", a: "Kenneth Myron Bretl", g: "Fiction & Thriller" },
  { t: "Reynaldo the Recycling Raccoon", a: "Notable Nimrod Creations", g: "Children's" },
  { t: "Lizzie Ladybug Goes to the Mall", a: "Melinda Prescott", g: "Children's" },
  { t: "Lizzie Ladybug's Garden", a: "Melinda Prescott", g: "Children's" },
  { t: "An Ever Burning Hell", a: "Robert Scott Innes PhD", g: "Faith & Poetry" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Front cover image for book number n (1-based). */
export const coverSrc = (n: number) => `/img/covers/c${pad(n)}.webp`;

export const BOOKS: Book[] = RAW_BOOKS.map((b, i) => ({
  ...b,
  img: coverSrc(i + 1),
  wrap: `/img/wraps/w${pad(i + 1)}.webp`,
}));

export const GENRE_FILTERS = ["All", ...Array.from(new Set(BOOKS.map((b) => b.g)))];

export const PLATFORMS: [string, string][] = [
  ["Kindle Direct Publishing", "/img/platforms/kdp.png"],
  ["Apple Books", "/img/platforms/apple-books.png"],
  ["Barnes & Noble", "/img/platforms/barnes-noble.png"],
  ["IngramSpark", "/img/platforms/ingramspark.png"],
  ["Kobo", "/img/platforms/kobo.png"],
  ["Draft2Digital", "/img/platforms/draft2digital.png"],
  ["Walmart", "/img/platforms/walmart.png"],
  ["Lulu", "/img/platforms/lulu.png"],
  ["AbeBooks", "/img/platforms/abebooks.png"],
];

export type Service = { n: string; d: string; l: string[]; b: number };

export const SERVICES: Service[] = [
  {
    n: "Ghostwriting",
    d: "Share your ideas, notes or recordings. A professional ghostwriter turns them into a complete, well-structured book in your voice.",
    l: ["One-on-one interviews", "Fiction and nonfiction writers", "Unlimited revisions"],
    b: 13,
  },
  {
    n: "Editing & proofreading",
    d: "Editors polish structure, pacing and every sentence while keeping your style, then a proofreader catches the last typos.",
    l: [
      "Developmental and line editing",
      "Copyediting to Chicago style",
      "Final proofread before print",
    ],
    b: 16,
  },
  {
    n: "Cover & interior design",
    d: "Covers designed for your genre and readers, plus clean interiors for paperback, hardcover and eBook.",
    l: [
      "Several original concepts",
      "Print, eBook and thumbnail sizes",
      "Custom illustrations on request",
    ],
    b: 10,
  },
  {
    n: "Publishing & distribution",
    d: "We prepare files, metadata and categories, then list your book where readers shop.",
    l: ["ISBN and copyright guidance", "Amazon KDP and IngramSpark", "200+ global platforms"],
    b: 4,
  },
  {
    n: "Book marketing",
    d: "A launch plan and ongoing campaigns that put your book in front of the right readers.",
    l: [
      "Amazon ads and A+ content",
      "Social media campaigns",
      "Author website and Google Knowledge Panel",
    ],
    b: 15,
  },
  {
    n: "Audiobook production",
    d: "Narration, recording and mastering to reach listeners on Audible, Apple and Spotify.",
    l: ["Professional narrators", "Studio-quality audio", "ACX-ready files"],
    b: 17,
  },
];

/** Options for the "What do you need?" select; saved as the lead's service interest in the CRM. */
export const SERVICE_OPTIONS = [
  "Full publishing package",
  "Ghostwriting",
  "Editing",
  "Cover design",
  "Publishing & distribution",
  "Marketing",
  "Audiobook",
];

export const ROADMAP = [
  { h: "Discover", p: "A free call about your goals, genre and budget." },
  { h: "Write", p: "We draft the manuscript with you, or start from yours." },
  { h: "Edit", p: "Structure, line edits and a final proofread." },
  { h: "Design", p: "Your cover and a clean interior for print and eBook." },
  { h: "Publish", p: "ISBN, metadata and listings on 200+ platforms." },
  { h: "Market", p: "Amazon ads, social campaigns and a launch plan." },
];

export const GENRE_TILES = [
  {
    filter: "Fiction & Thriller",
    tint: "navy",
    img: "fiction",
    name: "Fiction",
    sub: "Novels, sagas and coming-of-age stories",
    featured: "Steel Strings",
  },
  {
    filter: "Fiction & Thriller",
    tint: "red",
    img: "thriller",
    name: "Thriller & horror",
    sub: "Suspense that keeps pages turning",
    featured: "Watch Your Step",
  },
  {
    filter: "Children's",
    tint: "navy",
    img: "childrens",
    name: "Children's books",
    sub: "Picture books and early readers",
    featured: "Lizzie Ladybug's Garden",
  },
  {
    filter: "Nonfiction & Memoir",
    tint: "red",
    img: "memoir",
    name: "Memoir & inspiration",
    sub: "Your life, your legacy",
    featured: "Unstoppable",
  },
  {
    filter: "Nonfiction & Memoir",
    tint: "red",
    img: "leadership",
    name: "Leadership & self-help",
    sub: "Practical ideas that last",
    featured: "Sovereignty Rising",
  },
  {
    filter: "Faith & Poetry",
    tint: "navy",
    img: "faith",
    name: "Faith & Christian",
    sub: "Spiritual and ministry books",
    featured: "An Ever Burning Hell",
  },
  {
    filter: "Faith & Poetry",
    tint: "red",
    img: "poetry",
    name: "Poetry",
    sub: "Collections and verse letters",
    featured: "For Safe Keeping",
  },
  {
    filter: "Nonfiction & Memoir",
    tint: "navy",
    img: "current-affairs",
    name: "Current affairs",
    sub: "Politics, law and society",
    featured: "A Supreme Racket",
  },
] as const;

export const REVIEWS = [
  {
    q: "Their editors turned my draft into something truly professional. The cover alone has driven hundreds of pre-orders.",
    name: "David K.",
    book: "The Founder's Edge",
  },
  {
    q: "A dedicated project manager, a clear process, and a final book I'm genuinely proud of.",
    name: "Aisha R.",
    book: "Echoes in the Pines",
  },
  {
    q: "The team worked hard to promote my book. Online visibility went up and they kept me updated.",
    name: "Arnold Barclay",
    book: "Marketing services",
  },
];

export type Faq = { q: string; a: string };

export const HOME_FAQS: Faq[] = [
  {
    q: "Can you turn my notes or life story into a book?",
    a: "Yes. Our ghostwriters interview you, organize your material and write a full manuscript in your voice, with revisions until you approve it.",
  },
  {
    q: "Do I keep my rights and royalties?",
    a: "Yes. The book is published under your name and you keep 100% of rights and royalties.",
  },
  {
    q: "How much does it cost to publish a book?",
    a: "It depends on what you need. Editing and design for a finished manuscript costs far less than full ghostwriting. You get a fixed quote after the free consultation.",
  },
  {
    q: "Can you publish on Amazon and in bookstores?",
    a: "Yes. We list eBook and paperback on Amazon KDP and use IngramSpark to reach bookstores and libraries.",
  },
  {
    q: "Do you produce audiobooks?",
    a: "Yes. We handle narration, recording and audio files that meet Audible and ACX requirements.",
  },
];

export const PUBLISH_FAQS: Faq[] = [
  {
    q: "Do I need a complete manuscript to get started?",
    a: "No. Whether you have a finished manuscript, a partial draft or just an idea, our ghostwriters and editors can take you from any starting point to publication.",
  },
  {
    q: "How long does the publishing process take?",
    a: "A typical project from manuscript to launch takes 8 to 16 weeks. Ghostwriting from scratch can extend this to 4 to 6 months.",
  },
  {
    q: "Will I keep full rights to my book?",
    a: "Yes. You keep 100% of the rights, royalties and ownership of your work. We are a service provider, not a traditional publisher.",
  },
  {
    q: "Which platforms will my book be listed on?",
    a: "200+ platforms including Amazon KDP, Apple Books, Barnes & Noble, Kobo, IngramSpark, Draft2Digital and Audible.",
  },
  {
    q: "What formats will my book be available in?",
    a: "eBook (EPUB), paperback, hardcover and audiobook, all production-ready and meeting each platform's specifications.",
  },
  {
    q: "How does pricing work?",
    a: "Pricing depends on your project's scope. Your consultant sends a clear, fixed quote after the free consultation.",
  },
];

export const FORMATS = [
  {
    h: "eBook",
    l: [
      "EPUB files for every store",
      "Optimized for Kindle, Apple and Kobo",
      "Reflowable and accessible",
    ],
  },
  {
    h: "Paperback",
    l: [
      "Print-ready PDF with bleed",
      "Industry-standard trim sizes",
      "Print-on-demand distribution",
    ],
  },
  {
    h: "Hardcover",
    l: ["Case-laminate or dust jacket", "Premium binding specs", "Made for gifts and collectors"],
  },
  {
    h: "Audiobook",
    l: ["Professional narration", "Audible and Apple Books ready", "ACX-compliant masters"],
  },
];

/** Opens the live chat widget from anywhere on the site. */
export const openLiveChat = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("awh:open-chat"));
};
