import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";

import { applications, categories, customers, link, services, steps } from "@/lib/site-content";

import { btnPrimary, container, Eyebrow, TextLink } from "./shared";

/* 5. How an order works: a plotter path with four stops, stepping up and down. */
export function Process() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-sky py-20 lg:py-28">
      <div className={container}>
        <Eyebrow>Four steps</Eyebrow>
        <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">How an order works</h2>

        <ol className="relative mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="absolute left-7 top-0 h-full border-l-2 border-dashed border-primary/40 lg:left-0 lg:top-7 lg:h-0 lg:w-full lg:border-l-0 lg:border-t-2"
          />
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`relative pl-20 lg:pl-0 ${i % 2 === 1 ? "lg:mt-16" : ""}`}
            >
              <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full bg-card font-display text-2xl font-extrabold text-primary ring-2 ring-primary/40 lg:static">
                {i + 1}
              </span>
              <div className="rounded-3xl bg-card p-6 lg:mt-6">
                <h3 className="text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 6. What we make: a catalog index, one wide row per family. */
export function WhatWeMake() {
  return (
    <section className="py-20 lg:py-28">
      <div className={container}>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Eyebrow>What we make</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              Decals and vinyl lettering
            </h2>
          </div>
          <p className="text-lg text-muted-foreground lg:text-right">
            Printed decals sized to a surface, and cut lettering with no background.
          </p>
        </div>

        <div className="mt-10 border-t-2 border-foreground/15">
          {categories.map((c, i) => (
            <article
              key={c.name}
              className="grid gap-6 border-b-2 border-foreground/15 py-8 md:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[11rem_minmax(0,0.9fr)_minmax(0,1.3fr)] lg:items-center lg:gap-10"
            >
              <a href={c.href} className="block w-36 lg:w-44" tabIndex={-1} aria-hidden>
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={876}
                  className={`sticker aspect-square w-full rounded-full object-cover transition-transform duration-300 hover:rotate-0 ${i % 2 === 0 ? "-rotate-6" : "rotate-6"}`}
                />
              </a>
              <div>
                <p className="font-display text-sm font-bold text-primary">0{i + 1}</p>
                <h3 className="mt-1 text-3xl font-extrabold">
                  <a href={c.href} className="hover:text-primary">
                    {c.name}
                  </a>
                </h3>
                <p className="mt-2 text-muted-foreground">{c.text}</p>
              </div>
              <div className="md:col-span-2 lg:col-span-1">
                <ul className="flex flex-wrap gap-2">
                  {c.items.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="inline-flex rounded-full border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:bg-secondary"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
                <TextLink href={c.href} className="mt-4 text-sm">
                  {c.all}
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7. Applications: a sideways rail you can flick through. */
export function Applications() {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section id="applications" className="scroll-mt-24 overflow-hidden bg-sun-soft py-20 lg:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Shop by application</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">Where decals go to work</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Scroll applications back"
              className="grid h-12 w-12 place-items-center rounded-full border-2 border-primary/30 bg-card transition-colors hover:border-primary"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Scroll applications forward"
              className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:translate-x-0.5"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={rail}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        style={{
          paddingInline: "max(1.25rem, calc((100vw - 1240px) / 2 + 2rem))",
          scrollPaddingInline: "max(1.25rem, calc((100vw - 1240px) / 2 + 2rem))",
        }}
      >
        {applications.map((a, i) => (
          <li key={a.name} className="w-[280px] shrink-0 snap-start sm:w-[300px]">
            <a href={a.href} className="group block">
              <div className="overflow-hidden rounded-t-[10rem] rounded-b-3xl bg-card p-2.5 shadow-sticker">
                <img
                  src={a.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={876}
                  className="aspect-[3/4] w-full rounded-t-[9.5rem] rounded-b-2xl object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 font-display text-sm font-bold text-primary">
                {String(i + 1).padStart(2, "0")} / {String(applications.length).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-xl font-bold group-hover:text-primary">{a.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{a.text}</p>
            </a>
          </li>
        ))}
      </ul>

      <div className={`${container} mt-8 flex flex-wrap items-center gap-x-6 gap-y-2`}>
        <TextLink href={link("/applications/")}>All applications</TextLink>
        <p className="text-muted-foreground">
          Or shop{" "}
          <a href={link("/materials/")} className="font-semibold text-primary underline">
            by material
          </a>{" "}
          or{" "}
          <a href={link("/shapes/")} className="font-semibold text-primary underline">
            by shape
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* 8. Services: a pinned title beside a numbered price-list style ledger. */
export function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 lg:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>Services</Eyebrow>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">More than an online store</h2>
          <p className="mt-5 text-lg text-muted-foreground">
            The order form covers the everyday jobs. These are the ones we quote.
          </p>
          <a href={link("/quote/")} className={`${btnPrimary} mt-8`}>
            Request a quote <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </div>

        <ol>
          {services.map((s, i) => (
            <li key={s.name} className="border-b-2 border-dashed border-primary/25 first:border-t-2">
              <a
                href={s.href}
                className="group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-start gap-4 rounded-2xl px-3 py-6 transition-colors hover:bg-mint sm:grid-cols-[4rem_minmax(0,1fr)_auto]"
              >
                <span className="font-display text-3xl font-extrabold text-primary/50 group-hover:text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-display text-xl font-bold sm:text-2xl">
                    {s.name}
                  </span>
                  <span className="mt-1.5 block text-muted-foreground">{s.text}</span>
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sun transition-transform group-hover:rotate-45">
                  <ArrowUpRight aria-hidden className="h-5 w-5" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 9. Who orders: a sticker sheet of round, peel-off portraits. */
export function Customers() {
  return (
    <section className="pb-20 lg:pb-28">
      <div className={container}>
        <div className="rounded-[2.5rem] bg-mint px-6 py-14 sm:px-12 lg:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Who orders from us</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
              Decals and graphics for every kind of business
            </h2>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
            {customers.map((c, i) => (
              <li key={c.name} className={i % 2 === 1 ? "lg:mt-10" : ""}>
                <a href={c.href} className="group flex flex-col items-center text-center">
                  <span className="cutline rounded-full p-2 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      width={1200}
                      height={876}
                      className="sticker aspect-square w-28 rounded-full object-cover sm:w-36"
                    />
                  </span>
                  <h3 className="mt-5 text-lg font-bold leading-tight group-hover:text-primary">
                    {c.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{c.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
