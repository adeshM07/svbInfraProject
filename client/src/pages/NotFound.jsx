import Seo from "../component/common/Seo";
import ButtonLink from "../component/common/ButtonLink";

const NotFound = () => {
  return (
    <>
      <Seo title="Page Not Found | SVB Infra Projects" noindex />
      <div className="min-h-[70vh] px-3 sm:px-5 xl:px-30 pt-32 pb-20 flex flex-col items-start justify-center gap-5">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Page <span className="text-primary">Not Found</span>
        </h1>
        <p className="text-base md:text-lg">
          The page you are looking for does not exist or has been moved.
        </p>
        <ButtonLink to="/" text="Back to Home" />
      </div>
    </>
  );
};

export default NotFound;
