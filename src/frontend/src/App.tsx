import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeams } from "@/hooks/useTeams";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const StandingsPage = lazy(() => import("@/pages/StandingsPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));

function PageLoader() {
  return (
    <div className="space-y-4 py-8">
      <Skeleton className="h-10 w-48 bg-muted/30" />
      <Skeleton className="h-64 w-full bg-muted/20" />
      <Skeleton className="h-40 w-full bg-muted/20" />
    </div>
  );
}

/** Mounts useTeams once at the root so all pages see backend-backed team data. */
function TeamsBootstrap() {
  useTeams();
  return null;
}

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <TeamsBootstrap />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const standingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: StandingsPage,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminPage,
});

const routeTree = rootRoute.addChildren([standingsRoute, adminRoute]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
