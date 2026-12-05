import { createFileRoute } from "@tanstack/react-router";
import { isLang, pageTitle } from "@/i18n/content";
import { PageView } from "@/components/PageView";

export const Route = createFileRoute("/$lang/education")({
  head: ({ params }) => ({ meta: [{ title: pageTitle(isLang(params.lang) ? params.lang : "en", "education") }] }),
  component: () => <PageView page="education" />,
});
