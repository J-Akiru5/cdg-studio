export type ProjectCategory = "Architecture" | "Interior" | "Detail";

export type Project = {
  slug: string;
  no: string;
  title: string;
  category: ProjectCategory;
  tag: string;
  year: string;
  location: string;
  image: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
  description: string;
};

export type Service = {
  no: string;
  title: string;
  tag: string;
  description: string;
  details: string[];
  note: string;
  preview: string;
  previewAlt: string;
};

export const studio = {
  name: "CAM Design Group",
  wordmark: "CDG",
  descriptor: "Architecture / Interior Design / Print",
  tagline:
    "A considered approach to architectural work, technical documentation and print — shaped around the details that matter.",
  location: "Iloilo, Philippines",
  address:
    "The Palladium, Unit 3G South Wing, Megaworld Blvd., Mandurriao, Iloilo City",
  principal: "Charles Alain L. Matiling",
  founded: "2003",
  email: "camdesigngroup@gmail.com",
  hours: "Open 9AM–5PM",
  status: "Concept prototype · Details to be confirmed",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Printing", href: "/printing" },
  { label: "Selected work", href: "/work" },
  { label: "Studio", href: "/studio" },
];

export type PrintPriceRow = {
  label: string;
  price: string;
  note: string;
};

export type PrintPriceList = {
  id: string;
  size: string;
  subtitle: string;
  rows: PrintPriceRow[];
};

export const printingPrices: PrintPriceList[] = [
  {
    id: "a3",
    size: "A3",
    subtitle: "297 × 420 mm · per page",
    rows: [
      {
        label: "Black & white",
        price: "₱20",
        note: "[₱20/plain sheet] & [₱60/vellum sheet]",
      },
      {
        label: "Colored",
        price: "₱25",
        note: "[₱25/plain sheet] & [₱65/vellum sheet]",
      },
      {
        label: "Half page (colored)",
        price: "₱30",
        note: "[₱30/plain sheet] & [₱75/vellum sheet]",
      },
      {
        label: "Full page (colored)",
        price: "₱60",
        note: "[₱60/sheet] & [₱90/with perspective]",
      },
    ],
  },
  {
    id: "20x30",
    size: "20 × 30",
    subtitle: "Large format · per page",
    rows: [
      {
        label: "Black & white",
        price: "₱40",
        note: "[₱40/sheet] & [₱50/with perspective]",
      },
      {
        label: "Colored",
        price: "₱50",
        note: "[₱50/with small perspective] & [₱90/with medium perspective] & [₱150/with half sheet coverage]",
      },
      {
        label: "Full page (colored)",
        price: "₱250",
        note: "[₱250/with full graphics] & [₱350/with perspective as background]",
      },
      {
        label: "Tracing paper",
        price: "₱90",
        note: "[₱90/sheet] & [₱100/with perspective]",
      },
    ],
  },
];

export const printingContact = {
  address:
    "Second Floor, Maryville Building, Delgado St., 5000 Iloilo City, Western Visayas",
  email: "camdesigngroup@gmail.com",
  phones: ["0908 821 1397", "0917 322 7732"],
  facebook: "https://www.facebook.com/CamDesignGroup",
  facebookLabel: "facebook.com/CamDesignGroup",
  hours: "Open 9AM–5PM · All visitors welcome",
};

export const capabilities = [
  {
    no: "01",
    label: "DESIGN",
    title: "Architectural services",
    description:
      "Concept development, design coordination and architectural documentation.",
    href: "/services",
  },
  {
    no: "02",
    label: "DOCUMENTATION",
    title: "Technical plates",
    description:
      "Clear, organised drawings and technical documents prepared for presentation and use.",
    href: "/services",
  },
  {
    no: "03",
    label: "PRINT",
    title: "Large-format printing",
    description:
      "Plan printing and document reproduction for project teams and design professionals.",
    href: "/printing",
  },
];

export const services: Service[] = [
  {
    no: "01",
    title: "Architectural design",
    tag: "Design / Planning",
    description:
      "Architectural planning and design support, from early concepts through drawing development.",
    details: [
      "Concept development and massing studies",
      "Design coordination across disciplines",
      "Architectural drawing development",
      "Presentation material for review",
    ],
    note: "Exact professional services, scope and deliverables to be confirmed.",
    preview: "/images/preview-design.jpg",
    previewAlt: "Twin glass towers and a retail podium",
  },
  {
    no: "02",
    title: "Technical documentation",
    tag: "Drawings / Plates",
    description:
      "Preparation, organisation and presentation of technical drawings and architectural plates.",
    details: [
      "Drawing sets and sheet organisation",
      "Title blocks, annotation and legends",
      "Presentation plates and portfolios",
      "Revision and issue preparation",
    ],
    note: "Drawing standards, formats and deliverable schedules to be confirmed.",
    preview: "/images/preview-documentation.jpg",
    previewAlt: "Presentation board with stadium elevations and plans",
  },
  {
    no: "03",
    title: "Large-format printing",
    tag: "Plan Printing",
    description:
      "Printing of architectural plans and other large-format documents for project teams and professionals.",
    details: [
      "Plan and drawing printing",
      "Black and white or colour output",
      "Multiple copies and quantity runs",
      "Paper and media selection",
    ],
    note: "A3 and 20 × 30 page rates are listed on the printing page. Confirm paper stock, file setup and turnaround with the print shop.",
    preview: "/images/preview-print.jpg",
    previewAlt: "Large-format presentation board",
  },
  {
    no: "04",
    title: "Document services",
    tag: "Reproduction / Finishing",
    description:
      "Document reproduction and related finishing services, depending on available equipment and offering.",
    details: [
      "Document reproduction and copying",
      "Scanning and digital copies",
      "Folding, binding and finishing",
      "Small-format document handling",
    ],
    note: "Available equipment and finishing options to be confirmed.",
    preview: "/images/preview-documents.jpg",
    previewAlt: "Printed site plans and presentation sheets",
  },
];

export const projects: Project[] = [
  {
    slug: "twin-towers-commercial-frontage",
    no: "001",
    title: "Twin towers / Commercial frontage",
    category: "Architecture",
    tag: "Commercial / Facade",
    year: "—",
    location: "Philippines",
    image: "/images/work-eye-level.jpg",
    alt: "Twin glass towers joined by a skybridge above a retail podium",
    aspect: "portrait",
    description:
      "A commercial frontage study with twin glass towers, a skybridge and a layered retail podium.",
  },
  {
    slug: "church-glass-stone",
    no: "002",
    title: "Church / Glass and stone",
    category: "Architecture",
    tag: "Institutional / Facade",
    year: "—",
    location: "Philippines",
    image: "/images/work-entry-canopy.jpg",
    alt: "Modern church with a glass and stone facade and a slender cross",
    aspect: "portrait",
    description:
      "A church frontage in glass and stone, with a deep entry canopy and a slender cross.",
  },
  {
    slug: "residence-gated-entry",
    no: "003",
    title: "Two-storey residence / Gated entry",
    category: "Architecture",
    tag: "Residential / Massing",
    year: "—",
    location: "Philippines",
    image: "/images/work-residence.jpg",
    alt: "Two-storey residence with a gated entry, pale stone wall and a shaded carport",
    aspect: "landscape",
    description:
      "A two-storey residence with a gated entry, pale stone wall and a shaded carport.",
  },
  {
    slug: "foyer-red-accent",
    no: "004",
    title: "Foyer / Red accent wall",
    category: "Detail",
    tag: "Interior / Foyer",
    year: "—",
    location: "Philippines",
    image: "/images/work-foyer.jpg",
    alt: "Foyer with a red accent wall, warm timber and a sculptural stair",
    aspect: "landscape",
    description:
      "A foyer study in red, warm timber and a sculptural stair.",
  },
  {
    slug: "living-skyline-view",
    no: "005",
    title: "Living and dining / Skyline view",
    category: "Interior",
    tag: "Interior / Living",
    year: "—",
    location: "Philippines",
    image: "/images/work-living.jpg",
    alt: "Living and dining interior opening to a city skyline",
    aspect: "landscape",
    description:
      "A living and dining interior opening to a city skyline.",
  },
  {
    slug: "hotel-lobby-linear-ceiling",
    no: "006",
    title: "Hotel lobby / Linear ceiling",
    category: "Interior",
    tag: "Interior / Hospitality",
    year: "—",
    location: "Philippines",
    image: "/images/work-lobby.jpg",
    alt: "Hotel lobby with a linear illuminated ceiling and a lounge sequence",
    aspect: "landscape",
    description:
      "A hotel lobby with a linear illuminated ceiling and a warm lounge sequence.",
  },
];

export const principles = [
  {
    no: "01",
    title: "Clarity",
    description:
      "Make information easy to understand, navigate and use.",
  },
  {
    no: "02",
    title: "Precision",
    description:
      "Respect the technical details that make a drawing or document reliable.",
  },
  {
    no: "03",
    title: "Consistency",
    description:
      "Bring a dependable standard to every interaction and deliverable.",
  },
  {
    no: "04",
    title: "Craft",
    description:
      "Give the final presentation the same care as the work behind it.",
  },
];

export const processSteps = [
  {
    no: "01",
    title: "Brief",
    description:
      "Understand the project, the drawing, the quantity and the deadline.",
  },
  {
    no: "02",
    title: "Draw",
    description:
      "Develop the design or documentation to the level the work requires.",
  },
  {
    no: "03",
    title: "Refine",
    description:
      "Check, organise and prepare every sheet for its intended purpose.",
  },
  {
    no: "04",
    title: "Deliver",
    description:
      "Print, reproduce or hand over a clean, usable and complete set.",
  },
];

export const specifications = [
  { label: "Paper sizes", value: "A1 · A2 · A3 · To be confirmed" },
  { label: "File formats", value: "PDF · DWG · To be confirmed" },
  { label: "Colour", value: "Black & white · Colour · To be confirmed" },
  { label: "Turnaround", value: "To be confirmed" },
  { label: "Delivery", value: "Pick-up or delivery — to be confirmed" },
];

export const stats = [
  { value: "2003", label: "Founded" },
  { value: "23", label: "Selected projects" },
  { value: "—", label: "Team size" },
];

export type LandingRender = {
  id: string;
  src: string | null;
  alt: string;
  tone: "paper" | "orange" | "ink";
  focus?: string;
};

// Mock-up reference photography. Swap `src` for Sir Charles's renders when supplied.
export const landingRenders: LandingRender[] = [
  {
    id: "01",
    src: "/images/hero-worms-eye.jpg",
    alt: "Low-angle view of twin glass towers joined by a skybridge",
    tone: "paper",
    focus: "48% 45%",
  },
  {
    id: "02",
    src: "/images/hero-01-exterior.jpg",
    alt: "Pale glass tower with a layered roofline and landscaped approach",
    tone: "orange",
    focus: "50% 35%",
  },
  {
    id: "03",
    src: "/images/aerial.jpg",
    alt: "Aerial view of a curved-roof cruise terminal and waterfront",
    tone: "ink",
    focus: "55% 45%",
  },
];

export const contactDetails = [
  {
    label: "Email",
    value: "camdesigngroup@gmail.com",
    note: "Printing and studio inquiries",
  },
  {
    label: "Location",
    value: "Iloilo, Philippines",
    note: "The Palladium, Mandurriao",
  },
  {
    label: "Business hours",
    value: "Open 9AM–5PM",
    note: "Walk-ins welcome",
  },
];
