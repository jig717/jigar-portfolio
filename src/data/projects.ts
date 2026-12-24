export type ProjectFilter = "Full Stack" | "Frontend" | "AI Applications" | "E-Commerce";
export const projectFilters: ("All Projects" | ProjectFilter)[] = [
  "All Projects",
  "Full Stack",
  "Frontend",
  "AI Applications",
  "E-Commerce",
];

export type Shot = { src: string; caption: string; alt: string; mobile?: boolean };

export type Project = {
  slug: string;
  title: string;
  category: string;
  type: string;
  meta?: string;
  status?: string;
  flagship?: boolean;
  filters: ProjectFilter[];
  description: string;
  overview: string;
  problem: string;
  approach: string;
  features: string[];
  stack: string[];
  /** Hue pair used for the card glow, as CSS colours. */
  tone: [string, string];
  cover?: string;
  shots: Shot[];
  /** Leave undefined to hide the button until a verified link exists. */
  live?: string;
  repo?: string;
};

const p = (slug: string, file: string) => `/projects/${slug}/${file}.webp`;

// Order is fixed: PlotPerfect, DevHire AI, Savora Feast, NovyFlex.
export const projects: Project[] = [
  {
    slug: "plotperfect",
    title: "PlotPerfect",
    category: "Full Stack Real Estate Platform",
    type: "Professional Internship Project",
    meta: "Grownited Private Limited · February 2026 – April 2026",
    filters: ["Full Stack"],
    description:
      "A MERN real estate platform with property listings, search, inquiries and role-based access.",
    overview:
      "The application provides property listing management, advanced search filters, inquiry handling, and role-based access through responsive React interfaces and RESTful API architecture.",
    problem:
      "Buyers, owners and agents need one place to list, find and enquire about properties, each with the right level of access.",
    approach:
      "A MERN application with a modular architecture: React interfaces on the front, RESTful APIs with structured CRUD operations on the back.",
    features: [
      "Role-based access for buyers, property owners, and agents",
      "Property listing management",
      "Advanced property search and filtering",
      "Property inquiry management",
      "User management",
      "Structured CRUD operations",
      "RESTful API architecture",
      "Responsive React interfaces",
      "Frontend-backend integration",
      "Modular application architecture",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs", "Git"],
    tone: ["oklch(0.6 0.16 250)", "oklch(0.72 0.12 195)"],
    cover: p("plotperfect", "homepage"),
    shots: [
      { src: p("plotperfect", "homepage"), caption: "Real estate homepage", alt: "PlotPerfect homepage with the headline Find Your Dream Home and a property search panel" },
      { src: p("plotperfect", "featured"), caption: "Property categories and featured homes", alt: "PlotPerfect browse by property type and featured listings" },
      { src: p("plotperfect", "property-listings"), caption: "Property listings with search filters", alt: "PlotPerfect listings page with filter sidebar and property cards" },
      { src: p("plotperfect", "cities"), caption: "Post a property and browse by city", alt: "PlotPerfect list your property banner and top cities grid" },
      { src: p("plotperfect", "mobile"), caption: "Mobile layout", alt: "PlotPerfect homepage on a phone", mobile: true },
    ],
    live: "https://plotperfect-frontend.vercel.app/",
    repo: "https://github.com/jig717/PlotPerfect",
  },
  {
    slug: "devhire-ai",
    title: "DevHire AI",
    category: "AI-Powered Career Development Platform",
    type: "Personal Project",
    meta: "July 2026 – Present",
    status: "Ongoing",
    flagship: true,
    filters: ["Full Stack", "AI Applications"],
    description:
      "AI career tools for resumes, ATS checks, interview practice and application tracking.",
    overview:
      "DevHire AI combines modern web technologies and AI integration to provide a centralized career development experience through intelligent career development tools.",
    problem:
      "Job seekers juggle separate tools for resumes, ATS checks, interview practice and application tracking. DevHire AI brings these into one platform.",
    approach:
      "Built with a scalable application structure, reusable UI components and a shared service architecture, with the Gemini API powering the AI features.",
    features: [
      "18 integrated career development modules",
      "AI Resume Builder",
      "ATS Resume Checker",
      "Mock Interview",
      "Job Tracker",
      "Gemini API integration",
      "Reusable UI components",
      "Shared service architecture",
      "Scalable application structure",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Redis", "Gemini API"],
    tone: ["oklch(0.606 0.219 293)", "oklch(0.62 0.19 255)"],
    shots: [],
    repo: "https://github.com/jig717/devhire-ai",
  },
  {
    slug: "savora-feast",
    title: "Savora Feast",
    category: "Food Discovery & Ordering Platform",
    type: "Personal Project",
    filters: ["Frontend", "E-Commerce"],
    description:
      "Food discovery with cuisine filters, search, recommendations and a shopping cart.",
    overview:
      "Savora Feast is designed to provide an engaging browsing experience, from cuisine-based discovery to a shopping cart with pricing and delivery details.",
    problem:
      "Choosing what to eat is slow when menus are long. Savora Feast turns browsing into a quick, visual, scrollable feed.",
    approach:
      "Composed from reusable UI components with responsive layouts, category filtering, search and a slide-over cart.",
    features: [
      "Interactive food discovery interface",
      "Cuisine-based category filtering",
      "Search functionality",
      "Trending food recommendations",
      "Scrollable food discovery interface",
      "Food product cards",
      "Shopping cart interface",
      "Food ratings and pricing displays",
      "Estimated delivery time displays",
      "Responsive layouts",
      "Reusable UI components",
    ],
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Lucide React"],
    tone: ["oklch(0.7 0.18 50)", "oklch(0.8 0.16 80)"],
    cover: p("savora-feast", "homepage"),
    shots: [
      { src: p("savora-feast", "homepage"), caption: "Homepage and hero section", alt: "Savora Feast homepage with search bar, cuisine filters and a featured ramen bowl" },
      { src: p("savora-feast", "food-discovery"), caption: "Food discovery feed", alt: "Savora Feast scrollable feed of dish cards with ratings, prices and delivery times" },
      { src: p("savora-feast", "food-products"), caption: "Trending food cards", alt: "Savora Feast trending section showing food product cards" },
      { src: p("savora-feast", "cart"), caption: "Shopping cart", alt: "Savora Feast cart panel with three dishes, quantities and order total" },
      { src: p("savora-feast", "mobile"), caption: "Mobile layout", alt: "Savora Feast homepage on a phone", mobile: true },
    ],
    live: "https://savorafeast.lovable.app",
    repo: "https://github.com/jig717/savorafeast",
  },
  {
    slug: "novyflex",
    title: "NovyFlex",
    category: "Fashion & Streetwear E-Commerce Platform",
    type: "Personal Project",
    filters: ["Frontend", "E-Commerce"],
    description:
      "A streetwear storefront with product discovery, customisation, a shopping cart and order tracking.",
    overview:
      "NovyFlex combines a modern editorial fashion aesthetic with an engaging digital shopping experience.",
    problem:
      "Streetwear stores often look alike. NovyFlex focuses on a distinctive brand feel and playful ways to discover products.",
    approach:
      "A storefront built from reusable UI components, with dedicated screens for product details, swipe-based discovery, customisation and order tracking.",
    features: [
      "Modern fashion e-commerce storefront",
      "Interactive product discovery",
      "Shopping cart interface",
      "AI clothing exploration interface",
      "Order tracking interface",
      "Newsletter subscription interface",
      "Customer support navigation",
      "Premium fashion branding",
      "Responsive layouts",
      "Reusable UI components",
    ],
    stack: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "Lucide React"],
    tone: ["oklch(0.65 0.22 330)", "oklch(0.6 0.2 285)"],
    cover: p("novyflex", "homepage"),
    shots: [
      { src: p("novyflex", "homepage"), caption: "Fashion storefront homepage", alt: "NovyFlex homepage with the headline Step through the portal and floating product cards" },
      { src: p("novyflex", "collection"), caption: "Product collection", alt: "NovyFlex product grid with hoodies, tees, cargo pants and a bomber jacket" },
      { src: p("novyflex", "product-details"), caption: "Product details", alt: "NovyFlex Shadow Hoodie product page with sizes and add to bag button" },
      { src: p("novyflex", "swipe-shop"), caption: "Clothing exploration interface", alt: "NovyFlex Swipe and Shop screen for exploring clothes one at a time" },
      { src: p("novyflex", "customize"), caption: "Customisation studio", alt: "NovyFlex Design it, Wear it screen with garment picker and colour swatches" },
      { src: p("novyflex", "order-tracking"), caption: "Order tracking", alt: "NovyFlex order tracking form" },
      { src: p("novyflex", "mobile"), caption: "Mobile layout", alt: "NovyFlex homepage on a phone", mobile: true },
    ],
    live: "https://novyflex.lovable.app",
    repo: "https://github.com/jig717/novyflex",
  },

];
