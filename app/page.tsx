"use client";

import { useEffect, useState } from "react";
import { automations, EMAIL, GITHUB_USER, sites, skills, ui, type Lang, type Project } from "@/lib/content";

function tr(v: string | Record<Lang, string>, lang: Lang) {
  return typeof v === "string" ? v : v[lang];
}

/* Hero: the pipeline drawn the way it looks on an n8n canvas. */
function Pipeline({ lang }: { lang: Lang }) {
  const nodes = [
    { x: 20, y: 95, w: 150, label: lang === "fr" ? "Formulaire web" : "Web form", sub: "webhook" },
    { x: 250, y: 95, w: 130, label: "n8n", sub: lang === "fr" ? "qualifie" : "qualifies" },
    { x: 470, y: 20, w: 160, label: "Google Sheets", sub: lang === "fr" ? "enregistre" : "logs" },
    { x: 470, y: 95, w: 160, label: "Brevo", sub: lang === "fr" ? "envoie l'email" : "sends email" },
    { x: 470, y: 170, w: 160, label: "Telegram", sub: lang === "fr" ? "alerte l'équipe" : "alerts the team" },
  ];
  const paths = [
    "M170 120 L250 120",
    "M380 120 C425 120 425 45 470 45",
    "M380 120 L470 120",
    "M380 120 C425 120 425 195 470 195",
  ];
  return (
    <svg viewBox="0 0 650 240" className="w-full h-auto" role="img"
      aria-label={lang === "fr" ? "Schéma : formulaire web vers n8n, puis Google Sheets, Brevo et Telegram" : "Diagram: web form to n8n, then Google Sheets, Brevo and Telegram"}>
      {paths.map((d, i) => (
        <path key={d} d={d} fill="none" stroke="var(--line)" strokeWidth="2" className="node-lit"
          style={{ ["--lit" as string]: `${0.9 + i * 0.4}s` }} />
      ))}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width={n.w} height="50" rx="10" fill="var(--paper)" stroke="var(--line)" strokeWidth="1.5"
            className={i === 0 ? "" : "node-lit"} style={{ ["--lit" as string]: `${i === 1 ? 0.8 : 1.6 + (i - 2) * 0.4}s` }} />
          <text x={n.x + 14} y={n.y + 22} fontSize="15" fontWeight="600" fill="var(--ink)" fontFamily="Instrument Sans, sans-serif">{n.label}</text>
          <text x={n.x + 14} y={n.y + 40} fontSize="12" fill="var(--slate)" fontFamily="Instrument Sans, sans-serif">{n.sub}</text>
        </g>
      ))}
      {/* First hop then the three branches, each a single pulse. */}
      <circle r="5" fill="var(--saffron)" className="pulse" style={{ offsetPath: `path("${paths[0]}")` }} />
      <circle r="5" fill="var(--saffron)" className="pulse d2" style={{ offsetPath: `path("${paths[1]}")` }} />
      <circle r="5" fill="var(--saffron)" className="pulse d3" style={{ offsetPath: `path("${paths[2]}")` }} />
      <circle r="5" fill="var(--saffron)" className="pulse d4" style={{ offsetPath: `path("${paths[3]}")` }} />
    </svg>
  );
}

function ProjectRow({ p, lang }: { p: Project; lang: Lang }) {
  return (
    <article className="grid gap-4 border-t border-line py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
      <div>
        <h3 className="font-display text-2xl font-semibold leading-tight md:text-[1.75rem]">{tr(p.title, lang)}</h3>
        <p className="mt-1.5 text-slate">{p.kind[lang]}</p>
        {p.links && (
          <ul className="mt-4 space-y-1.5">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer"
                  className="font-medium text-majorelle underline decoration-1 underline-offset-4 hover:decoration-2">
                  {l.label[lang]}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="max-w-[62ch]">
        <p className="text-lg leading-relaxed">{p.summary[lang]}</p>
        <ul className="mt-4 space-y-2 text-[0.98rem] leading-relaxed text-slate">
          {p.points[lang].map((pt) => (
            <li key={pt} className="flex gap-3">
              <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 text-sm text-slate">{s}</span>
          ))}
        </p>
      </div>
    </article>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "fr" || saved === "en") setLang(saved);
      else if (!navigator.language.startsWith("fr")) setLang("en");
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <a href="#top" className="font-display text-lg font-bold">M. Ahmaimou</a>
        <div className="flex items-center gap-1 rounded-full border border-line p-1 text-sm" role="group" aria-label="Langue / Language">
          {(["fr", "en"] as Lang[]).map((l) => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${lang === l ? "bg-ink text-paper" : "text-slate hover:text-ink"}`}>
              {l === "fr" ? "Français" : "English"}
            </button>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="pb-16 pt-10 md:pt-16">
          <h1 className="font-display text-[clamp(2.6rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.02em]">
            Mohamed<br />Ahmaimou
          </h1>
          <p className="mt-5 font-display text-xl font-medium text-majorelle md:text-2xl">{ui.role[lang]}</p>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed md:text-xl">{ui.intro[lang]}</p>
          <p className="mt-3 text-slate">{ui.where[lang]}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${EMAIL}`} className="rounded-full bg-majorelle px-6 py-3 font-semibold text-paper hover:opacity-90">{ui.contact[lang]}</a>
            <a href="#projets" className="rounded-full border border-ink/30 px-6 py-3 font-semibold hover:border-ink">{ui.seeWork[lang]}</a>
          </div>

          <figure className="mt-14 rounded-2xl border border-line p-4 sm:p-8"
            style={{ backgroundImage: "radial-gradient(var(--line) 1px, transparent 1px)", backgroundSize: "18px 18px" }}>
            <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
              <div className="min-w-[560px]"><Pipeline lang={lang} /></div>
            </div>
            <figcaption className="mt-4 max-w-[60ch] text-sm text-slate">{ui.diagramCaption[lang]}</figcaption>
          </figure>
        </section>

        <section id="projets" className="scroll-mt-6 py-12">
          <h2 className="font-display text-4xl font-bold md:text-5xl">{ui.sitesTitle[lang]}</h2>
          <p className="mb-6 mt-3 text-lg text-slate">{ui.sitesLede[lang]}</p>
          {sites.map((p) => <ProjectRow key={tr(p.title, "en")} p={p} lang={lang} />)}
        </section>

        <section className="py-12">
          <h2 className="font-display text-4xl font-bold md:text-5xl">{ui.autoTitle[lang]}</h2>
          <p className="mb-6 mt-3 max-w-[60ch] text-lg text-slate">{ui.autoLede[lang]}</p>
          {automations.map((p) => <ProjectRow key={tr(p.title, "en")} p={p} lang={lang} />)}
        </section>

        <section className="grid gap-10 border-t border-line py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold">{ui.aboutTitle[lang]}</h2>
            {ui.about[lang].map((para) => (
              <p key={para} className="mt-4 max-w-[60ch] leading-relaxed">{para}</p>
            ))}
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">{ui.skillsTitle[lang]}</h2>
            <dl className="mt-4 space-y-4">
              {skills.map((s) => (
                <div key={s.group.en}>
                  <dt className="font-semibold">{s.group[lang]}</dt>
                  <dd className="mt-1 text-slate">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-14">
        <p className="max-w-[30ch] font-display text-3xl font-bold leading-tight md:text-4xl">{ui.footer[lang]}</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${EMAIL}`} className="font-medium text-majorelle underline underline-offset-4">{EMAIL}</a>
          <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="font-medium text-majorelle underline underline-offset-4">GitHub</a>
        </p>
      </footer>
    </div>
  );
}
