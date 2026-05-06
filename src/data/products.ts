import schoolDesk from "@/assets/p-school-desk.jpg";
import teacherDesk from "@/assets/p-teacher-desk.jpg";
import officeChair from "@/assets/p-office-chair.jpg";
import filing from "@/assets/p-filing.jpg";
import catSchool from "@/assets/cat-school.jpg";
import catOffice from "@/assets/cat-office.jpg";
import catChurch from "@/assets/cat-church.jpg";
import catBoardroom from "@/assets/cat-boardroom.jpg";
import catReception from "@/assets/cat-reception.jpg";
import catIndustrial from "@/assets/cat-industrial.jpg";

export type Category = {
  slug: string;
  name: string;
  image: string;
  blurb: string;
};

export const categories: Category[] = [
  { slug: "school-desks", name: "School Desks", image: catSchool, blurb: "Durable single & double desks built for daily classroom use." },
  { slug: "office-furniture", name: "Office Furniture", image: catOffice, blurb: "Executive desks, workstations and storage built for performance." },
  { slug: "church-furniture", name: "Church Furniture", image: catChurch, blurb: "Solid hardwood pews, pulpits and seating crafted to inspire." },
  { slug: "boardroom", name: "Boardroom Furniture", image: catBoardroom, blurb: "Premium boardroom tables and executive seating for leaders." },
  { slug: "reception", name: "Reception Furniture", image: catReception, blurb: "Welcoming reception desks and lounge seating that impress." },
  { slug: "industrial", name: "Industrial Furniture", image: catIndustrial, blurb: "Heavy-duty workbenches, racking and workshop solutions." },
];

export type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  dimensions: string;
  material: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: "single-school-desk",
    code: "SGX-SD-101",
    name: "Single Student School Desk",
    category: "school-desks",
    image: schoolDesk,
    description: "A durable single-seater school desk and matching chair, engineered for years of daily classroom use. Smooth hardwood finish with reinforced steel bracing.",
    features: ["Solid hardwood top", "Reinforced steel frame", "Anti-slip rubber feet", "Easy-clean finish"],
    dimensions: "600 × 450 × 760 mm",
    material: "Hardwood + powder-coated steel",
    featured: true,
  },
  {
    id: "executive-teacher-desk",
    code: "SGX-TD-220",
    name: "Executive Teacher Desk",
    category: "school-desks",
    image: teacherDesk,
    description: "Premium executive teacher desk with twin pedestals and lockable drawers. Built to anchor any classroom or staff office with professional presence.",
    features: ["Twin pedestal storage", "5 lockable drawers each side", "Cable management cutout", "Scratch-resistant top"],
    dimensions: "1600 × 750 × 760 mm",
    material: "Engineered hardwood + steel frame",
    featured: true,
  },
  {
    id: "ergonomic-office-chair",
    code: "SGX-OC-310",
    name: "Ergonomic Executive Office Chair",
    category: "office-furniture",
    image: officeChair,
    description: "High-back mesh executive chair with adjustable headrest, lumbar support and chrome base. Designed for long working days in comfort.",
    features: ["Breathable mesh back", "Adjustable headrest & lumbar", "Class-4 gas lift", "Chrome 5-star base"],
    dimensions: "650 × 650 × 1180–1280 mm",
    material: "Mesh, PU foam, chromed steel",
    featured: true,
  },
  {
    id: "steel-filing-cabinet",
    code: "SGX-FC-405",
    name: "5-Drawer Steel Filing Cabinet",
    category: "office-furniture",
    image: filing,
    description: "Heavy-gauge steel filing cabinet with 5 anti-tilt drawers and central locking system — perfect for offices, schools and institutions.",
    features: ["Heavy-gauge steel", "Central locking", "Anti-tilt drawers", "Powder-coated finish"],
    dimensions: "470 × 620 × 1320 mm",
    material: "Powder-coated steel",
    featured: true,
  },
  {
    id: "boardroom-table",
    code: "SGX-BR-510",
    name: "Executive Boardroom Table",
    category: "boardroom",
    image: catBoardroom,
    description: "Statement boardroom table with integrated cable management, seating up to 12. Available in custom lengths and finishes.",
    features: ["Seats 8–14", "Integrated power cutouts", "Custom lengths", "Premium veneer finishes"],
    dimensions: "3600 × 1400 × 760 mm",
    material: "Engineered wood + veneer",
  },
  {
    id: "reception-desk",
    code: "SGX-RC-602",
    name: "Premium Reception Desk",
    category: "reception",
    image: catReception,
    description: "Modern modular reception desk with LED accent lighting and brand panel — make every first impression count.",
    features: ["Modular design", "LED accent lighting", "Brand logo panel", "Storage drawers"],
    dimensions: "2400 × 800 × 1100 mm",
    material: "MDF + acrylic + steel",
  },
  {
    id: "church-pew",
    code: "SGX-CH-701",
    name: "Hardwood Church Pew",
    category: "church-furniture",
    image: catChurch,
    description: "Traditional solid hardwood church pew with contoured seating for comfort during long services.",
    features: ["Solid hardwood", "Contoured seat", "Custom lengths", "Hand-finished"],
    dimensions: "Custom (per row length)",
    material: "Solid hardwood",
  },
  {
    id: "industrial-workbench",
    code: "SGX-IN-810",
    name: "Heavy-Duty Industrial Workbench",
    category: "industrial",
    image: catIndustrial,
    description: "Reinforced steel workbench with hardwood top — built for workshops, labs and production lines.",
    features: ["Reinforced steel frame", "Hardwood top", "500 kg load rating", "Optional pegboard"],
    dimensions: "1800 × 750 × 850 mm",
    material: "Steel + hardwood",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
