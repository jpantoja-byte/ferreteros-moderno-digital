import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Prerender requests paths with a trailing slash; "preserve" avoids a redirect loop.
    trailingSlash: "preserve",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
