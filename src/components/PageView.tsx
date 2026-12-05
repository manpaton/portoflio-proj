import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Briefcase, Gamepad2, GraduationCap, Heart, Mail, MapPin, Moon, School, ShieldCheck, Snowflake, Tv, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, type PageKey } from "@/i18n/content";
import { useLang } from "./useLang";
import { pageTo } from "./SiteLayout";

function Card({ icon, title, children, i = 0 }: { icon: ReactNode; title: string; children: ReactNode; i?: number }) {
  return (
    <article style={{ animationDelay: `${80 * i + 100}ms` }} className="animate-fade-in rounded-sm border border-border bg-card p-6 transition-colors hover:border-primary/60">
      <div className="mb-4 grid h-11 w-11 place-items-center rounded-sm bg-secondary text-primary">{icon}</div>
      <h3 className="font-display text-lg font-semibold text-card-foreground">{title}</h3>
      <div className="mt-2 text-muted-foreground">{children}</div>
    </article>
  );
}

function Header({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="animate-fade-in mb-10 max-w-2xl">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{intro}</p>
    </div>
  );
}

function Tbd({ label }: { label: string }) {
  return <span className="inline-block rounded-md border border-dashed border-primary/50 bg-primary/5 px-3 py-1 text-sm font-medium text-primary">[{label}]</span>;
}

export function PageView({ page }: { page: PageKey }) {
  const { lang, t } = useLang();

  if (page === "home") {
    const icons = [<MapPin key="a" />, <Snowflake key="b" />, <GraduationCap key="c" />];
    return (
      <section aria-labelledby="h">
        <div className="animate-fade-in max-w-3xl">
          <p className="mb-4 inline-block rounded-sm bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">{t.home.kicker}</p>
          <h1 id="h" className="font-display text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">{t.home.name}</h1>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground">{t.home.lead}</p>
          <Link to={pageTo("education")} params={{ lang }} className="group mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            {t.home.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <dl className="mt-16 grid gap-4 sm:grid-cols-3">
          {t.home.facts.map((f, i) => (
            <div key={f.title} style={{ animationDelay: `${80 * i + 200}ms` }} className="animate-fade-in flex items-center gap-4 rounded-sm border border-border bg-card p-5">
              <span className="text-primary [&>svg]:h-5 [&>svg]:w-5" aria-hidden>{icons[i]}</span>
              <div>
                <dt className="text-sm text-muted-foreground">{f.title}</dt>
                <dd className="font-semibold text-card-foreground">{f.text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  if (page === "achievements") {
    return (
      <section>
        <Header title={t.nav.achievements} intro={t.achievements.intro} />
        <div className="grid gap-6 md:grid-cols-2">
          {t.achievements.items.map((it, i) => (
            <Card key={it.title} i={i} icon={<Trophy />} title={it.title}>{it.text}</Card>
          ))}
        </div>
        <p className="animate-fade-in mt-8 text-muted-foreground">{t.achievements.more}</p>
      </section>
    );
  }

  if (page === "contact") {
    const c = t.contact;
    return (
      <section>
        <Header title={t.nav.contact} intro={c.intro} />
        <div className="grid gap-6 md:grid-cols-2">
          <Card icon={<Mail />} title={c.email}>
            <p className="mb-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary underline-offset-4 hover:underline">{CONTACT_EMAIL}</a>
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              <Mail className="h-4 w-4" aria-hidden /> {c.email}
            </a>
          </Card>
          <Card i={1} icon={<ShieldCheck />} title={c.privacyTitle}>
            <ul className="list-disc space-y-2 pl-5">{c.privacy.map((p) => <li key={p}>{p}</li>)}</ul>
          </Card>
        </div>
      </section>
    );
  }

  const map = {
    education: { d: t.education, icons: [<GraduationCap key="a" />, <School key="b" />] },
    interests: { d: t.interests, icons: [<Gamepad2 key="a" />, <Tv key="b" />, <Moon key="c" />, <Snowflake key="d" />] },
    plans: { d: t.plans, icons: [<Briefcase key="a" />, <Heart key="b" />, <MapPin key="c" />] },
  } as const;
  const { d, icons } = map[page];
  return (
    <section>
      <Header title={t.nav[page]} intro={d.intro} />
      <div className={`grid gap-6 ${d.items.length === 4 ? "sm:grid-cols-2" : d.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {d.items.map((it, i) => (
          <Card key={it.title} i={i} icon={icons[i]} title={it.title}>{it.text}</Card>
        ))}
      </div>
      {page === "education" && (
        <div className="mt-16">
          <h2 className="animate-fade-in mb-6 flex items-center gap-3 font-display text-2xl font-bold text-foreground">
            <BookOpen className="h-6 w-6 text-primary" aria-hidden /> {t.education.subjectsTitle}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {t.education.subjects.map((s, i) => (
              <li key={s.title} style={{ animationDelay: `${40 * i}ms` }} className="animate-fade-in rounded-sm border border-border bg-card p-4 transition-colors hover:border-primary/50">
                <p className="font-semibold text-card-foreground">{s.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
