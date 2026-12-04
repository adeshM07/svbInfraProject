import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Button from "../component/common/Button";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | SVB Infra Projects</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="min-h-[70vh] px-3 sm:px-5 xl:px-30 pt-32 pb-20 flex flex-col items-start justify-center gap-5">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Page <span className="text-primary">Not Found</span>
        </h1>
        <p className="text-base md:text-lg">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/">
          <Button text="Back to Home" />
        </Link>
      </div>
    </>
  );
};

export default NotFound;
