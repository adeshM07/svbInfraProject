import Responsive from "../components/mobile/Responsive";
import MobileHse from "../features/hse/mobile/MobileHse";
import HseHero from "../features/hse/HseHero";
import HseCards from "../features/hse/HseCards";
import HseCommitment from "../features/hse/HseCommitment";
import Seo from "../components/layout/Seo";
import MediaBlock from "../components/ui/MediaBlock";
import { hseBlocks } from "../content/hse";

const Hse = () => {
  
  return (
    <>
      <Seo
        title="Health, Safety & Environmental Practices | SVB Infra Projects"
        description="SVB Infra Projects follows disciplined health, safety, and environmental practices with strong focus on quality control, risk management, and safe site execution."
        path="/hse"
      />
      <Responsive
        mobile={<MobileHse />}
        desktop={
          <>
      <div className="">
        <HseHero />

        <HseCards />

        <HseCommitment />

        <div
          className="mx-auto px-3 sm:px-5 xl:px-30 w-full flex flex-col place-items-center gap-[27px] my-14 md:gap-[150px] lg:gap-[150px] lg:my-[81px] xl:gap-[120px] [@media(min-width:1600px)]:gap-[190px] xl:mb-30"
        >
        {hseBlocks.map((block, index) => (
          <MediaBlock key={block.title} {...block} reverse={index % 2 === 1} />
        ))}
      </div>
      </div>
          </>
        }
      />
    </>
  );
};

export default Hse;
