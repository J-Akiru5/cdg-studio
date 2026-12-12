export type ProjectCategory =
  | "Architecture"
  | "Documentation"
  | "Print"
  | "Detail";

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
  descriptor: "Architecture / Design / Print",
  tagline:
    "A considered approach to architectural work, technical documentation and print — shaped around the details that matter.",
  location: "Iloilo, Philippines",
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
  facebook: "facebook.com/camdesign",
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
    previewAlt: "Angular white building against a pale sky",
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
    previewAlt: "Hand drafting architectural plans at a desk",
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
    previewAlt: "Notebook and pen on a warm wooden desk",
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
    previewAlt: "Hand signing printed documents with a pen",
  },
];

export const projects: Project[] = [
  {
    slug: "study-in-proportion",
    no: "001",
    title: "Built form / Study in proportion",
    category: "Architecture",
    tag: "Form / Massing",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-01.jpg",
    alt: "Angular white building with a folded facade against a pale sky",
    aspect: "portrait",
    description:
      "A study in massing, proportion and quiet geometry.",
  },
  {
    slug: "material-light-structure",
    no: "002",
    title: "Material / Light / Structure",
    category: "Detail",
    tag: "Interior / Detail",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-02.jpg",
    alt: "Corridor framed in black steel and glass, with warm light beyond",
    aspect: "landscape",
    description:
      "An interior study of frame, threshold and changing light.",
  },
  {
    slug: "lines-that-define-a-place",
    no: "003",
    title: "Lines that define a place",
    category: "Architecture",
    tag: "Space / Sequence",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-03.jpg",
    alt: "White arched corridor with a long sequence of receding arches",
    aspect: "portrait",
    description:
      "A study in repetition, rhythm and the sequence of arrival.",
  },
  {
    slug: "drawing-set-01",
    no: "004",
    title: "Sheets / Drawing set 01",
    category: "Documentation",
    tag: "Drawings / Plates",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-04.jpg",
    alt: "Architect hand drafting a floor plan on paper",
    aspect: "landscape",
    description:
      "A documentation study in line weight, annotation and sheet order.",
  },
  {
    slug: "reproduction-paper-study",
    no: "005",
    title: "Reproduction / Paper study",
    category: "Print",
    tag: "Print / Finishing",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-05.jpg",
    alt: "Open notebook and fountain pen on a wooden desk",
    aspect: "landscape",
    description:
      "A print study in paper stock, ink and the quiet weight of a finished document.",
  },
  {
    slug: "a-quieter-room",
    no: "006",
    title: "Interior / A quieter room",
    category: "Detail",
    tag: "Light / Material",
    year: "—",
    location: "To be confirmed",
    image: "/images/work-06.jpg",
    alt: "Pale studio lounge with soft seating, a green sofa and a sculptural floor lamp",
    aspect: "landscape",
    description:
      "A study of daylight, surface and the everyday life of a room.",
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
  { value: "—", label: "Years active" },
  { value: "—", label: "Projects" },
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
    src: "/images/work-03.jpg",
    alt: "White arched corridor with repeating ribs and a stone stair",
    tone: "paper",
    focus: "50% 52%",
  },
  {
    id: "02",
    src: "/images/work-02.jpg",
    alt: "Glass-walled office corridor with black steel frames and pendant lighting",
    tone: "orange",
    focus: "58% 50%",
  },
  {
    id: "03",
    src: "/images/work-01.jpg",
    alt: "Angular white facade with a glazed atrium and folded roof",
    tone: "ink",
    focus: "62% 58%",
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
    note: "Maryville Building, Delgado St.",
  },
  {
    label: "Business hours",
    value: "Open 9AM–5PM",
    note: "Walk-ins welcome",
  },
];
