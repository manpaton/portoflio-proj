import { useParams } from "@tanstack/react-router";
import { content, isLang, type Lang } from "@/i18n/content";

export function useLang(): { lang: Lang; t: (typeof content)[Lang] } {
  const params = useParams({ strict: false }) as { lang?: string };
  const lang: Lang = params.lang && isLang(params.lang) ? params.lang : "en";
  return { lang, t: content[lang] };
}
