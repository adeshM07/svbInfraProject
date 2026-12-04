import { SITE_URL } from "../../config/site";

// React 19 moves these tags into <head>.
const Seo = ({ title, description, path, noindex = false }) => (
  <>
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
    {path && <link rel="canonical" href={`${SITE_URL}${path}`} />}
    {noindex && <meta name="robots" content="noindex" />}
  </>
);

export default Seo;
