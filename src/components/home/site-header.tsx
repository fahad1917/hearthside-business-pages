import { Menu } from "lucide-react";

import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { link } from "@/lib/site-content";

import { btnSun, container } from "./shared";

const nav = [
  { label: "Products", href: "#products" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Applications", href: "#applications" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Manhattan Decals home">
      <span
        aria-hidden
        className="grid h-10 w-10 shrink-0 -rotate-6 place-items-center rounded-xl bg-primary font-display text-sm font-extrabold text-sun ring-4 ring-card shadow-sticker"
      >
        MD
      </span>
      <span className="font-display text-base font-bold leading-[1.1] tracking-tight sm:whitespace-nowrap sm:text-lg">
        Manhattan Decals
      </span>
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className={container}>
        <div className="flex items-center justify-between gap-4 rounded-full border bg-card/85 py-2 pl-4 pr-2 shadow-sticker backdrop-blur-md">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={link("/products/")}
              className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-primary hover:bg-secondary sm:inline-flex"
            >
              Shop
            </a>
            <a href={link("/quote/")} className={`${btnSun} whitespace-nowrap px-4 py-2.5 text-sm sm:px-5`}>
              Get a quote
            </a>
            <Sheet>
              <SheetTrigger
                aria-label="Open menu"
                className="grid h-10 w-10 place-items-center rounded-full border bg-card lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="right" className="bg-background">
                <SheetTitle className="font-display text-xl">Menu</SheetTitle>
                <nav aria-label="Mobile" className="mt-4 flex flex-col px-4">
                  {nav.map((item) => (
                    <SheetClose asChild key={item.href}>
                      <a
                        href={item.href}
                        className="border-b py-4 font-display text-xl font-bold hover:text-primary"
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                  <a href={link("/products/")} className="py-4 font-semibold text-primary">
                    Shop products
                  </a>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
