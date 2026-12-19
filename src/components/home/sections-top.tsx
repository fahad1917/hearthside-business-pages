import { ArrowRight, ArrowUpRight, Check, Factory, FileCheck2, MapPin, Timer } from "lucide-react";

import { facts, getQuote, img, link, orderOnline, products } from "@/lib/site-content";

import { btnOutline, btnPrimary, btnSun, container, Eyebrow, TextLink } from "./shared";

/* 1. Hero: headline beside a pile of loose, tilted stickers. */
const heroStickers = [
  { src: img.storefront, label: "Storefront glass", pos: "lg:left-0 lg:top-4 lg:w-[58%] -rotate-3" },
  { src: img.truck, label: "Vehicles", pos: "lg:right-0 lg:top-0 lg:w-[46%] rotate-2" },
  { src: img.wall, label: "Walls", pos: "lg:left-[8%] lg:bottom-0 lg:w-[44%] rotate-2" },
  { src: img.floor, label: "Floors", pos: "lg:right-[2%] lg:bottom-6 lg:w-[50%] -rotate-2" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-sun-soft"
      />
      <div aria-hidden className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-mint" />
      <div
        className={`${container} relative grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24 lg:pt-20`}
      >
        <div>
          <Eyebrow>Vinyl decal company · NYC area</Eyebrow>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl xl:text-[4.4rem]">
            Custom Decals &amp; <span className="marker px-1">Vinyl Lettering</span>, Made in the
            NYC Area
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            We print, cut, and install vinyl graphics for storefronts, offices, vehicles, and
            products. Order online and we ship anywhere in the US, or send us the job and we quote
            it, installed, in New York City and New Jersey.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={link("/quote/")} className={btnPrimary}>
              Get a quote <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
            <a href={link("/products/")} className={btnOutline}>
              Shop products
            </a>
          </div>
        </div>

        <div className="relative grid grid-cols-2 gap-4 lg:block lg:aspect-[1/0.92]">
          {heroStickers.map((s, i) => (
            <figure
              key={s.label}
              className={`sticker relative overflow-hidden rounded-3xl transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] lg:absolute ${s.pos}`}
            >
              <img
                src={s.src}
                alt={`${s.label} decal example`}
                width={1200}
                height={876}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <figcaption className="absolute bottom-2 left-2 rounded-full bg-card px-3 py-1 text-xs font-bold shadow-sticker">
                {s.label}
              </figcaption>
            </figure>
          ))}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 z-20 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 rotate-12 place-items-center rounded-full bg-sun text-center font-display text-sm font-extrabold leading-tight ring-[6px] ring-card shadow-sticker lg:grid"
          >
            Free proof
            <br />
            every order
          </div>
        </div>
      </div>
    </section>
  );
}

/* 2. Facts: a yellow measuring tape running the full width. */
const factIcons = [Factory, FileCheck2, Timer, MapPin];

export function FactsTape() {
  return (
    <section aria-label="Key facts" className="ruler-ticks bg-sun">
      <ul className={`${container} grid gap-x-8 gap-y-5 pb-6 pt-9 sm:grid-cols-2 lg:grid-cols-4`}>
        {facts.map((f, i) => {
          const Icon = factIcons[i] ?? Factory;
          return (
            <li key={f.title} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card">
                <Icon aria-hidden className="h-5 w-5 text-primary" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base font-bold leading-tight">{f.title}</p>
                <p className="text-sm text-foreground/80">{f.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* 3. Products: a bento board with one oversized tile. */
export function Products() {
  const [lead, ...rest] = products;
  return (
    <section id="products" className="scroll-mt-24 py-20 lg:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Products</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">Start with a product</h2>
          </div>
          <TextLink href={link("/products/")}>All 14 products</TextLink>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[repeat(3,minmax(0,1fr))]">
          {lead ? (
            <a
              href={lead.href}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-mint p-3 sm:col-span-2 lg:row-span-2"
            >
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src={lead.image}
                  alt={lead.name}
                  loading="lazy"
                  width={1200}
                  height={876}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:aspect-[16/11]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                <div>
                  <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    Most ordered
                  </span>
                  <h3 className="mt-3 text-3xl font-extrabold">{lead.name}</h3>
                  <p className="mt-2 max-w-md text-muted-foreground">{lead.text}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  Sizes &amp; pricing
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
            </a>
          ) : null}

          {rest.map((p) => (
            <a
              key={p.name}
              href={p.href}
              className="group flex flex-col rounded-3xl border bg-card p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  width={1200}
                  height={876}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-3">
                <h3 className="text-lg font-bold leading-snug">{p.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{p.text}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-primary">
                  Sizes &amp; pricing <ArrowUpRight aria-hidden className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}

          <a
            href={link("/products/")}
            className="group cutline flex flex-col items-start justify-between gap-6 rounded-3xl bg-sun-soft p-6 transition-colors hover:bg-sun"
          >
            <span className="font-display text-6xl font-extrabold leading-none text-primary">
              +6
            </span>
            <span className="inline-flex items-center gap-1.5 font-display text-xl font-bold">
              See all 14 products
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* 4. Two ways to buy: one ticket, torn down the middle. */
function TicketList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-card">
            <Check aria-hidden className="h-3.5 w-3.5 text-primary" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function WaysToBuy() {
  return (
    <section className="pb-20 lg:pb-28">
      <div className={container}>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Two ways to buy</Eyebrow>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Order online, or get a quote
          </h2>
        </div>

        <div className="relative mt-12 grid lg:grid-cols-2">
          <div className="rounded-t-[2.2rem] bg-sun-soft p-8 sm:p-11 lg:rounded-l-[2.2rem] lg:rounded-tr-none lg:pr-16">
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-primary">
              Order online
            </p>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              For a size and quantity you already know
            </h3>
            <TicketList items={orderOnline} />
            <a href={link("/products/")} className={`${btnSun} mt-8`}>
              Shop products <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-b-[2.2rem] border-t-2 border-dashed border-primary/40 bg-mint p-8 sm:p-11 lg:rounded-r-[2.2rem] lg:rounded-bl-none lg:border-l-2 lg:border-t-0 lg:pl-16">
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-primary">
              Get a quote
            </p>
            <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              For business, bulk, and installed work
            </h3>
            <TicketList items={getQuote} />
            <a href={link("/quote/")} className={`${btnPrimary} mt-8`}>
              Request a quote <ArrowRight aria-hidden className="h-4 w-4" />
            </a>
          </div>

          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card font-display text-lg font-extrabold text-primary ring-2 ring-primary/30 lg:grid"
          >
            or
          </span>
        </div>
      </div>
    </section>
  );
}
