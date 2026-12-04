import type { ReactNode } from "react";
import type { ContentBlock } from "../types";
import serviceCardIMG1 from "../assets/services/serviceCardIMG1.webp";
import ESECardIMG1 from "../assets/services/ESECardIMG1.webp";
import ESECardIMG2 from "../assets/services/ESECardIMG2.webp";
import ESECardIMG3 from "../assets/services/ESECardIMG3.webp";
import ESECardIMG4 from "../assets/services/ESECardIMG4.webp";
import serviceCardIMG2 from "../assets/services/serviceCardIMG2.webp";
import REPCardIMG1 from "../assets/services/REPCardIMG1.webp";
import REPCardIMG2 from "../assets/services/REPCardIMG2.webp";
import REPCardIMG3 from "../assets/services/REPCardIMG3.webp";
import REPCardIMG4 from "../assets/services/REPCardIMG4.webp";
import REPCardIMG5 from "../assets/services/REPCardIMG5.webp";
import REPCardIMG6 from "../assets/services/REPCardIMG6.webp";
import serviceCardIMG4 from "../assets/services/serviceCardIMG4.webp";
import DSCardIMG1 from "../assets/services/DSCardIMG1.webp";
import DSCardIMG2 from "../assets/services/DSCardIMG2.webp";
import DSCardIMG3 from "../assets/services/DSCardIMG3.webp";
import serviceCardIMG3 from "../assets/services/serviceCardIMG3.webp";
import SRPCardIMG1 from "../assets/services/SRPCardIMG1.webp";
import SRPCardIMG2 from "../assets/services/SRPCardIMG2.webp";
import SRPCardIMG3 from "../assets/services/SRPCardIMG3.webp";
import SRPCardIMG4 from "../assets/services/SRPCardIMG4.webp";
import SRPCardIMG5 from "../assets/services/SRPCardIMG5.webp";
import SRPCardIMG6 from "../assets/services/SRPCardIMG6.webp";
import SRPCardIMG7 from "../assets/services/SRPCardIMG7.webp";
import SRPCardIMG8 from "../assets/services/SRPCardIMG8.webp";

export type ServiceId = "earth-excavation" | "rock-excavation" | "soil-retention" | "dewatering";

export type Service = {
  id: ServiceId;
  path: string;
  name: string;
  card: string;
  seo: { title: string; description: string };
  headline: ReactNode;
  intro: ReactNode;
  spacedBlocks?: boolean;
  blocks: ContentBlock[];
};

// Order here is the order of the service tabs.
export const services: Service[] = [
  {
    id: "earth-excavation",
    path: "/ese",
    name: "Excavation Soil / Earth",
    card: serviceCardIMG1,
    seo: {
      title: "Excavation & Infrastructure Services | SVB Infra Projects",
      description: "SVB Infra Projects specializes in soil excavation, rock excavation, land development, soil retention systems, and dewatering works for infrastructure projects.",
    },
    headline: (
      <>
      <span className="text-primary">Earth & Soil</span> Excavation
      Services
      </>
    ),
    intro: (
      <>
      Excavation is the first step in construction, preparing the site
      and <br className="hidden md:block" /> foundations for a safe and
      successful project.
      </>
    ),
    spacedBlocks: true,
    blocks: [
      {
        image: { src: ESECardIMG1 },
        title: "Deep Excavation & Transportation",
        points: [
          "Excavate soil for basements and utilities.",
          "Use excavators, trucks, and loaders efficiently.",
          "Ensure slope stability and site safety.",
          "Transport excavated material to approved sites.",
        ],
      },
      {
        image: { src: ESECardIMG2, width: 1400, height: 963 },
        title: "Land Leveling & Compaction",
        points: [
          "Grade surfaces to desired elevation and slope.",
          "Ensure proper drainage and soil uniformity.",
          "Use rollers, graders, and compactors for density.",
          "Prevent settlement and ensure structural stability.",
        ],
      },
      {
        image: { src: ESECardIMG3, width: 1400, height: 963 },
        title: "Controlled Earth Filling",
        points: [
          "Backfill excavated areas with approved materials.",
          "Fill and compact in layers to design levels.",
          "Raise site levels or strengthen subgrade.",
          "Use murram, sand, or suitable soil.",
        ],
      },
      {
        image: { src: ESECardIMG4, width: 1400, height: 963 },
        title: "Building Demolition Works",
        points: [
          "Safely dismantle structures for new developments.",
          "Use hydraulic breakers, excavators, or other demolition.",
          "Sort and dispose of debris per environmental norms.",
          "Minimize dust, noise, and vibration impact.",
        ],
      },
    ],
  },
  {
    id: "rock-excavation",
    path: "/rep",
    name: "Rock Excavation",
    card: serviceCardIMG2,
    seo: {
      title: "Rock Excavation Services in Penagunda Sathya Sai District | SVB Infra Projects",
      description: "SVB Infra Projects provides soil excavation, rock excavation, and infrastructure support services across Andhra Pradesh for industrial, commercial, and large-scale development projects.",
    },
    headline: (
      <>
      <span className="text-primary mr-3">Rock Excavation</span>
      Services
      </>
    ),
    intro: (
      <>
      Rock excavation involves precise removal of hard rock layers to{" "}
      <br className="hidden md:block" />
      prepare the site for safe and stable construction.
      </>
    ),
    blocks: [
      {
        image: { src: REPCardIMG1 },
        title: "Diamond Rope Cutting",
        points: [
          "Use diamond wire saws for controlled rock cutting.",
          "Suitable for confined or sensitive sites.",
          "Ensure smooth, accurate cutting of rock or concrete.",
          "Minimize damage and allow rock reuse.",
        ],
      },
      {
        image: { src: REPCardIMG2, width: 1400, height: 963 },
        title: "Controlled Rock Blasting",
        points: [
          "Use explosives to fracture rock efficiently.",
          "Follow strict safety and environmental guidelines.",
          "Control vibration and fly-rock with charge design.",
          "Ideal for large-scale excavation in rocky terrains.",
        ],
      },
      {
        image: { src: REPCardIMG3, width: 1400, height: 963 },
        title: "Chemical Rock Cutting",
        points: [
          "Use chemical agents to fracture rock safely.",
          "Suitable for urban or sensitive areas.",
          "Environmentally safe with low noise and vibration.",
          "Precise cutting without impacting nearby structures.",
        ],
      },
      {
        image: { src: REPCardIMG4, width: 1400, height: 963 },
        title: "Hydraulic Rock Breakers",
        points: [
          "Use hydraulic pressure to split large rocks.",
          "Provide controlled, low-noise excavation.",
          "Safely remove rock near foundations or utilities.",
          "Portable and adaptable for deep or narrow areas.",
        ],
      },
      {
        image: { src: REPCardIMG5, width: 1400, height: 963 },
        title: "Excavation Rock breaker",
        points: [
          "Use excavator tools to break rock or concrete.",
          "Flexible for selective demolition and excavation.",
          "Cost-effective for medium-scale rock removal.",
          "Skilled technicians ensure safety and precision.",
        ],
      },
      {
        image: { src: REPCardIMG6, width: 1400, height: 963 },
        title: "Excavation Chiselling Method",
        points: [
          "Chisel small rock sections manually or mechanically.",
          "Suitable for precision or limited-access areas.",
          "Labor-intensive but provides controlled excavation.",
          "Common in foundation trimming or utility trenching.",
        ],
      },
    ],
  },
  {
    id: "dewatering",
    path: "/ds",
    name: "Reliable Dewatering System",
    card: serviceCardIMG4,
    seo: {
      title: "Dewatering & Groundwater Control Services | SVB Infra Projects",
      description: "Well point, deep well and automated dewatering systems that keep excavation sites dry and safe, by SVB Infra Projects.",
    },
    headline: (
      <>
      <span className="text-primary">Dewatering & Groundwater </span>{" "}
      <br /> Control Services
      </>
    ),
    intro: (
      <>
      Dewatering involves controlled removal of groundwater to maintain
      dry and safe  excavation sites, protecting foundations and
      ensuring smooth construction operations.
      </>
    ),
    blocks: [
      {
        image: { src: DSCardIMG1 },
        title: "Well Point System",
        points: [
          "Use vacuum pumps to remove groundwater.",
          "Control water levels during shallow excavations.",
          "Enable dry conditions and prevent soil instability.",
          "Quick setup, suitable for sandy or loose soils.",
        ],
      },
      {
        image: { src: DSCardIMG2, width: 1400, height: 963 },
        title: "Deep Well System",
        points: [
          "Install deep wells with submersible pumps.",
          "Efficiently handle large volumes of groundwater.",
          "Used in basements, shafts, or deep foundations.",
          "Ensures long-term dewatering for complex sites.",
        ],
      },
      {
        image: { src: DSCardIMG3, width: 1400, height: 963 },
        title: "Automated Dewatering System",
        points: [
          "Use sensors and automated pumps for groundwater.",
          "Monitor water levels in real-time with less manpower.",
          "Energy-efficient and adaptable to site conditions.",
          "Maintain dry and safe excavation zones consistently.",
        ],
      },
    ],
  },
  {
    id: "soil-retention",
    path: "/srp",
    name: "Soil Retention System",
    card: serviceCardIMG3,
    seo: {
      title: "Soil Retention & Stabilization Services | SVB Infra Projects",
      description: "Micro piling, sheet piling, RCC piling, soil nailing, shotcreting, grouting, weep holes and rock anchors by SVB Infra Projects.",
    },
    headline: (
      <>
      <span className="text-primary">
      Soil Retention & Stabilization
      </span>
      <br /> Services
      </>
    ),
    intro: (
      <>
      Soil retention ensures slope stability and structural support by
      strengthening soil,  preventing collapse, and maintaining
      long-term safety for construction sites.
      </>
    ),
    blocks: [
      {
        image: { src: SRPCardIMG1 },
        title: "Micro Piling",
        points: [
          "Use small-diameter piles to strengthen foundations.",
          "Install in confined areas with minimal vibration.",
          "Common in retrofitting and slope stabilization.",
          "Transfer loads to deeper, stable soils.",
        ],
      },
      {
        image: { src: SRPCardIMG2, width: 1400, height: 963 },
        title: "Sheet Piling",
        points: [
          "Use interlocking sheets to form retaining walls.",
          "Prevent soil collapse in deep excavations.",
          "Reusable, temporary or permanent support.",
          "Quick installation for tight timelines.",
        ],
      },
      {
        image: { src: SRPCardIMG3, width: 1400, height: 963 },
        title: "RCC Piling",
        points: [
          "Use concrete piles for load-bearing support.",
          "Transfer heavy loads to deep stable soil.",
          "Ensure minimal settlement and stable foundations.",
          "Common in bridges, towers, and industrial projects.",
        ],
      },
      {
        image: { src: SRPCardIMG4, width: 1400, height: 963 },
        title: "Soil Nailing",
        points: [
          "Reinforce slopes by inserting steel nails into soil.",
          "Stabilize excavations and prevent landslides.",
          "Cost-effective for temporary or permanent use.",
          "Combine with shotcrete for added strength.",
        ],
      },
      {
        image: { src: SRPCardIMG5, width: 1400, height: 963 },
        title: "Shotcreting",
        points: [
          "Spray concrete onto soil and rock under high pressure.",
          "Provide instant protective and stabilizing layer.",
          "Used with soil nailing for retaining structures.",
          "Increase durability of excavation faces.",
        ],
      },
      {
        image: { src: SRPCardIMG6, width: 1400, height: 963 },
        title: "Grouting",
        points: [
          "Inject cement or chemical mixtures into soil or rock.",
          "Increase density, strength, and reduce permeability.",
          "Control water seepage and stabilize weak soil.",
          "Customizable for soil type and project needs.",
        ],
      },
      {
        image: { src: SRPCardIMG7, width: 1400, height: 963 },
        title: "Weep Holes",
        points: [
          "Add small drainage openings in retaining walls.",
          "Essential for long-term soil retention.",
          "Increase wall stability and longevity.",
          "Prevent hydrostatic pressure buildup.",
        ],
      },
      {
        image: { src: SRPCardIMG8, width: 1400, height: 963 },
        title: "PT & Rock Anchors",
        points: [
          "Use post-tensioned anchors to stabilize excavations.",
          "Transfer load to stable rock or soil layers.",
          "Allow adjustable tensioning for monitoring.",
          "Common in tunnels, bridges, and high walls.",
        ],
      },
    ],
  },
];

export const getService = (id: ServiceId) => {
  const service = services.find((item) => item.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
};

// Order of the cards on the Services page.
const cardOrder: ServiceId[] = ["earth-excavation", "rock-excavation", "soil-retention", "dewatering"];
export const serviceCards = cardOrder.map(getService);

// Extra addresses that have always shown the same page.
export const serviceAliases: Record<string, ServiceId> = {
  "/services/mass-earth-excavation-2": "earth-excavation",
  "/services/mass-rock-excavation": "rock-excavation",
};
