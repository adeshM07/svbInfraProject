import HighlightsIntro from "./HighlightsIntro";
import HighlightsGrid from "./HighlightsGrid";


const Highlights = () => {
  return (
    <div className="flex flex-col gap-[80px]">
      <HighlightsIntro />

      <HighlightsGrid />
    </div>
  );
};

export default Highlights;
