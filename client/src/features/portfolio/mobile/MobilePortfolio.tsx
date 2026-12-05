import { Page, SectionTitle } from "../../../components/mobile/parts";
import Marquee from "../../../components/ui/Marquee";
import { galleryImages } from "../../../content/gallery";
import ongoing from "../../../assets/portfolio/ongoingCard.webp";
import rating from "../../../assets/portfolio/potfolioReviewIMG.webp";
import purva from "../../../assets/projects/globalCard1.webp";
import markSquare from "../../../assets/projects/globalCard2.webp";
import bcm from "../../../assets/projects/globalCard3.webp";
import bmrcl from "../../../assets/projects/globalCard14.webp";
import mythri from "../../../assets/projects/globalCard5.png";
import alfara from "../../../assets/projects/globalCard4.webp";
import underground from "../../../assets/projects/globalCard8.webp";

const latest = [
  [purva, "Purva Aerocity"],
  [markSquare, "Mark Square"],
  [alfara, "Alfara Infra Project"],
  [bmrcl, "BMRCL Metro"],
  [mythri, "Mytri Housing"],
  [underground, "Metro Rail underground"],
];

// Staggered gallery: tiles of mixed heights (height for a width of 1), each one added to the
// shorter of the two columns so neighbours do not line up and both columns end close together.
const shapes = [
  ["aspect-[2/3]", 1.5],
  ["aspect-square", 1],
  ["aspect-[4/5]", 1.25],
  ["aspect-[4/3]", 0.75],
  ["aspect-[9/16]", 1.78],
  ["aspect-[3/4]", 1.33],
  ["aspect-[5/4]", 0.8],
] as const;

const columns = galleryImages.reduce(
  (result, image, index) => {
    const [shape, height] = shapes[index % shapes.length]!;
    const column = result[0]!.height <= result[1]!.height ? result[0]! : result[1]!;
    column.tiles.push({ src: image.src, number: index + 1, shape });
    column.height += height;
    return result;
  },
  [0, 1].map(() => ({ height: 0, tiles: [] as { src: string; number: number; shape: string }[] })),
);

const MobilePortfolio = () => (
  <Page>
    <section className="flex flex-col gap-3.5 px-5 py-8">
      <p className="fontMon self-start border-b-2 border-primary text-lg font-semibold">Our Ongoing projects</p>
      <h1 className="fontMon text-[32px] font-extrabold leading-tight">
        Innovation That Strengthens <span className="text-(--primary-hover)">Infrastructure</span>
      </h1>
      <p>Experience our proven track record through our diverse portfolio.</p>
      <div className="grid grid-cols-2 gap-3">
        <img src={ongoing} alt="PPPL, 2025" className="h-auto w-full" />
        <img src={bcm} alt="BCM Panacha, 2025" className="h-auto w-full" />
      </div>
    </section>

    <section className="flex flex-col gap-4 bg-white py-8">
      <SectionTitle className="mx-5">Our Latest Projects</SectionTitle>
      {/* moves by itself and holds still while a finger is on it */}
      <div className="no-scrollbar pause-on-touch w-full overflow-hidden">
        <Marquee duration={30} groupClassName="gap-3 pr-3">
          {latest.map(([image, name]) => (
            <img key={name} src={image} alt={name} className="h-auto w-[240px] shrink-0" />
          ))}
        </Marquee>
      </div>
    </section>

    <section className="flex flex-col gap-3.5 px-5 py-8">
      <SectionTitle>Reviews and Ratings</SectionTitle>
      <h3 className="fontMon text-[28px] font-extrabold leading-tight">
        Industry <span className="text-(--primary-hover)">Trusted Feedback</span>
      </h3>
      <p>Real feedback from clients who rely on our expertise for excavation, rock work, soil retention and dewatering services.</p>
      <img src={rating} alt="Customer satisfaction rating" loading="lazy" className="h-auto w-full" />
    </section>

    <section id="gallery" className="flex flex-col gap-3.5 bg-white px-4 pb-10 pt-8">
      <SectionTitle className="mx-1">Gallery</SectionTitle>
      <h3 className="fontMon mx-1 text-[28px] font-extrabold leading-tight">
        Our <span className="text-(--primary-hover)">Work,</span> Captured in Action
      </h3>
      <div className="grid grid-cols-2 items-start gap-2">
        {columns.map((column, side) => (
          <ul key={side} className="flex flex-col gap-2">
            {column.tiles.map((tile) => (
              <li key={tile.number}>
                <img src={tile.src} alt={`Gallery ${tile.number}`} loading="lazy" decoding="async" className={`block w-full rounded-xl object-cover ${tile.shape}`} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  </Page>
);

export default MobilePortfolio;
