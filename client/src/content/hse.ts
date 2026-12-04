import type { ContentBlock } from "../types";
import infoCardIMG1 from "../assets/hse/infoCardIMG1.webp";
import infoCardIMG2 from "../assets/hse/infoCardIMG2.webp";

export const hseBlocks: ContentBlock[] = [
      {
        image: { src: infoCardIMG1, width: 1400, height: 933 },
        title: "Commitment to health & safety",
        points: [
          "Setting out of corner benchmarks",
          "Surveying ground levels",
          "Surveying top levels",
          "Excavation to approved depth",
          "Dressing of loose soil",
          "Making up to the cut-off level",
        ],
      },
      {
        image: { src: infoCardIMG2, width: 1400, height: 987 },
        title: "Monitoring & risk management",
        points: [
          "Continuous monitoring to ensure a safe environment.",
          "Health and Safety Managers oversee site operations.",
          "Inspections and talks promote safety awareness.",
          "Real-time risk assessments identify hazards early.",
          "We take corrective actions promptly to ensure safety.",
        ],
      },
      {
        image: { src: infoCardIMG1, width: 1400, height: 933 },
        title: "Certified Equipment operators",
        points: [
          "Certified operators handle machinery safely.",
          "Training keeps operators updated on safety.",
          "Third-party inspections ensure compliance.",
          "Measures maintain safe, smooth operations.",
        ],
      },
      {
        image: { src: infoCardIMG2, width: 1400, height: 987 },
        title: "Compliance & Adaptability",
        points: [
          "Follow site HSE guidelines and safety policies.",
          "Audits ensure legal and operational compliance.",
          "Teams adapt to changing site conditions.",
          "Practices ensure safe, efficient, risk-free operations.",
        ],
      },
];
