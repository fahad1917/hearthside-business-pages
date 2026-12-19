import {
  ArrowRight,
  Eye,
  Factory,
  Layers,
  MapPin,
  Tag,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  categories,
  faqs,
  featuredPost,
  img,
  link,
  nj,
  nyc,
  reasons,
  resources,
  stats,
} from "@/lib/site-content";

import { Logo } from "./site-header";
import { btnOutline, btnPrimary, container, Eyebrow, TextLink } from "./shared";

/* 10. About: long-form story with a column of oversized numbers. */
const statTints = ["bg-sun-soft", "bg-mint", "bg-sky", "bg-blush"];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-4 lg:py-8">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16`}>
        <div>
          <Eyebrow>About Manhattan Decals</Eyebrow>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            A custom decal printing company for New York City
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-xl text-foreground first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-extrabold first-letter:leading-[0.8] first-letter:text-primary">
              Manhattan Decals prints and cuts custom vinyl graphics: decals for windows, walls,
              floors, and vehicles, cut vinyl lettering for storefronts and trucks, and stickers
              for products and packaging. Everything is produced at our NYC-area facility on
              wide-format presses and cutters.
            </p>
            <p>
              Locally, we measure, print, and install across Manhattan, Brooklyn, Queens, the
              Bronx, and Staten Island, and over the Hudson in Jersey City, Hoboken, Newark, and
              the rest of northern New Jersey. Most of that work is at street level: a name and
              hours on door glass, window graphics for a new opening, a logo wall in an office,
              lettering and USDOT numbers on vans and trucks.
            </p>
            <p>
              Outside the area, the same decals ship anywhere in the US, ready to apply. Most
              orders start on a product page: enter the exact size, pick a material and a
              quantity, and upload your artwork. A person checks the file and emails a proof, and
              nothing is made until you approve it. Wraps, full walls, large runs, and anything
              installed are quoted by email.
            </p>
          </div>
        </div>

        <div>
          <img
            src={img.press}
            alt="Wide-format press printing a roll of stickers"
            loading="lazy"
            width={1200}
            height={876}
            className="sticker aspect-[16/10] w-full rotate-1 rounded-3xl object-cover"
          />
          <dl className="mt-6 grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`rounded-3xl p-6 ${statTints[i] ?? "bg-mint"}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-5xl font-extrabold text-primary sm:text-6xl">
                    {s.value}
                  </span>
                  <span className="mt-2 block text-sm font-medium">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* 11. Where we work: a shipping label, local on one side, nationwide on the other. */
export function Coverage() {
  return (
    <section className="py-20 lg:py-28">
      <div className={container}>
        <Eyebrow>Where we work</Eyebrow>
        <div className="mt-6 overflow-hidden rounded-[2rem] border-2 border-foreground/20 bg-card lg:grid lg:grid-cols-[1.5fr_1fr]">
          <div className="p-8 sm:p-10">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint">
                <MapPin aria-hidden className="h-6 w-6 text-primary" />
              </span>
              <div>
                <h3 className="text-2xl font-extrabold sm:text-3xl">
                  Installed in New York City and New Jersey
                </h3>
                <p className="mt-2 text-muted-foreground">
                  We measure, print, and install for storefronts, offices, and vehicles. Nearby
                  parts of the tri-state area on request.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                { title: "New York City", places: nyc },
                { title: "New Jersey", places: nj },
              ].map((area) => (
                <div key={area.title}>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                    {area.title}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {area.places.map((p) => (
                      <li
                        key={p}
                        className="rounded-lg bg-secondary px-3 py-1.5 text-sm font-semibold"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <TextLink href={link("/installation/")} className="mt-8">
              Installation in NYC and NJ
            </TextLink>
          </div>

          <div className="border-t-2 border-dashed border-foreground/25 bg-sun p-8 sm:p-10 lg:border-l-2 lg:border-t-0">
            <Truck aria-hidden className="h-10 w-10" />
            <h3 className="mt-5 text-2xl font-extrabold sm:text-3xl">Everywhere else in the US</h3>
            <p className="mt-3">
              Every product ships by UPS Ground in 2–4 business days, ready to apply, with
              instructions. Free over $99.
            </p>
            <a
              href={link("/shipping/")}
              className="group mt-6 inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
            >
              Shipping and production times
              <ArrowRight
                aria-hidden
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 12. Why us: six reasons orbiting a centred heading. */
const reasonIcons: LucideIcon[] = [Factory, Eye, Tag, Layers, MapPin, Users];
const reasonTints = ["bg-sun", "bg-mint", "bg-sky", "bg-blush", "bg-sun-soft", "bg-secondary"];

function Reason({ index }: { index: number }) {
  const r = reasons[index];
  if (!r) return null;
  const Icon = reasonIcons[index] ?? Factory;
  return (
    <li className="flex gap-4">
      <span
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${reasonTints[index] ?? "bg-mint"}`}
      >
        <Icon aria-hidden className="h-6 w-6" />
      </span>
      <div>
        <h3 className="text-xl font-bold">{r.title}</h3>
        <p className="mt-1.5 text-muted-foreground">{r.text}</p>
      </div>
    </li>
  );
}

export function WhyUs() {
  return (
    <section className="bg-muted py-20 lg:py-28">
      <div
        className={`${container} grid gap-12 lg:grid-cols-[1fr_minmax(0,22rem)_1fr] lg:items-center lg:gap-10`}
      >
        <div className="text-center lg:order-2">
          <div className="mx-auto grid aspect-square w-full max-w-[22rem] place-items-center rounded-full bg-card p-8 cutline">
            <div>
              <Eyebrow>Why us</Eyebrow>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Why order from Manhattan Decals
              </h2>
            </div>
          </div>
        </div>
        <ul className="space-y-9 lg:order-1">
          {[0, 1, 2].map((i) => (
            <Reason key={i} index={i} />
          ))}
        </ul>
        <ul className="space-y-9 lg:order-3">
          {[3, 4, 5].map((i) => (
            <Reason key={i} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 13. FAQ: two columns of fold-out answers under a centred title. */
export function Faq() {
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];
  return (
    <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
      <div className={container}>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">
            Questions about ordering custom decals
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The things buyers ask before their first order.
          </p>
        </div>

        <div className="mt-12 grid gap-x-6 lg:grid-cols-2">
          {columns.map((col, ci) => (
            <Accordion key={ci} type="multiple" className="space-y-3 max-lg:mt-3 first:max-lg:mt-0">
              {col.map((f) => (
                <AccordionItem
                  key={f.q}
                  value={f.q}
                  className="rounded-2xl border bg-card px-5 data-[state=open]:border-primary/40 data-[state=open]:bg-sun-soft"
                >
                  <AccordionTrigger className="py-5 font-display text-lg font-bold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
        <div className="mt-8 text-center">
          <TextLink href={link("/faq/")}>All questions</TextLink>
        </div>
      </div>
    </section>
  );
}

/* 14. Resources: one featured read beside a stack of index cards. */
export function Resources() {
  return (
    <section className="bg-blush py-20 lg:py-28">
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Resources</Eyebrow>
            <h2 className="mt-3 text-4xl font-extrabold sm:text-5xl">Guides before you order</h2>
          </div>
          <TextLink href={link("/resources/")}>All resources</TextLink>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <a
            href={featuredPost.href}
            className="group flex flex-col overflow-hidden rounded-[2rem] bg-card p-3 shadow-sticker"
          >
            <div className="overflow-hidden rounded-[1.4rem]">
              <img
                src={featuredPost.image}
                alt=""
                loading="lazy"
                width={1200}
                height={876}
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-5">
              <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold uppercase tracking-wider">
                {featuredPost.tag}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold group-hover:text-primary sm:text-3xl">
                {featuredPost.name}
              </h3>
              <p className="mt-2 text-muted-foreground">{featuredPost.text}</p>
            </div>
          </a>

          <ul className="flex flex-col gap-4">
            {resources.map((r, i) => (
              <li key={r.name} className="flex-1">
                <a
                  href={r.href}
                  className={`group flex h-full items-center gap-5 rounded-3xl bg-card p-6 shadow-sticker transition-transform duration-300 hover:rotate-0 ${i % 2 === 0 ? "lg:-rotate-1" : "lg:rotate-1"}`}
                >
                  <span className="font-display text-5xl font-extrabold text-coral">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                      {r.tag}
                    </span>
                    <span className="mt-1 block font-display text-xl font-bold group-hover:text-primary">
                      {r.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">{r.text}</span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 15. Closing call: one giant yellow sticker. */
export function FinalCta() {
  return (
    <section className="py-20 lg:py-28">
      <div className={container}>
        <div className="relative mx-auto max-w-5xl">
          <div aria-hidden className="absolute inset-0 rotate-2 rounded-[3rem] bg-leaf/50" />
          <div className="relative -rotate-1 rounded-[3rem] bg-sun px-6 py-16 text-center ring-8 ring-card shadow-lift sm:px-12 lg:py-20">
            <h2 className="text-5xl font-extrabold sm:text-6xl lg:text-7xl">
              Have a job in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg">
              Price it on a product page, or send the details and we reply by email, usually
              within one business day.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={link("/quote/")} className={btnPrimary}>
                Request a quote <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
              <a href={link("/products/")} className={btnOutline}>
                Shop products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-dashed border-primary/30 bg-secondary/50 py-14">
      <div className={`${container} grid gap-10 lg:grid-cols-[1.2fr_2fr]`}>
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-muted-foreground">
            Custom decals, vinyl lettering, and stickers. Printed in the NYC area, installed in
            New York City and New Jersey, shipped anywhere in the US.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {categories.map((c) => (
            <div key={c.name}>
              <p className="font-display text-base font-bold">{c.name}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {c.items.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-muted-foreground hover:text-primary">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`${container} mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground`}
      >
        <p>© {new Date().getFullYear()} Manhattan Decals</p>
        <div className="flex flex-wrap gap-5">
          <a href={link("/shipping/")} className="hover:text-primary">
            Shipping
          </a>
          <a href={link("/faq/")} className="hover:text-primary">
            FAQ
          </a>
          <a href={link("/quote/")} className="hover:text-primary">
            Get a quote
          </a>
        </div>
      </div>
    </footer>
  );
}
