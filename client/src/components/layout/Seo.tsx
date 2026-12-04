import { SITE_URL } from "../../config/site";

// React 19 moves these tags into <head>.
type SeoProps = {
  title: string;
  description?: string;
  path?: string;
  noindex?: boolean;
};

const Seo = ({ title, description, path, noindex = false }: SeoProps) => (
  <>
    <title>{title}</title>
    {description && <meta name="description" content={description} />}
    {path && <link rel="canonical" href={`${SITE_URL}${path}`} />}
    {noindex && <meta name="robots" content="noindex" />}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="SVB Infra Projects" />
    <meta property="og:title" content={title} />
    {description && <meta property="og:description" content={description} />}
    {path && <meta property="og:url" content={`${SITE_URL}${path}`} />}
    <meta property="og:image" content={`${SITE_URL}/svbUrlLogo.png`} />
    <meta name="twitter:card" content="summary" />
  </>
);

export default Seo;
