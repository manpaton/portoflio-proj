import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { isLang } from "@/i18n/content";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
});
