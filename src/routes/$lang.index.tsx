import { createFileRoute } from "@tanstack/react-router";
import { isLang, content, pageTitle } from "@/i18n/content";
import { PageView } from "@/components/PageView";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const l = isLang(params.lang) ? params.lang : "en";
    return { meta: [{ title: l === "kk" ? pageTitle(l, "home") : `${content[l].siteName} — ${content[l].home.kicker}` }, { name: "description", content: content[l].home.lead }] };
  },
  component: () => <PageView page="home" />,
});
