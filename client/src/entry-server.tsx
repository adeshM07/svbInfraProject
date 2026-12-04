import { StrictMode } from "react";
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./app/App";

export { aliases, pages } from "./config/routes";
export { email, phones, SITE_URL, socials } from "./config/site";
export { serviceAliases, services } from "./content/services";

// Waits for every lazy page, then returns its HTML.
export const render = async (url: string) => {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  return new Response(prelude).text();
};
