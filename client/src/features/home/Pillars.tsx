import pillarImg from "../../assets/home/pillarsOfTrustIMG.webp";

const Pillars = () => (
    <div className="lg:pb-25 md:pb-16 sm:pb-14 pb-10 flex-col gap-10 items-start">
      {/* Animated Heading */}
      <h3 className="text-[20px] inline lg:text-[32px] md:text-[30px] sm:text-[24px] border-b-2 border-b-primary font-semibold">
        Pillars of Trust
      </h3>
      <div className="w-full">
        <img
          src={pillarImg}
          width={2560}
          height={1708}
          loading="lazy"
          decoding="async"
          alt="Pillars of Trust"
          className="w-full h-auto"
        />
      </div>
    </div>
);

export default Pillars;
