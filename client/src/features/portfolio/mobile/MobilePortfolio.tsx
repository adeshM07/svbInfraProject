import { Page, Rail, SectionTitle } from "../../../components/mobile/parts";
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
      <Rail>
        {latest.map(([image, name]) => (
          <img key={name} src={image} alt={name} loading="lazy" className="h-auto w-[240px]" />
        ))}
      </Rail>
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
      <ul className="grid grid-cols-2 gap-2">
        {galleryImages.map((image, index) => (
          <li key={index}>
            <img src={image.src} alt={`Gallery ${index + 1}`} loading="lazy" decoding="async" className="h-[170px] w-full rounded-lg object-cover" />
          </li>
        ))}
      </ul>
    </section>
  </Page>
);

export default MobilePortfolio;
