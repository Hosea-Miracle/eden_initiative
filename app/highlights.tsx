"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Plus, Minus } from "lucide-react";
import { themes } from "./content";

const stories = [
  {
    img: "solar",
    tag: "Environment. Climate. Energy.",
    lines: ["A just energy", "transition", "for Africa."],
    desc: "EDEN is a Nigerian think tank advancing clean energy and climate action through research, education and policy advocacy.",
    links: [
      ["Explore our work", "/work/"],
      ["Partner with us", "/partner/"],
    ],
  },
  {
    img: "team",
    tag: "Research & education",
    lines: ["Energy and", "climate policy", "explained."],
    desc: "Explore the questions behind electricity access, climate pledges and the costs of a changing energy system.",
    links: [
      ["Knowledge Hub", "/knowledge/"],
      ["Our focus areas", "/focus/"],
    ],
  },
  {
    img: "people",
    tag: "Community action",
    lines: ["Local voices", "in energy", "decisions."],
    desc: "Residents can help shape energy projects by identifying local needs and deciding how to measure progress.",
    links: [
      ["Explore projects", "/projects/"],
      ["Volunteer", "/volunteer/"],
    ],
  },
];
export function Hero() {
  const [index, change] = useState(0),
    story = stories[index];
  return (
    <section
      className="hero"
      aria-label="EDEN highlights"
      aria-roledescription="carousel"
    >
      <div className="hero-art" aria-hidden="true">
        <img
          key={story.img}
          className={"back " + story.img}
          src={"/assets/" + story.img + ".webp"}
          srcSet={
            story.img === "solar"
              ? "/optimized/solar-1200.webp 1200w, /optimized/solar-2022.webp 2022w"
              : undefined
          }
          sizes={story.img === "solar" ? "100vw" : undefined}
          width={story.img === "solar" ? 2022 : 764}
          height={story.img === "solar" ? 778 : 508}
          alt=""
          fetchPriority="high"
        />
        <svg className="sweep" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path fill="var(--teal)" d="M0 0H94C10 32 -10 83 100 100H0Z" />
          <path fill="var(--gold)" d="M0 0H94C52 16 26 36.75 24.25 55.625Q23.5 66 19 76L0 100Z" />
          <path fill="var(--ivory)" d="M0 0H78C10 32 -9 74 65 100H0Z" />
        </svg>
      </div>
      <div className="wrap story">
        <div aria-live="polite" aria-atomic="true">
          <div className="eyebrow">{story.tag}</div>
          <h1>
            {story.lines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p>{story.desc}</p>
          <div className="actions">
            {story.links.map(([title, url], i) => (
              <a
                className={"btn " + (i ? "borderbtn" : "green")}
                key={url}
                href={url}
              >
                {title}
                {!i && <ArrowRight size={19} aria-hidden="true" />}
              </a>
            ))}
          </div>
        </div>
        <div className="slider">
          <div className="flex gap-3">
            {[-1, 1].map((n) => (
              <button
                className="round"
                key={n}
                aria-label={n < 0 ? "Previous slide" : "Next slide"}
                onClick={() =>
                  change((index + n + stories.length) % stories.length)
                }
              >
                {n < 0 ? <ArrowLeft size={20} /> : <ArrowRight size={20} />}
              </button>
            ))}
          </div>
          <span aria-hidden="true">0{index + 1}</span>
          <div className="markers">
            {stories.map((s, i) => (
              <button
                key={s.tag}
                onClick={() => change(i)}
                aria-label={"Show " + s.tag}
                aria-pressed={i === index}
              />
            ))}
          </div>
          <span aria-hidden="true">0{stories.length}</span>
        </div>
      </div>
    </section>
  );
}
export function Focus() {
  const [current, set] = useState(0);
  return (
    <section className="wrap split pad">
      <div className="editorial">
        <img
          src="/assets/forest.webp"
          alt="Illustrative aerial view of a river winding through a forest"
          loading="lazy"
        />
      </div>
      <div>
        <div className="eyebrow">Our focus areas</div>
        <h2>Energy and climate in Africa</h2>
        {themes.map((t, i) => (
          <div key={t.short} className="accordion">
            <button
              aria-expanded={current === i}
              onClick={() => set(current === i ? -1 : i)}
            >
              {t.short}
              {current === i ? <Minus /> : <Plus />}
            </button>
            {current === i && (
              <div>
                <p>{t.text}</p>
                <a className="uline" href={"/knowledge/?topic=" + i}>
                  Explore this topic
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
